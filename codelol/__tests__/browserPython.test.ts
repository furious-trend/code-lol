import { describe, it, expect, vi, beforeEach } from 'vitest';
import { executeBrowserPython, __resetPyodideForTests } from '@/lib/browserPython';

describe('executeBrowserPython', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    __resetPyodideForTests();
  });

  it('runs Python code via window.loadPyodide and parses stdout + verificationResults', async () => {
    const mockRunPythonAsync = vi.fn().mockResolvedValueOnce(
      JSON.stringify({
        output: 'Hello CodeLOL\n',
        stderr: '',
        error: '',
        verificationResults: [{ id: 't1', passed: true }],
      })
    );

    (window as any).loadPyodide = vi.fn().mockResolvedValue({
      runPythonAsync: mockRunPythonAsync,
    });

    const result = await executeBrowserPython('print("Hello CodeLOL")', [
      { id: 't1', code: 'True' },
    ]);

    expect(result.output).toBe('Hello CodeLOL');
    expect(result.error).toBeUndefined();
    expect(result.verificationResults).toEqual([{ id: 't1', passed: true }]);
    expect(mockRunPythonAsync).toHaveBeenCalledTimes(1);
  });

  it('returns Python errors cleanly when runtime error occurs', async () => {
    const mockRunPythonAsync = vi.fn().mockResolvedValueOnce(
      JSON.stringify({
        output: '',
        stderr: '',
        error: 'Line 1: SyntaxError: invalid syntax',
        verificationResults: [],
      })
    );

    (window as any).loadPyodide = vi.fn().mockResolvedValue({
      runPythonAsync: mockRunPythonAsync,
    });

    const result = await executeBrowserPython('print("broken');
    expect(result.error).toContain('SyntaxError');
  });
});
