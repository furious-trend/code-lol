import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { POST } from './route';

function makeRequest(body: unknown) {
  return new Request('http://localhost/api/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('POST /api/run (hybrid server compiler)', () => {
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

  it('returns 400 for javascript requests indicating client-side execution', async () => {
    const res = await POST(makeRequest({ language: 'javascript', code: 'console.log(1)' }));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain('Client-side language');
  });

  it('returns 400 for python requests indicating client-side execution', async () => {
    const res = await POST(makeRequest({ language: 'python', code: 'print(1)' }));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain('Client-side language');
  });

  it('returns compiler/runtime errors cleanly with 200 when OnlineCompiler returns non-zero exit_code', async () => {
    process.env.ONLINECOMPILER_API_KEY = 'test-key';
    globalThis.fetch = vi.fn().mockResolvedValueOnce(
      new Response(JSON.stringify({ output: '', error: 'error: expected ;', exit_code: 1 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    ) as unknown as typeof fetch;

    const res = await POST(makeRequest({ language: 'c', code: 'int main() { return 0 }' }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.exitCode).toBe(1);
    expect(data.stderr).toContain('expected ;');
  });

  it('executes via Piston when PISTON_API_URL is configured and OnlineCompiler key is absent', async () => {
    process.env.PISTON_API_URL = 'https://emkc.org/api/v2/piston/execute';
    globalThis.fetch = vi.fn().mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          run: { stdout: '42\n', stderr: '', code: 0 },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    ) as unknown as typeof fetch;

    const res = await POST(makeRequest({ language: 'rust', code: 'fn main() { println!("42"); }' }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.stdout).toBe('42\n');
    expect(data.exitCode).toBe(0);
  });
});
