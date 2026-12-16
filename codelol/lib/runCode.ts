import type {
  ExecutionResult,
  ExecutionStatus,
  SupportedLanguage,
  TestCase,
  TestCaseResult,
} from './executors/types';
import { normalizeSupportedLanguage } from './languages';
import { executeJsInBrowser } from './executors/jsExecutor';
import { executeTsInBrowser } from './executors/tsExecutor';
import { executePythonInBrowser } from './executors/pyodideExecutor';
import { executeSqlInBrowser } from './executors/sqlExecutor';
import { executeBrowserCpp } from './browserCpp';
import { executeBrowserJava } from './browserJava';
import { executeBrowserRust } from './browserRust';

export interface RunCodeParams {
  language: SupportedLanguage | string;
  code: string;
  stdin?: string;
  onStatusChange?: (status: ExecutionStatus) => void;
}

export async function runCode({
  language,
  code,
  stdin = '',
  onStatusChange,
}: RunCodeParams): Promise<ExecutionResult> {
  const lang = normalizeSupportedLanguage(language);

  switch (lang) {
    case 'javascript':
      return executeJsInBrowser(code, stdin);
    case 'typescript':
      return executeTsInBrowser(code, stdin);
    case 'python':
      return executePythonInBrowser(code, stdin, onStatusChange);
    case 'sql':
      return executeSqlInBrowser(code, stdin, onStatusChange);
    case 'c':
    case 'cpp':
    case 'java':
    case 'rust': {
      const t0 = performance.now();
      onStatusChange?.('running');
      try {
        const res = await fetch('/api/compile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ language: lang, code, stdin }),
        });
        const data = (await res.json()) as Partial<ExecutionResult> & {
          actual?: string;
          error?: string;
          no_server_compiler?: boolean;
        };

        // If no cloud compiler API key is configured locally, fall back to existing browser runners
        if (res.status === 503 && data.no_server_compiler) {
          const fallback =
            lang === 'java'
              ? await executeBrowserJava(code)
              : lang === 'rust'
              ? await executeBrowserRust(code)
              : await executeBrowserCpp(lang === 'c' ? 'c' : 'cpp', code);
          onStatusChange?.('ready');
          return {
            stdout: fallback.output || '',
            stderr: fallback.error || '',
            exitCode: fallback.error ? 1 : 0,
            runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
            engine: 'browser',
          };
        }

        const isCompileFormat = typeof data.actual === 'string' || typeof data.error === 'string';
        const resolvedStdout = isCompileFormat
          ? String(data.actual ?? '')
          : String(data.stdout ?? '');
        const rawErr = isCompileFormat
          ? data.error && data.error !== 'None'
            ? String(data.error)
            : ''
          : String(data.stderr ?? '');

        onStatusChange?.('ready');
        return {
          stdout: resolvedStdout,
          stderr: rawErr,
          exitCode:
            typeof data.exitCode === 'number'
              ? data.exitCode
              : res.ok && !rawErr
              ? 0
              : 1,
          runtimeMs:
            typeof data.runtimeMs === 'number'
              ? data.runtimeMs
              : Math.max(1, Math.round(performance.now() - t0)),
          engine: 'server',
          ...(data.timedOut ? { timedOut: true } : {}),
        };
      } catch (err: unknown) {
        onStatusChange?.('ready');
        const message =
          err instanceof Error ? err.message : 'Failed to reach compiler API';
        return {
          stdout: '',
          stderr: message,
          exitCode: 1,
          runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
          engine: 'server',
        };
      }
    }
  }
}

export function normalizeOutput(output: string): string {
  return String(output ?? '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/^\n+|\n+$/g, '');
}

export interface RunTestSuiteParams {
  language: SupportedLanguage | string;
  code: string;
  testCases: TestCase[];
  failFast?: boolean;
  onTestComplete?: (result: TestCaseResult) => void;
}

export interface RunTestSuiteResponse {
  allPassed: boolean;
  passedCount: number;
  totalCount: number;
  results: TestCaseResult[];
}

export async function runTestSuite({
  language,
  code,
  testCases,
  failFast = true,
  onTestComplete,
}: RunTestSuiteParams): Promise<RunTestSuiteResponse> {
  const results: TestCaseResult[] = [];
  let passedCount = 0;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const execRes = await runCode({
      language,
      code,
      stdin: tc.input,
    });

    const passed =
      execRes.exitCode === 0 &&
      !execRes.timedOut &&
      normalizeOutput(execRes.stdout) === normalizeOutput(tc.expectedOutput);

    if (passed) passedCount++;

    const tcResult: TestCaseResult = {
      index: i,
      passed,
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      actualOutput: execRes.stdout,
      stderr: execRes.stderr,
      runtimeMs: execRes.runtimeMs,
      ...(execRes.timedOut ? { timedOut: true } : {}),
    };

    results.push(tcResult);
    onTestComplete?.(tcResult);

    if (!passed && failFast) {
      break;
    }
  }

  return {
    allPassed: passedCount === testCases.length && testCases.length > 0,
    passedCount,
    totalCount: testCases.length,
    results,
  };
}
