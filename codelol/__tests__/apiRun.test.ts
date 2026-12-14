import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { POST } from '@/app/api/run/route';

describe('/api/run route', () => {
  const originalKey = process.env.ONLINECOMPILER_API_KEY;
  const originalPiston = process.env.PISTON_API_URL;

  beforeEach(() => {
    vi.restoreAllMocks();
    process.env.ONLINECOMPILER_API_KEY = 'test-key';
    delete process.env.PISTON_API_URL;
  });

  afterEach(() => {
    process.env.ONLINECOMPILER_API_KEY = originalKey;
    process.env.PISTON_API_URL = originalPiston;
  });

  const makeReq = (body: unknown) =>
    new Request('http://localhost:3000/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

  it('rejects client-side languages (python, sql, javascript, typescript) with HTTP 400', async () => {
    for (const lang of ['python', 'sql', 'javascript', 'typescript']) {
      const res = await POST(makeReq({ language: lang, code: 'x = 1' }));
      expect(res.status).toBe(400);
      const data = await res.json();
      expect(data.error).toContain('Client-side language');
    }
  });

  it('rejects code > 20000 chars or stdin > 10000 chars with HTTP 413', async () => {
    const bigCodeRes = await POST(makeReq({ language: 'cpp', code: 'a'.repeat(20001) }));
    expect(bigCodeRes.status).toBe(413);

    const bigStdinRes = await POST(
      makeReq({ language: 'cpp', code: 'int main(){}', stdin: 'b'.repeat(10001) })
    );
    expect(bigStdinRes.status).toBe(413);
  });

  it('retries on HTTP 429 and returns successful ExecutionResult', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({}), { status: 429 }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ stdout: '42\n', stderr: '', exit_code: 0 }),
          { status: 200 }
        )
      );
    vi.stubGlobal('fetch', fetchMock);

    const res = await POST(makeReq({ language: 'rust', code: 'fn main(){}' }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.stdout).toBe('42\n');
    expect(data.engine).toBe('server');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
