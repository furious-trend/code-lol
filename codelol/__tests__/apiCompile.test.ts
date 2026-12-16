import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { POST, getOnlineCompilerKeys } from '../app/api/compile/route';

function makeRequest(body: unknown) {
  return new Request('http://localhost/api/compile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('/api/compile OnlineCompiler.io proxy with multi-key rotation', () => {
  const origEnv = { ...process.env };
  const origFetch = globalThis.fetch;

  beforeEach(() => {
    process.env = { ...origEnv };
    delete process.env.ONLINECOMPILER_API_KEYS;
    delete process.env.ONLINECOMPILER_API_KEY;
  });

  afterEach(() => {
    process.env = origEnv;
    globalThis.fetch = origFetch;
    vi.restoreAllMocks();
  });

  it('splits and trims ONLINECOMPILER_API_KEYS into an array', () => {
    process.env.ONLINECOMPILER_API_KEYS = ' key1 , key2,key3 , key4 , key5 ';
    expect(getOnlineCompilerKeys()).toEqual(['key1', 'key2', 'key3', 'key4', 'key5']);
  });

  it('sends Piston-compatible request and normalizes stdout/stderr', async () => {
    process.env.ONLINECOMPILER_API_KEYS = 'k1,k2,k3,k4,k5';
    vi.spyOn(Math, 'random').mockReturnValue(0.2); // starts at index 1 ('k2')

    const fetchMock = vi.fn().mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          run: { stdout: 'Hello C++\n', stderr: '', code: 0 },
          compile: { stderr: '', code: 0 },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const res = await POST(
      makeRequest({ language: 'cpp', code: '#include <iostream>\nint main(){}', stdin: '42' })
    );

    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toEqual({ actual: 'Hello C++\n', error: 'None' });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.onlinecompiler.io/api/v2/piston/execute');
    expect((init as RequestInit).headers).toMatchObject({
      'Content-Type': 'application/json',
      Authorization: 'k2',
    });
    expect(JSON.parse(String((init as RequestInit).body))).toEqual({
      language: 'cpp',
      version: '*',
      files: [{ content: '#include <iostream>\nint main(){}' }],
      stdin: '42',
    });
  });

  it('automatically rotates to the next key on 429, 401, 403, and network errors', async () => {
    process.env.ONLINECOMPILER_API_KEYS = 'k1,k2,k3,k4,k5';
    vi.spyOn(Math, 'random').mockReturnValue(0); // starts at index 0 ('k1')

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('rate limit', { status: 429 }))
      .mockResolvedValueOnce(new Response('unauthorized', { status: 401 }))
      .mockResolvedValueOnce(new Response('forbidden', { status: 403 }))
      .mockRejectedValueOnce(new Error('network timeout'))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ compile: { stderr: 'error: missing ;' }, run: { stdout: '' } }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const res = await POST(makeRequest({ language: 'c', code: 'int main(){}' }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toEqual({ actual: '', error: 'error: missing ;' });
    expect(fetchMock).toHaveBeenCalledTimes(5);
  });

  it('returns HTTP 429 busy message when all 5 keys fail', async () => {
    process.env.ONLINECOMPILER_API_KEYS = 'k1,k2,k3,k4,k5';
    globalThis.fetch = vi
      .fn()
      .mockImplementation(async () => new Response('busy', { status: 429 })) as unknown as typeof fetch;

    const res = await POST(makeRequest({ language: 'java', code: 'class Main{}' }));
    expect(res.status).toBe(429);
    const data = await res.json();
    expect(data).toEqual({
      actual: '',
      error: 'All compiler slots are busy right now. Please wait 2 seconds and try again.',
    });
  });
});
