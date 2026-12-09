import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST } from './route';
import { createClient } from '@/lib/supabase/server';
import { checkRateLimit } from '@/lib/rateLimit';
import { runLocalCompiler } from '@/lib/localCompiler';

vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(),
}));

vi.mock('@/lib/rateLimit', () => ({
  checkRateLimit: vi.fn(),
}));

vi.mock('@/lib/localCompiler', () => ({
  runLocalCompiler: vi.fn(),
}));

describe('POST /api/run (self-hosted local compiler)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { id: 'test-user-id' } },
          error: null,
        }),
      },
    });
    (checkRateLimit as any).mockResolvedValue({ allowed: true, success: true });
  });

  it('should return 400 for javascript requests indicating client-side execution', async () => {
    const req = new Request('http://localhost/api/run', {
      method: 'POST',
      body: JSON.stringify({ language: 'javascript', code: 'console.log("hello js")' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain('JavaScript must execute client-side in the browser');
    expect(runLocalCompiler).not.toHaveBeenCalled();
  });

  it('should execute python locally on the website server and return output', async () => {
    (runLocalCompiler as any).mockResolvedValueOnce({
      output: 'hello python',
      error: '',
      verificationResults: [],
    });

    const req = new Request('http://localhost/api/run', {
      method: 'POST',
      body: JSON.stringify({ language: 'python', code: 'print("hello python")' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();

    expect(runLocalCompiler).toHaveBeenCalledWith('python', 'print("hello python")', undefined);
    expect(data.output).toBe('hello python');
    expect(data.error).toBe('');
  });

  it('should return compiler/runtime errors cleanly with 200', async () => {
    (runLocalCompiler as any).mockResolvedValueOnce({
      output: '',
      error: 'SyntaxError: invalid syntax',
      verificationResults: [],
    });

    const req = new Request('http://localhost/api/run', {
      method: 'POST',
      body: JSON.stringify({ language: 'c', code: 'int main() { broken }' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.error).toContain('SyntaxError');
  });

  it('should return 504 if local execution times out', async () => {
    (runLocalCompiler as any).mockResolvedValueOnce({
      output: '',
      error: 'Compilation timed out. Try simpler code.',
      timedOut: true,
    });

    const req = new Request('http://localhost/api/run', {
      method: 'POST',
      body: JSON.stringify({ language: 'cpp', code: 'while(true) {}' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(504);
    const data = await res.json();
    expect(data.error).toBe('Compilation timed out. Try simpler code.');
  });
});
