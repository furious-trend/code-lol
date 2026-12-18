import type { ExecutionResult } from './types';

const TIMEOUT_MS = 5000;

export async function executeJsInBrowser(
  code: string,
  stdin: string = ''
): Promise<ExecutionResult> {
  const t0 = performance.now();

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      stdout: '',
      stderr: 'Browser sandbox is unavailable outside the browser.',
      exitCode: 1,
      runtimeMs: 0,
      engine: 'browser',
    };
  }

  return new Promise<ExecutionResult>((resolve) => {
    const runId = `js_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.display = 'none';

    const logs: string[] = [];
    const errors: string[] = [];
    let settled = false;

    const cleanup = () => {
      window.removeEventListener('message', onMessage);
      clearTimeout(timer);
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const finish = (exitCode: number, timedOut = false) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        stdout: logs.join('\n'),
        stderr: timedOut
          ? 'Time Limit Exceeded (5000ms)'
          : errors.join('\n').trim(),
        exitCode,
        runtimeMs: timedOut
          ? TIMEOUT_MS
          : Math.max(1, Math.round(performance.now() - t0)),
        engine: 'browser',
        ...(timedOut ? { timedOut: true } : {}),
      });
    };

    const timer = setTimeout(() => {
      finish(124, true);
    }, TIMEOUT_MS);

    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || data.runId !== runId) return;
      if (data.type === 'log') {
        logs.push(String(data.text ?? ''));
      } else if (data.type === 'error') {
        errors.push(String(data.text ?? 'Runtime Error'));
      } else if (data.type === 'done') {
        finish(errors.length > 0 ? 1 : 0);
      }
    };

    window.addEventListener('message', onMessage);

    const escapedCode = JSON.stringify(code);
    const escapedStdin = JSON.stringify(stdin);
    const escapedRunId = JSON.stringify(runId);

    iframe.srcdoc = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body>
<script>
(function() {
  var RUN_ID = ${escapedRunId};
  function formatArg(val) {
    if (typeof val === 'string') return val;
    if (val === undefined) return 'undefined';
    if (val === null) return 'null';
    if (typeof val === 'object') {
      try { return JSON.stringify(val); } catch (e) { return String(val); }
    }
    return String(val);
  }
  function send(type, text) {
    window.parent.postMessage({ runId: RUN_ID, type: type, text: text }, '*');
  }
  ['log', 'info', 'warn', 'error'].forEach(function(level) {
    console[level] = function() {
      var parts = [];
      for (var i = 0; i < arguments.length; i++) parts.push(formatArg(arguments[i]));
      var line = parts.join(' ');
      if (level === 'error') send('error', line);
      else send('log', line);
    };
  });
  window.__CODELOL_INPUT__ = ${escapedStdin};
  window.__CODELOL_LINES__ = window.__CODELOL_INPUT__.length
    ? window.__CODELOL_INPUT__.replace(/\\r\\n/g, '\\n').split('\\n')
    : [];
  var __lineIdx = 0;
  window.__CODELOL_READLINE__ = function() {
    return __lineIdx < window.__CODELOL_LINES__.length ? window.__CODELOL_LINES__[__lineIdx++] : '';
  };

  var finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    send('done', '');
  }

  window.addEventListener('error', function(e) {
    var loc = e.lineno ? ' (line ' + e.lineno + ')' : '';
    send('error', (e.message || 'Runtime Error') + loc);
    finish();
  });
  window.addEventListener('unhandledrejection', function(e) {
    var reason = e.reason && e.reason.message ? e.reason.message : String(e.reason);
    send('error', 'UnhandledPromiseRejection: ' + reason);
    finish();
  });

  try {
    var userCode = ${escapedCode};
    var blobSource =
      'window.__CODELOL_RET__ = (function(input, lines, readLine) {' +
      userCode +
      '\\n})(window.__CODELOL_INPUT__, window.__CODELOL_LINES__, window.__CODELOL_READLINE__);';
    var blob = new Blob([blobSource], { type: 'text/javascript' });
    var blobUrl = URL.createObjectURL(blob);
    var userScript = document.createElement('script');
    userScript.src = blobUrl;
    userScript.onload = function() {
      URL.revokeObjectURL(blobUrl);
      Promise.resolve(window.__CODELOL_RET__)
        .then(function() { finish(); })
        .catch(function(err) {
          var lineMatch = err && err.stack ? String(err.stack).match(/:(\\d+):\\d+/) : null;
          var loc = lineMatch ? ' (line ' + lineMatch[1] + ')' : '';
          send('error', (err && err.message ? err.message : String(err)) + loc);
          finish();
        });
    };
    userScript.onerror = function() {
      URL.revokeObjectURL(blobUrl);
      finish();
    };
    document.head.appendChild(userScript);
  } catch (err) {
    var lineMatch = err && err.stack ? String(err.stack).match(/:(\\d+):\\d+/) : null;
    var loc = lineMatch ? ' (line ' + lineMatch[1] + ')' : '';
    send('error', (err && err.message ? err.message : String(err)) + loc);
    finish();
  }
})();
</script>
</body>
</html>`;

    document.body.appendChild(iframe);
  });
}
