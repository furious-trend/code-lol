import { describe, it, expect } from 'vitest';
import { executeBrowserCpp } from '@/lib/browserCpp';

describe('executeBrowserCpp (in-browser C/C++ via JSCPP)', () => {
  it('runs C code with printf in-browser', async () => {
    const res = await executeBrowserCpp('c', '#include <stdio.h>\nint main() { printf("Hello C!\\n"); return 0; }');
    expect(res.error).toBeUndefined();
    expect(res.output).toBe('Hello C!');
  });

  it('runs C++ code with std::cout and std::endl in-browser', async () => {
    const res = await executeBrowserCpp('cpp', '#include <iostream>\nint main() { std::cout << "Hello C++!" << std::endl; return 0; }');
    expect(res.error).toBeUndefined();
    expect(res.output).toBe('Hello C++!');
  });

  it('returns syntax errors cleanly', async () => {
    const res = await executeBrowserCpp('cpp', 'int main() { broken syntax }');
    expect(res.error).toBeDefined();
    expect(res.output).toBe('');
  });
});
