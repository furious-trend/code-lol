import type { ExecutionResult, ExecutionStatus } from './types';

const TIMEOUT_MS = 5000;

let cachedWorker: Worker | null = null;
let msgSeq = 0;

function getPyodideWorker(): Worker {
  if (!cachedWorker) {
    cachedWorker = new Worker('/workers/pyodide-worker.js');
  }
  return cachedWorker;
}

export async function executePythonInBrowser(
  code: string,
  stdin: string = '',
  onStatusChange?: (status: ExecutionStatus) => void
): Promise<ExecutionResult> {
  if (typeof window === 'undefined' || typeof Worker === 'undefined') {
    return {
      stdout: '',
      stderr: 'Pyodide Web Worker is unavailable outside the browser.',
      exitCode: 1,
      runtimeMs: 0,
      engine: 'browser',
    };
  }

  const worker = getPyodideWorker();
  const id = ++msgSeq;

  return new Promise<ExecutionResult>((resolve) => {
    let settled = false;

    const cleanup = () => {
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
      clearTimeout(timer);
    };

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      try {
        worker.terminate();
      } catch {}
      if (cachedWorker === worker) {
        cachedWorker = null;
      }
      resolve({
        stdout: '',
        stderr: 'Time Limit Exceeded (5000ms)',
        exitCode: 124,
        runtimeMs: TIMEOUT_MS,
        engine: 'browser',
        timedOut: true,
      });
    }, TIMEOUT_MS);

    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data) return;
      if (data.type === 'status' && data.status) {
        onStatusChange?.(data.status as ExecutionStatus);
        return;
      }
      if (data.type === 'result' && data.id === id) {
        if (settled) return;
        settled = true;
        cleanup();
        resolve({
          stdout: String(data.stdout ?? ''),
          stderr: String(data.stderr ?? ''),
          exitCode: Number(data.exitCode ?? 0),
          runtimeMs: Number(data.runtimeMs ?? 1),
          engine: 'browser',
        });
      }
    };

    const onError = (err: ErrorEvent) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (cachedWorker === worker) {
        cachedWorker = null;
      }
      resolve({
        stdout: '',
        stderr: err.message || 'Python worker crashed.',
        exitCode: 1,
        runtimeMs: 1,
        engine: 'browser',
      });
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    worker.postMessage({ id, code, stdin });
  });
}
