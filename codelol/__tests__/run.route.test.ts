import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { POST } from '../app/api/run/route';

function makeRequest(body: unknown) {
  return new Request('http://localhost/api/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('/api/run route', () => {
  const origEnv = { ...process.env };
  const origFetch = globalThis.fetch;

  beforeEach(() => {
    process.env = { ...origEnv };
    delete process.env.ONLINECOMPILER_API_KEY;
    delete process.env.PISTON_API_URL;
  });

  afterEach(() => {
    process.env = origEnv;
    globalThis.fetch = origFetch;
    vi.restoreAllMocks();
  });

  it('returns 400 for client-side languages like javascript and python', async () => {
    for (const lang of ['javascript', 'python', 'typescript', 'sql']) {
      const res = await POST(makeRequest({ language: lang, code: 'x = 1' }));
      expect(res.status).toBe(400);
      const data = await res.json();
      expect(data.error).toContain('Client-side language');
    }
  });

  it('returns 400 when language is missing or unsupported', async () => {
    const res = await POST(makeRequest({ language: 'brainfuck', code: '+++' }));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain('Unsupported server language');
  });

  it('returns 413 when code exceeds 20,000 characters', async () => {
    const res = await POST(makeRequest({ language: 'c', code: 'a'.repeat(20_001) }));
    expect(res.status).toBe(413);
  });

  it('returns 413 when stdin exceeds 10,000 characters', async () => {
    const res = await POST(makeRequest({ language: 'cpp', code: 'int main(){}', stdin: 'b'.repeat(10_001) }));
    expect(res.status).toBe(413);
  });

  it('returns 503 with no_server_compiler when no cloud compiler is configured', async () => {
    const res = await POST(makeRequest({ language: 'c', code: 'int main(){return 0;}' }));
    expect(res.status).toBe(503);
    const data = await res.json();
    expect(data.no_server_compiler).toBe(true);
  });

  it('executes via OnlineCompiler.io when ONLINECOMPILER_API_KEY is configured', async () => {
    process.env.ONLINECOMPILER_API_KEY = 'test-key';
    globalThis.fetch = vi.fn().mockResolvedValueOnce(
      new Response(JSON.stringify({ output: 'Hello World\n', error: '', exit_code: 0 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    ) as unknown as typeof fetch;

    const res = await POST(makeRequest({ language: 'cpp', code: '#include <iostream>\nint main(){}' }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.stdout).toBe('Hello World\n');
    expect(data.exitCode).toBe(0);
    expect(data.engine).toBe('server');
  });
});
