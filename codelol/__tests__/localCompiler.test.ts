import { describe, it, expect } from 'vitest';
import { runLocalCompiler } from '@/lib/localCompiler';

describe('runLocalCompiler (in-website server execution)', () => {
  it('executes Python code and returns stdout', async () => {
    const res = await runLocalCompiler('python', 'print("Hello CodeLOL")');
    expect(res.error).toBe('');
    expect(res.output.trim()).toBe('Hello CodeLOL');
  });

  it('evaluates Python assertions and strips verification markers from stdout', async () => {
    const res = await runLocalCompiler(
      'python',
      'def add(a, b):\n    return a + b\nprint("done")',
      [
        { id: 't1', code: 'add(2, 3) == 5' },
        { id: 't2', code: 'add(1, 1) == 3' },
      ]
    );
    expect(res.error).toBe('');
    expect(res.output.trim()).toBe('done');
    expect(res.verificationResults).toEqual([
      { id: 't1', passed: true },
      { id: 't2', passed: false },
    ]);
  });

  it('returns Python syntax errors cleanly', async () => {
    const res = await runLocalCompiler('python', 'print("unclosed');
    expect(res.error).toContain('SyntaxError');
  });

  it('compiles and runs C code using local gcc', async () => {
    const code = `#include <stdio.h>\nint main() { printf("Hello C"); return 0; }`;
    const res = await runLocalCompiler('c', code);
    expect(res.error).toBe('');
    expect(res.output.trim()).toBe('Hello C');
  });

  it('compiles and runs C++ code using local g++', async () => {
    const code = `#include <iostream>\nint main() { std::cout << "Hello C++"; return 0; }`;
    const res = await runLocalCompiler('cpp', code);
    expect(res.error).toBe('');
    expect(res.output.trim()).toBe('Hello C++');
  });
});
