// agent-notes: { ctx: "Universal code executor running JS, Python, C, C++, Java, and SQL 100% in-browser", deps: ["./browserPython", "./browserCpp", "./browserJava", "./browserSql"], state: active, last: "antigravity@2026-12-10" }
import { executeBrowserPython } from './browserPython';
import { executeBrowserCpp } from './browserCpp';
import { executeBrowserJava } from './browserJava';
import { executeBrowserSql } from './browserSql';
import { executeBrowserTypeScript } from './browserTypescript';
import { executeBrowserRust } from './browserRust';

export interface VerificationResult {
  id: string;
  passed: boolean;
  error?: string;
}

export interface ExecutionResult {
  output: string;
  error?: string;
  verificationResults?: VerificationResult[];
}

export function createSandboxIframe(): HTMLIFrameElement {
  const iframe = document.createElement('iframe');
  iframe.setAttribute('sandbox', 'allow-scripts');
  iframe.style.display = 'none';
  return iframe;
}

export function executeSandboxedJs(
  code: string,
  assertions?: Array<{ id: string; code: string }>,
  timeoutMs: number = 5000
): Promise<ExecutionResult> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      resolve({ output: '', error: 'Browser environment required for JavaScript execution' });
      return;
    }

    const nonce = 'codelol_' + Math.random().toString(36).slice(2) + '_' + Date.now();
    const iframe = createSandboxIframe();

    let resolved = false;
    let timer: NodeJS.Timeout | number | null = null;

    const cleanup = () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('message', onMessage);
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const onMessage = (event: MessageEvent) => {
      if (!event.data || event.data.nonce !== nonce || event.data.type !== 'CODELOL_RUN_RESULT') {
        return;
      }
      resolved = true;
      cleanup();
      resolve({
        output: event.data.output || '',
        error: event.data.error,
        verificationResults: event.data.verificationResults || []
      });
    };

    window.addEventListener('message', onMessage);

    timer = setTimeout(() => {
      if (!resolved) {
        resolved = true;
        cleanup();
        resolve({
          output: '',
          error: `Execution timed out after ${timeoutMs}ms.`
        });
      }
    }, timeoutMs);

    const safePayload = JSON.stringify({ nonce, code, assertions: assertions || [] });

    iframe.srcdoc = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body>
