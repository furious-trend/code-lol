import { POST, __resetKeyPoolForTests } from '../app/api/roast/route';
import { checkRateLimit, checkGuestRateLimit } from '../lib/rateLimit';
import { createClient } from '@/lib/supabase/server';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn().mockResolvedValue({
    rpc: vi.fn().mockResolvedValue({ data: true, error: null }),
  }),
}));

vi.mock('../lib/rateLimit', () => ({
  checkRateLimit: vi.fn(() => ({ success: true, allowed: true })),
  checkGuestRateLimit: vi.fn(() => ({ success: true, allowed: true })),
}));

describe('/api/roast route (OmniRoute only)', () => {
  beforeEach(() => {
    vi.resetModules();
    __resetKeyPoolForTests();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  const createRequest = (body: Record<string, unknown>) =>
    new Request('http://localhost:3000/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

  it('returns 503 when OMNIROUTE_BASE_URL is not configured', async () => {
    const prevUrl = process.env.OMNIROUTE_BASE_URL;
    delete process.env.OMNIROUTE_BASE_URL;
    try {
      const response = await POST(createRequest({ code: 'console.log(', output: 'SyntaxError', isSuccess: false }));
      expect(response.status).toBe(503);
      const data = await response.json();
      expect(data.fallback).toBe(true);
      expect(data.error).toContain('OMNIROUTE_BASE_URL');
    } finally {
      if (prevUrl !== undefined) process.env.OMNIROUTE_BASE_URL = prevUrl;
    }
  });

  it('returns 400 when code is missing', async () => {
    const response = await POST(createRequest({ code: '', isSuccess: false }));
    expect(response.status).toBe(400);
  });

  it('calls OmniRoute chat completions when OMNIROUTE_BASE_URL is configured', async () => {
    const prevUrl = process.env.OMNIROUTE_BASE_URL;
    const prevKey = process.env.OMNIROUTE_API_KEY;
    const prevFetch = global.fetch;
    process.env.OMNIROUTE_BASE_URL = 'http://localhost:20128/v1';
    process.env.OMNIROUTE_API_KEY = 'test-omni-key';
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        choices: [{ message: { content: 'Periya aalu pah nee! Mass panita po.' } }],
      }),
    }) as unknown as typeof fetch;

    try {
      const response = await POST(
        createRequest({
          language: 'python',
          roastLang: 'Tamil (Tanglish)',
          code: 'print("hello")',
          stdout: 'hello',
          error: 'None',
          passed: true,
        })
      );
      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.fallback).toBe(false);
      expect(data.source).toBe('omniroute');
      expect(data.message).toBe('Periya aalu pah nee! Mass panita po.');
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:20128/v1/chat/completions',
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({
            Authorization: 'Bearer test-omni-key',
          }),
        })
      );
    } finally {
      if (prevUrl === undefined) delete process.env.OMNIROUTE_BASE_URL;
      else process.env.OMNIROUTE_BASE_URL = prevUrl;
      if (prevKey === undefined) delete process.env.OMNIROUTE_API_KEY;
      else process.env.OMNIROUTE_API_KEY = prevKey;
      global.fetch = prevFetch;
    }
  });

  it('retries once on OmniRoute 429 and returns 429 without local jokes if still busy', async () => {
    const prevUrl = process.env.OMNIROUTE_BASE_URL;
    const prevFetch = global.fetch;
    process.env.OMNIROUTE_BASE_URL = 'http://localhost:20128/v1';
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => ({}),
    }) as unknown as typeof fetch;

    try {
      const response = await POST(
        createRequest({
          language: 'javascript',
          roastLang: 'Hindi (Hinglish)',
          code: 'console.log(',
          stdout: '',
          error: 'SyntaxError',
          passed: false,
        })
      );
      expect(response.status).toBe(429);
      const data = await response.json();
      expect(global.fetch).toHaveBeenCalledTimes(2);
      expect(data.fallback).toBe(true);
      expect(data.roast).toBeUndefined();
    } finally {
      if (prevUrl === undefined) delete process.env.OMNIROUTE_BASE_URL;
      else process.env.OMNIROUTE_BASE_URL = prevUrl;
      global.fetch = prevFetch;
    }
  });

  it('returns 429 when app rate limit is exceeded', async () => {
    vi.mocked(checkRateLimit).mockResolvedValueOnce({
      success: false,
      allowed: false,
      error: 'Slow down! Too many requests, try again in a minute',
    } as never);

    const response = await POST(createRequest({ code: 'console.log("flood")', isSuccess: false }));
    expect(response.status).toBe(429);
  });

  it('uses checkGuestRateLimit for unauthenticated guests', async () => {
    vi.mocked(createClient).mockResolvedValueOnce({
      auth: {
        getUser: vi.fn().mockResolvedValue({ data: { user: null }, error: null }),
      },
      rpc: vi.fn().mockResolvedValue({ data: false, error: null }),
    } as unknown as Awaited<ReturnType<typeof createClient>>);
    vi.mocked(checkGuestRateLimit).mockReturnValueOnce({ success: true, allowed: true });

    const prevUrl = process.env.OMNIROUTE_BASE_URL;
    const prevFetch = global.fetch;
    process.env.OMNIROUTE_BASE_URL = 'http://localhost:20128/v1';
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ choices: [{ message: { content: 'Nice!' } }] }),
    }) as unknown as typeof fetch;

    try {
      const request = new Request('http://localhost:3000/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.1' },
        body: JSON.stringify({ code: 'console.log("hi")', passed: true, language: 'javascript' }),
      });
      const response = await POST(request);
      expect(response.status).toBe(200);
      expect(checkGuestRateLimit).toHaveBeenCalledWith('roast:203.0.113.1', 20, 60_000);
    } finally {
      if (prevUrl === undefined) delete process.env.OMNIROUTE_BASE_URL;
      else process.env.OMNIROUTE_BASE_URL = prevUrl;
      global.fetch = prevFetch;
    }
  });

  it('distributes requests round-robin across OMNIROUTE_API_KEYS', async () => {
    const prevUrl = process.env.OMNIROUTE_BASE_URL;
    const prevKeys = process.env.OMNIROUTE_API_KEYS;
    const prevFetch = global.fetch;
    process.env.OMNIROUTE_BASE_URL = 'https://integrate.api.nvidia.com/v1';
    process.env.OMNIROUTE_API_KEYS = 'key-a,key-b,key-c';
    const seenAuth: string[] = [];
    global.fetch = vi.fn().mockImplementation(async (_url, init) => {
      const auth = (init?.headers as Record<string, string>)?.Authorization || '';
      seenAuth.push(auth);
      return {
        ok: true,
        status: 200,
        json: async () => ({ choices: [{ message: { content: 'Mass!' } }] }),
      };
    }) as unknown as typeof fetch;

    try {
      await POST(createRequest({ code: 'print(1)', passed: true, language: 'python' }));
      await POST(createRequest({ code: 'print(2)', passed: true, language: 'python' }));
      await POST(createRequest({ code: 'print(3)', passed: true, language: 'python' }));
      expect(seenAuth).toEqual(['Bearer key-a', 'Bearer key-b', 'Bearer key-c']);
    } finally {
      if (prevUrl === undefined) delete process.env.OMNIROUTE_BASE_URL;
      else process.env.OMNIROUTE_BASE_URL = prevUrl;
      if (prevKeys === undefined) delete process.env.OMNIROUTE_API_KEYS;
      else process.env.OMNIROUTE_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });

  it('fails over immediately on 429 and cools down the rate-limited key', async () => {
    const prevUrl = process.env.OMNIROUTE_BASE_URL;
    const prevKeys = process.env.OMNIROUTE_API_KEYS;
    const prevFetch = global.fetch;
    process.env.OMNIROUTE_BASE_URL = 'https://integrate.api.nvidia.com/v1';
    process.env.OMNIROUTE_API_KEYS = 'key-1,key-2,key-3';
    const seenAuth: string[] = [];
    global.fetch = vi.fn().mockImplementation(async (_url, init) => {
      const auth = (init?.headers as Record<string, string>)?.Authorization || '';
      seenAuth.push(auth);
      if (auth === 'Bearer key-1') {
        return { ok: false, status: 429, json: async () => ({}) };
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({ choices: [{ message: { content: 'Recovered!' } }] }),
      };
    }) as unknown as typeof fetch;

    try {
      const res = await POST(createRequest({ code: 'print(1)', passed: true, language: 'python' }));
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.message).toBe('Recovered!');
      expect(seenAuth).toEqual(['Bearer key-1', 'Bearer key-2']);
    } finally {
      if (prevUrl === undefined) delete process.env.OMNIROUTE_BASE_URL;
      else process.env.OMNIROUTE_BASE_URL = prevUrl;
      if (prevKeys === undefined) delete process.env.OMNIROUTE_API_KEYS;
      else process.env.OMNIROUTE_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });
});
