/* eslint-disable no-undef */
let pyodideInstance = null;
let pyodideLoadingPromise = null;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (!pyodideLoadingPromise) {
    self.postMessage({ type: 'status', status: 'loading_engine' });
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js');
    pyodideLoadingPromise = loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/',
    }).then((py) => {
      pyodideInstance = py;
      self.postMessage({ type: 'status', status: 'ready' });
      return py;
    });
  }
  return pyodideLoadingPromise;
}

function cleanPythonTraceback(rawErr) {
  const str = String(rawErr || '');
  const lines = str.split('\n');
  const execIdx = lines.findIndex((l) => l.includes('File "<exec>"'));
  if (execIdx !== -1) {
    return lines.slice(execIdx).join('\n').trim();
  }
  return str.trim();
}

self.onmessage = async (event) => {
  const { id, code, stdin } = event.data || {};
  const t0 = performance.now();
  try {
    const pyodide = await ensurePyodide();
    self.postMessage({ type: 'status', status: 'running' });

    pyodide.globals.set('__stdin_data', typeof stdin === 'string' ? stdin : '');
    await pyodide.runPythonAsync(`
import sys, io
sys.stdin = io.StringIO(__stdin_data)
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
`);

    let stderrText = '';
    let exitCode = 0;
    try {
      await pyodide.runPythonAsync(code);
    } catch (err) {
      exitCode = 1;
      stderrText = cleanPythonTraceback(err && err.message ? err.message : err);
    }

    const stdoutText = await pyodide.runPythonAsync('sys.stdout.getvalue()');
    const capturedErr = await pyodide.runPythonAsync('sys.stderr.getvalue()');
    const combinedErr = [capturedErr, stderrText].filter(Boolean).join('\n').trim();

    self.postMessage({
      type: 'result',
      id,
      stdout: String(stdoutText || ''),
      stderr: combinedErr,
      exitCode: combinedErr && exitCode === 0 ? 1 : exitCode,
      runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
    });
  } catch (fatal) {
    self.postMessage({
      type: 'result',
      id,
      stdout: '',
      stderr: cleanPythonTraceback(fatal && fatal.message ? fatal.message : fatal),
      exitCode: 1,
      runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
    });
  }
};
