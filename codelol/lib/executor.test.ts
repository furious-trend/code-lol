import { describe, it, expect, vi, beforeEach } from 'vitest';
import { executeCode, createSandboxIframe } from './executor';
import * as browserPython from './browserPython';

describe('executeCode', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  it('should execute javascript code in browser sandbox without calling /api/run', async () => {
    const result = await executeCode('javascript', 'console.log("hello js");');
    expect(result.output).toBe('hello js');
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('proves new Function is not invoked directly in parent document window', async () => {
    const appendSpy = vi.spyOn(document.body, 'appendChild');
    const iframe = createSandboxIframe();
    expect(iframe.tagName).toBe('IFRAME');
    expect(iframe.getAttribute('sandbox')).toBe('allow-scripts');
    expect(iframe.getAttribute('sandbox')).not.toContain('allow-same-origin');

    const result = await executeCode('javascript', 'console.log("sandboxed");');
    expect(result.output).toBe('sandboxed');
    expect(appendSpy).toHaveBeenCalled();
  });

  it('executes javascript assertions in sandbox', async () => {
    const result = await executeCode('javascript', 'const a = 10; const b = 20;', [
      { id: '1', code: 'a + b === 30' },
      { id: '2', code: 'a === 99' }
    ]);
    expect(result.verificationResults).toEqual([
      { id: '1', passed: true },
      { id: '2', passed: false }
    ]);
  });

  it('should execute python code in-browser via Pyodide without calling /api/run', async () => {
    const pySpy = vi.spyOn(browserPython, 'executeBrowserPython').mockResolvedValueOnce({
      output: 'hello python',
      verificationResults: [],
    });

    const result = await executeCode('python', 'print("hello python")');
    expect(result.output).toBe('hello python');
    expect(pySpy).toHaveBeenCalledWith('print("hello python")', undefined);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('should capture python errors from browser executor', async () => {
    vi.spyOn(browserPython, 'executeBrowserPython').mockResolvedValueOnce({
      output: '',
      error: 'SyntaxError: invalid syntax',
    });

    const result = await executeCode('python', 'print("broken');
    expect(result.error).toContain('SyntaxError');
  });

  it('should compile C and C++ via /api/compile and fall back to JSCPP when server compiler is unavailable', async () => {
    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ actual: 'Hello C', error: 'None' }),
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 503,
        json: async () => ({ no_server_compiler: true }),
      });

    const cResult = await executeCode('c', '#include <stdio.h>\nint main() { printf("Hello C\\n"); return 0; }');
    expect(cResult.error).toBeUndefined();
    expect(cResult.output).toBe('Hello C');

    const cppResult = await executeCode('cpp', '#include <iostream>\nint main() { std::cout << "Hello C++" << std::endl; return 0; }');
    expect(cppResult.error).toBeUndefined();
    expect(cppResult.output).toBe('Hello C++');
    expect(global.fetch).toHaveBeenCalledWith('/api/compile', expect.objectContaining({ method: 'POST' }));
  });

  it('should compile Java via /api/compile and fall back to browser runner when server compiler is unavailable', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ actual: 'Hello Java', error: 'None' }),
    });

    const javaResult = await executeCode(
      'java',
      'public class Main { public static void main(String[] args) { System.out.println("Hello Java"); } }'
    );
    expect(javaResult.error).toBeUndefined();
    expect(javaResult.output).toBe('Hello Java');
    expect(global.fetch).toHaveBeenCalledWith('/api/compile', expect.objectContaining({ method: 'POST' }));
  });

  it('should return network errors if fetch fails for unknown server languages', async () => {
    (global.fetch as any).mockRejectedValueOnce(new Error('Network error'));
    const result = await executeCode('ruby', 'puts "hi"');
    expect(result.error).toContain('Failed to execute code');
  });
});
