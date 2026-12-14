import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@/lib/executors/jsExecutor', () => ({
  executeJsInBrowser: vi.fn().mockResolvedValue({
    stdout: 'js-ok',
    stderr: '',
    exitCode: 0,
    runtimeMs: 4,
    engine: 'browser',
  }),
}));

vi.mock('@/lib/executors/tsExecutor', () => ({
  executeTsInBrowser: vi.fn().mockResolvedValue({
    stdout: 'ts-ok',
    stderr: '',
    exitCode: 0,
    runtimeMs: 6,
    engine: 'browser',
  }),
}));

vi.mock('@/lib/executors/pyodideExecutor', () => ({
  executePythonInBrowser: vi.fn().mockResolvedValue({
    stdout: 'py-ok',
    stderr: '',
    exitCode: 0,
    runtimeMs: 12,
    engine: 'browser',
  }),
}));

vi.mock('@/lib/executors/sqlExecutor', () => ({
  executeSqlInBrowser: vi.fn().mockResolvedValue({
    stdout: 'sql-ok',
    stderr: '',
    exitCode: 0,
    runtimeMs: 5,
    engine: 'browser',
    sqlTables: [{ columns: ['x'], values: [[1]] }],
  }),
}));

import { runCode, normalizeOutput, runTestSuite } from '@/lib/runCode';
import { executeJsInBrowser } from '@/lib/executors/jsExecutor';
import { executeTsInBrowser } from '@/lib/executors/tsExecutor';
import { executePythonInBrowser } from '@/lib/executors/pyodideExecutor';
import { executeSqlInBrowser } from '@/lib/executors/sqlExecutor';

describe('lib/runCode dispatcher & test judge', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({
          stdout: 'server-ok',
          stderr: '',
          exitCode: 0,
          runtimeMs: 42,
          engine: 'server',
        }),
      })
    );
  });

  it('dispatches python, javascript, typescript, and sql to browser executors', async () => {
    const py = await runCode({ language: 'python', code: 'print(1)', stdin: 'a' });
    const js = await runCode({ language: 'javascript', code: 'console.log(1)', stdin: 'b' });
    const ts = await runCode({ language: 'typescript', code: 'console.log(1)', stdin: 'c' });
    const sql = await runCode({ language: 'sql', code: 'SELECT 1;' });

    expect(executePythonInBrowser).toHaveBeenCalledWith('print(1)', 'a', undefined);
    expect(executeJsInBrowser).toHaveBeenCalledWith('console.log(1)', 'b');
    expect(executeTsInBrowser).toHaveBeenCalledWith('console.log(1)', 'c');
    expect(executeSqlInBrowser).toHaveBeenCalledWith('SELECT 1;', '', undefined);

    expect(py.engine).toBe('browser');
    expect(js.engine).toBe('browser');
    expect(ts.engine).toBe('browser');
    expect(sql.sqlTables).toHaveLength(1);
  });

  it('dispatches c, cpp, java, and rust to /api/run', async () => {
    for (const lang of ['c', 'cpp', 'java', 'rust'] as const) {
      const res = await runCode({ language: lang, code: 'int main(){}', stdin: '42' });
      expect(res.engine).toBe('server');
      expect(res.stdout).toBe('server-ok');
    }
    expect(fetch).toHaveBeenCalledTimes(4);
  });

  it('normalizes CRLF, trailing spaces, and leading/trailing blank newlines', () => {
    expect(normalizeOutput('\nhello   \r\nworld\t\t\r\n\n')).toBe('hello\nworld');
  });

  it('halts on the first failed case when failFast is true', async () => {
    (executeJsInBrowser as any)
      .mockResolvedValueOnce({ stdout: '1', stderr: '', exitCode: 0, runtimeMs: 2, engine: 'browser' })
      .mockResolvedValueOnce({ stdout: '999', stderr: '', exitCode: 0, runtimeMs: 2, engine: 'browser' })
      .mockResolvedValueOnce({ stdout: '3', stderr: '', exitCode: 0, runtimeMs: 2, engine: 'browser' });

    const suite = await runTestSuite({
      language: 'javascript',
      code: 'console.log(1)',
      failFast: true,
      testCases: [
        { input: '1', expectedOutput: '1' },
        { input: '2', expectedOutput: '2' },
        { input: '3', expectedOutput: '3' },
      ],
    });

    expect(suite.allPassed).toBe(false);
    expect(suite.passedCount).toBe(1);
    expect(suite.totalCount).toBe(3);
    expect(suite.results).toHaveLength(2);
    expect(executeJsInBrowser).toHaveBeenCalledTimes(2);
  });
});
