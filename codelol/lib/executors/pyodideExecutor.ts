import type { ExecutionResult, ExecutionStatus } from './types';

const LOAD_TIMEOUT_MS = 20_000;
const RUN_TIMEOUT_MS = 5_000;

let cachedWorker: Worker | null = null;
let workerReady = false;
let msgSeq = 0;

function getPyodideWorker(): Worker {
  if (!cachedWorker) {
    cachedWorker = new Worker('/workers/pyodide-worker.js');
    workerReady = false;
  }
  return cachedWorker;
}

async function runPythonViaServerCompile(
  code: string,
  stdin: string,
  onStatusChange?: (status: ExecutionStatus) => void
): Promise<ExecutionResult> {
  const t0 = performance.now();
  onStatusChange?.('running');
  try {
    const res = await fetch('/api/compile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language: 'python', code, stdin }),
    });
    const data = (await res.json()) as { actual?: string; error?: string };
    onStatusChange?.('ready');
    const stdout = String(data?.actual ?? '');
    const rawErr = data?.error && data.error !== 'None' ? String(data.error) : '';
    return {
      stdout,
      stderr: rawErr || (!res.ok ? `Compilation failed with status ${res.status}` : ''),
      exitCode: res.ok && !rawErr ? 0 : 1,
      runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
      engine: 'server',
    };
  } catch (err: unknown) {
    onStatusChange?.('ready');
    return {
      stdout: '',
      stderr: err instanceof Error ? err.message : 'Python execution failed.',
      exitCode: 1,
      runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
      engine: 'server',
    };
  }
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

  let worker: Worker;
  try {
    worker = getPyodideWorker();
  } catch {
    return runPythonViaServerCompile(code, stdin, onStatusChange);
  }

  const id = ++msgSeq;
  const timeoutMs = workerReady ? RUN_TIMEOUT_MS : LOAD_TIMEOUT_MS;

  const workerResult = await new Promise<ExecutionResult | 'FALLBACK_SERVER'>((resolve) => {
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
      const wasLoading = !workerReady;
      try {
        worker.terminate();
      } catch {}
      if (cachedWorker === worker) {
        cachedWorker = null;
        workerReady = false;
      }
      if (wasLoading) {
        resolve('FALLBACK_SERVER');
        return;
      }
      resolve({
        stdout: '',
        stderr: `Time Limit Exceeded (${RUN_TIMEOUT_MS}ms)`,
        exitCode: 124,
        runtimeMs: RUN_TIMEOUT_MS,
        engine: 'browser',
        timedOut: true,
      });
    }, timeoutMs);

    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data) return;
      if (data.type === 'status' && data.status) {
        if (data.status === 'ready' || data.status === 'running') {
          workerReady = true;
        }
        onStatusChange?.(data.status as ExecutionStatus);
        return;
      }
      if (data.type === 'result' && data.id === id) {
        if (settled) return;
        settled = true;
        cleanup();
        workerReady = true;
        resolve({
          stdout: String(data.stdout ?? ''),
          stderr: String(data.stderr ?? ''),
          exitCode: Number(data.exitCode ?? 0),
          runtimeMs: Number(data.runtimeMs ?? 1),
          engine: 'browser',
        });
      }
    };

    const onError = () => {
      if (settled) return;
      settled = true;
      cleanup();
      try {
        worker.terminate();
      } catch {}
      if (cachedWorker === worker) {
        cachedWorker = null;
        workerReady = false;
      }
      // Fall back transparently to server /api/compile for Python
      resolve('FALLBACK_SERVER');
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    worker.postMessage({ id, code, stdin });
  });

  if (workerResult === 'FALLBACK_SERVER') {
    return runPythonViaServerCompile(code, stdin, onStatusChange);
  }

  return workerResult;
}
