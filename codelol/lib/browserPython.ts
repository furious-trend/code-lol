// agent-notes: { ctx: "In-browser Python WebAssembly executor using lazy-loaded Pyodide CDN", deps: ["./executor"], state: "active", last: "antigravity@2026-12-09" }
import type { ExecutionResult, VerificationResult } from './executor';

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';
const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;

interface PyodideInterface {
  runPythonAsync: (code: string, options?: { globals?: unknown }) => Promise<unknown>;
  loadPackage?: (packages: string | string[]) => Promise<void>;
  globals: {
    get: (name: string) => unknown;
  };
  toPy: (val: unknown) => unknown;
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInterface>;
  }
}

let pyodideInstancePromise: Promise<PyodideInterface> | null = null;
let sqliteLoaded = false;

export function __resetPyodideForTests(): void {
  pyodideInstancePromise = null;
  sqliteLoaded = false;
}

function loadScriptOnce(src: string): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(new Error('Browser environment required for Python execution'));
  }

  if (window.loadPyodide) {
    return Promise.resolve();
  }

  const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Failed to load Python WebAssembly runtime')), { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Python WebAssembly runtime'));
    document.head.appendChild(script);
  });
}

async function getPyodide(): Promise<PyodideInterface> {
  if (!pyodideInstancePromise) {
    pyodideInstancePromise = (async () => {
      await loadScriptOnce(PYODIDE_SCRIPT_URL);
      if (!window.loadPyodide) {
        throw new Error('Python WebAssembly loader unavailable');
      }
      return await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
    })().catch((err) => {
      pyodideInstancePromise = null;
      throw err;
    });
  }
  return pyodideInstancePromise;
}

export async function executeBrowserPython(
  code: string,
  assertions?: Array<{ id: string; code: string }>
): Promise<ExecutionResult> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { output: '', error: 'Browser environment required for Python execution' };
  }

  let pyodide: PyodideInterface;
  try {
    pyodide = await getPyodide();
  } catch {
    // Fallback to server /api/compile if Pyodide WASM/CDN fails to load in browser
    try {
      const res = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: 'python', code, stdin: '' }),
      });
      const data = (await res.json()) as { actual?: string; error?: string };
      const stdout = String(data?.actual ?? '').replace(/\r?\n$/, '');
      const rawErr = data?.error && data.error !== 'None' ? String(data.error) : '';
      return {
        output: stdout,
        error: rawErr || (!res.ok ? `Compilation failed with status ${res.status}` : undefined),
        verificationResults: [],
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to run Python.';
      return { output: '', error: msg };
    }
  }

  try {
    if (!sqliteLoaded && code.includes('sqlite3') && pyodide.loadPackage) {
      await pyodide.loadPackage('sqlite3');
      sqliteLoaded = true;
    }

    const runnerScript = `
import io, sys, json, traceback

__codelol_out = io.StringIO()
__codelol_err = io.StringIO()
__old_stdout, __old_stderr = sys.stdout, sys.stderr
sys.stdout = __codelol_out
sys.stderr = __codelol_err

__vr = []
__runtime_error = ""
__ns = {"__name__": "__main__"}

try:
    exec(${JSON.stringify(code)}, __ns)
    __assertions = ${JSON.stringify(assertions || [])}
    for __a in __assertions:
        try:
            __passed = bool(eval(__a["code"], __ns))
            __vr.append({"id": __a["id"], "passed": __passed})
        except Exception as __ae:
            __vr.append({"id": __a["id"], "passed": False, "error": str(__ae)})
except BaseException as __e:
    if isinstance(__e, SyntaxError):
        __runtime_error = "".join(traceback.format_exception_only(type(__e), __e)).strip()
        if __e.lineno:
            __runtime_error = f"Line {__e.lineno}: {__runtime_error}"
    else:
        __tb = traceback.extract_tb(__e.__traceback__)
        __user_frames = [f for f in __tb if f.filename == "<string>"]
        __short = "".join(traceback.format_exception_only(type(__e), __e)).strip()
        if __user_frames:
            __runtime_error = f"Line {__user_frames[-1].lineno}: {__short}"
        else:
            __runtime_error = traceback.format_exc().strip()
finally:
    sys.stdout = __old_stdout
    sys.stderr = __old_stderr

json.dumps({
    "output": __codelol_out.getvalue(),
    "stderr": __codelol_err.getvalue(),
    "error": __runtime_error,
    "verificationResults": __vr
})
`;

    const rawResult = await pyodide.runPythonAsync(runnerScript);
    const parsed = JSON.parse(String(rawResult)) as {
      output: string;
      stderr: string;
      error: string;
      verificationResults: VerificationResult[];
    };

    const combinedError = [parsed.error, parsed.stderr].filter(Boolean).join('\n').trim();
    return {
      output: (parsed.output || '').replace(/\r?\n$/, ''),
      error: combinedError || undefined,
      verificationResults: parsed.verificationResults || [],
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to run Python in browser.';
    return { output: '', error: msg };
  }
}