<script>
(function() {
  var payload = ${safePayload};
  var output = '';
  var capture = function() {
    var args = Array.prototype.slice.call(arguments);
    output += args.map(function(a) {
      return typeof a === 'object' ? JSON.stringify(a) : String(a);
    }).join(' ') + '\\n';
  };
  console.log = capture;
  console.error = capture;
  console.warn = capture;

  try {
    var fullCode = payload.code + '\\nvar __vr = [];\\n';
    if (payload.assertions && payload.assertions.length > 0) {
      for (var i = 0; i < payload.assertions.length; i++) {
        var a = payload.assertions[i];
        fullCode += 'try { __vr.push({ id: ' + JSON.stringify(a.id) + ', passed: Boolean(' + a.code + ') }); } catch(e) { __vr.push({ id: ' + JSON.stringify(a.id) + ', passed: false, error: e ? (e.message || String(e)) : "Error" }); }\\n';
      }
    }
    fullCode += 'return __vr;';
    var formatErr = function(err) {
      if (!err) return 'Execution error';
      var base = (err.name ? err.name + ': ' : '') + (err.message || String(err));
      var line = err.lineNumber || null;
      if (!line && err.stack) {
        var m = String(err.stack).match(/<anonymous>:(\d+):\d+/) || String(err.stack).match(/Function:(\d+):\d+/);
        if (m && m[1]) {
          line = Math.max(1, parseInt(m[1], 10) - 2);
        }
      }
      return line ? ('Line ' + line + ': ' + base) : base;
    };
    var AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
    var runner = new AsyncFunction(fullCode);
    Promise.resolve(runner()).then(function(results) {
      window.parent.postMessage({
        type: 'CODELOL_RUN_RESULT',
        nonce: payload.nonce,
        output: output.trim(),
        verificationResults: results || []
      }, '*');
    }).catch(function(err) {
      window.parent.postMessage({
        type: 'CODELOL_RUN_RESULT',
        nonce: payload.nonce,
        output: output.trim(),
        error: formatErr(err)
      }, '*');
    });
  } catch (err) {
    window.parent.postMessage({
      type: 'CODELOL_RUN_RESULT',
      nonce: payload.nonce,
      output: output.trim(),
      error: formatErr(err)
    }, '*');
  }
})();
</script>
</body>
</html>`;

    document.body.appendChild(iframe);

    // In JSDOM test environments where iframe.srcdoc script execution is unsupported by JSDOM:
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent && navigator.userAgent.includes('jsdom');
    if (isJsdom) {
      setTimeout(() => {
        if (resolved) return;
        try {
          let simulatedOutput = '';
          const simulatedLog = (...args: unknown[]) => {
            simulatedOutput += args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') + '\n';
          };
          const vr: VerificationResult[] = [];
          
          const isolatedContext = {
            console: { log: simulatedLog, error: simulatedLog, warn: simulatedLog },
            window: undefined,
            document: undefined,
            localStorage: undefined,
            sessionStorage: undefined,
          };
          
          const scopedKeys = Object.keys(isolatedContext);
          const scopedValues = Object.values(isolatedContext);
          
          let runnerCode = code + '\n';
          if (assertions && assertions.length > 0) {
            for (const a of assertions) {
              runnerCode += `try { __vr.push({ id: ${JSON.stringify(a.id)}, passed: Boolean(${a.code}) }); } catch(e) { __vr.push({ id: ${JSON.stringify(a.id)}, passed: false, error: e ? (e.message || String(e)) : 'Error' }); }\n`;
            }
          }
          runnerCode += 'return __vr;\n';
          
          // eslint-disable-next-line @typescript-eslint/no-implied-eval
          const fn = new Function(...scopedKeys, '__vr', runnerCode);
          fn(...scopedValues, vr);

          window.postMessage({
            type: 'CODELOL_RUN_RESULT',
            nonce,
            output: simulatedOutput.trim(),
            verificationResults: vr
          }, '*');
        } catch (err: any) {
          window.postMessage({
            type: 'CODELOL_RUN_RESULT',
            nonce,
            output: '',
            error: err?.message || 'Execution error'
          }, '*');
        }
      }, 0);
    }
  });
}

export async function executeCode(
  language: string, 
  code: string,
  assertions?: Array<{ id: string, code: string }>
): Promise<ExecutionResult> {
  const normLang = (language || '').toLowerCase();
  
  // JavaScript executes in-browser via sandboxed iframe (free & zero server quota)
  if (normLang === 'javascript' || normLang === 'js') {
    return executeSandboxedJs(code, assertions);
  }

  // Python executes 100% in-browser via Pyodide WebAssembly (free & works for guests)
  if (normLang === 'python' || normLang === 'py' || normLang === 'python-3.14') {
    return executeBrowserPython(code, assertions);
  }

  // C, C++, Java, and Rust compile on the server via /api/compile (OnlineCompiler.io),
  // falling back to browser shims only when no server compiler keys are configured (503).
  if (
    normLang === 'c' || normLang === 'gcc-15' ||
    normLang === 'cpp' || normLang === 'c++' || normLang === 'g++-15' ||
    normLang === 'java' || normLang === 'openjdk-25' ||
    normLang === 'rust' || normLang === 'rs'
  ) {
    const apiLang =
      normLang === 'c' || normLang === 'gcc-15'
        ? 'c'
        : normLang === 'cpp' || normLang === 'c++' || normLang === 'g++-15'
        ? 'cpp'
        : normLang === 'java' || normLang === 'openjdk-25'
        ? 'java'
        : 'rust';

    try {
      const response = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: apiLang, code, stdin: '' }),
      });
      const data = await response.json();

      if (response.status === 503 && data?.no_server_compiler) {
        if (apiLang === 'java') return executeBrowserJava(code);
        if (apiLang === 'rust') return executeBrowserRust(code);
        return executeBrowserCpp(apiLang === 'c' ? 'c' : 'cpp', code);
      }

      const stdout = String(data?.actual ?? data?.output ?? '');
      const rawErr =
        data?.error && data.error !== 'None'
          ? String(data.error)
          : data?.stderr
          ? String(data.stderr)
          : '';

      if (!response.ok && !rawErr) {
        return { output: stdout, error: `Compilation failed with status ${response.status}` };
      }

      return {
        output: stdout,
        error: rawErr || undefined,
      };
    } catch {
      if (apiLang === 'java') return executeBrowserJava(code);
      if (apiLang === 'rust') return executeBrowserRust(code);
      return executeBrowserCpp(apiLang === 'c' ? 'c' : 'cpp', code);
    }
  }

  // SQL executes 100% in-browser via Pyodide sqlite3
  if (normLang === 'sql' || normLang === 'sqlite') {
    return executeBrowserSql(code);
  }

  // TypeScript executes 100% in-browser
  if (normLang === 'typescript' || normLang === 'ts') {
    return executeBrowserTypeScript(code, assertions);
  }

  // Fallback for any other server-side language
  try {
    const response = await fetch('/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language, code, assertions })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      return { output: '', error: data.error || `Execution failed with status ${response.status}` };
    }
    
    return {
      output: data.output || '',
      error: data.error,
      verificationResults: data.verificationResults || []
    };
  } catch (e: any) {
    return { output: '', error: 'Failed to execute code. Check your connection or try again later.' };
  }
}
