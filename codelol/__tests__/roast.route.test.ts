// agent-notes: { ctx: "Unit tests for /api/roast direct NVIDIA AI endpoint with multi-key load balancing and failover", deps: ["@/app/api/roast/route", "@/lib/rateLimit", "@/lib/supabase/server"], state: "active", last: "antigravity@2026-12-22" }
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

describe('/api/roast route (direct NVIDIA AI key pool)', () => {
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

  it('returns 503 when NVIDIA_API_KEYS is not configured', async () => {
    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevKey = process.env.NVIDIA_API_KEY;
    delete process.env.NVIDIA_API_KEYS;
    delete process.env.NVIDIA_API_KEY;
    try {
      const response = await POST(createRequest({ code: 'console.log(', output: 'SyntaxError', isSuccess: false }));
      expect(response.status).toBe(503);
      const data = await response.json();
      expect(data.fallback).toBe(true);
      expect(data.error).toContain('NVIDIA_API_KEYS');
    } finally {
      if (prevKeys !== undefined) process.env.NVIDIA_API_KEYS = prevKeys;
      if (prevKey !== undefined) process.env.NVIDIA_API_KEY = prevKey;
    }
  });

  it('returns 400 when code is missing', async () => {
    const response = await POST(createRequest({ code: '', isSuccess: false }));
    expect(response.status).toBe(400);
  });

  it('calls NVIDIA chat completions when NVIDIA_API_KEYS is configured', async () => {
    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevFetch = global.fetch;
    process.env.NVIDIA_API_KEYS = 'test-nv-key';
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        choices: [{ message: { content: 'Periya alu tha nenga!' } }],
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
      expect(data.source).toBe('nvidia-ai');
      expect(data.message).toBe('Periya alu tha nenga!');
      expect(global.fetch).toHaveBeenCalledWith(
        'https://integrate.api.nvidia.com/v1/chat/completions',
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({
            Authorization: 'Bearer test-nv-key',
          }),
        })
      );
    } finally {
      if (prevKeys === undefined) delete process.env.NVIDIA_API_KEYS;
      else process.env.NVIDIA_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });

  it('retries once on single-key 429 and returns 429 without local jokes if still busy', async () => {
    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevFetch = global.fetch;
    process.env.NVIDIA_API_KEYS = 'only-key';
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
      if (prevKeys === undefined) delete process.env.NVIDIA_API_KEYS;
      else process.env.NVIDIA_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });

  it('returns 429 when app rate limit is exceeded', async () => {
    vi.mocked(checkGuestRateLimit).mockReturnValueOnce({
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

    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevFetch = global.fetch;
    process.env.NVIDIA_API_KEYS = 'guest-test-key';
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
      expect(checkGuestRateLimit).toHaveBeenCalledWith('roast:203.0.113.1', 40, 60_000);
    } finally {
      if (prevKeys === undefined) delete process.env.NVIDIA_API_KEYS;
      else process.env.NVIDIA_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });

  it('distributes sequential requests evenly across NVIDIA_API_KEYS', async () => {
    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevFetch = global.fetch;
    process.env.NVIDIA_API_KEYS = 'key-a,key-b,key-c';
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
      if (prevKeys === undefined) delete process.env.NVIDIA_API_KEYS;
      else process.env.NVIDIA_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });

  it('fails over immediately on 429 and cools down the rate-limited key', async () => {
    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevFetch = global.fetch;
    process.env.NVIDIA_API_KEYS = 'key-1,key-2,key-3';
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
      if (prevKeys === undefined) delete process.env.NVIDIA_API_KEYS;
      else process.env.NVIDIA_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });

  it('reads output/error and caps failed roast response to maximum 14 words on 1 line', async () => {
    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevFetch = global.fetch;
    process.env.NVIDIA_API_KEYS = 'key-cap';
    let capturedBody = '';
    global.fetch = vi.fn().mockImplementation(async (_url, init) => {
      capturedBody = String(init?.body || '');
      return {
        ok: true,
        status: 200,
        json: async () => ({
          choices: [
            {
              message: {
                content: 'ROAST: One two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen\nHINT: Avoid dividing by zero.',
              },
            },
          ],
        }),
      };
    }) as unknown as typeof fetch;

    try {
      const res = await POST(
        createRequest({
          code: 'print(1/0)',
          stdout: 'traceback here',
          error: 'ZeroDivisionError: division by zero',
          passed: false,
          language: 'python',
          roastLang: 'Tamil',
          recentRoasts: ['Old repeated Tamil roast line'],
        })
      );
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.message).toBe('One two three four five six seven eight nine ten eleven twelve thirteen fourteen');
      expect(data.message.split(/\s+/).length).toBeLessThanOrEqual(14);
      expect(capturedBody).toContain('print(1/0)');
      expect(capturedBody).toContain('ZeroDivisionError: division by zero');
      expect(capturedBody).toContain('traceback here');
      expect(capturedBody).toContain('Old repeated Tamil roast line');
      expect(capturedBody).toContain('DO NOT repeat');
      expect(capturedBody).toContain('Onna padika vachathuku naalu maadu vangirukalam!');
    } finally {
      if (prevKeys === undefined) delete process.env.NVIDIA_API_KEYS;
      else process.env.NVIDIA_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });

  it('caps passed appreciation response to maximum 10 words', async () => {
    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevFetch = global.fetch;
    process.env.NVIDIA_API_KEYS = 'key-praise';
    let capturedBody = '';
    global.fetch = vi.fn().mockImplementation(async (_url, init) => {
      capturedBody = String(init?.body || '');
      return {
        ok: true,
        status: 200,
        json: async () => ({
          choices: [
            {
              message: {
                content: 'Periya alu tha nenga semma mass code bro vera level thalaiva',
              },
            },
          ],
        }),
      };
    }) as unknown as typeof fetch;

    try {
      const res = await POST(
        createRequest({
          code: 'print("ok")',
          stdout: 'ok',
          error: 'None',
          passed: true,
          language: 'python',
          roastLang: 'Tamil',
        })
      );
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.message).toBe('Periya alu tha nenga semma mass code bro vera level');
      expect(data.message.split(/\s+/).length).toBeLessThanOrEqual(10);
      expect(capturedBody).toContain('Periya aalu pah nee! Mass panita po.');
    } finally {
      if (prevKeys === undefined) delete process.env.NVIDIA_API_KEYS;
      else process.env.NVIDIA_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });

  it('returns both AI roast and AI hint in English when the program fails', async () => {
    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevFetch = global.fetch;
    process.env.NVIDIA_API_KEYS = 'key-hint';
    let capturedBody = '';

    global.fetch = vi.fn().mockImplementation(async (_url, init) => {
      capturedBody = String(init?.body || '');
      return {
        ok: true,
        status: 200,
        json: async () => ({
          choices: [
            {
              message: {
                content: 'ROAST: Onna padika vachathuku naalu maadu vangirukalam!\nHINT: Add a colon at the end of your if line.',
              },
            },
          ],
        }),
      };
    }) as unknown as typeof fetch;

    try {
      const res = await POST(
        createRequest({
          code: 'if x > 0\n  print(x)',
          stdout: '',
          error: 'SyntaxError: expected ":"',
          passed: false,
          language: 'python',
          roastLang: 'Tamil (Tanglish)',
        })
      );
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.roast).toBe('Onna padika vachathuku naalu maadu vangirukalam!');
      expect(data.hint).toBe('Add a colon at the end of your if line.');
      expect(capturedBody).toContain('English ONLY');
      expect(capturedBody).toContain('TALKABLE Romanized slang');
    } finally {
      if (prevKeys === undefined) delete process.env.NVIDIA_API_KEYS;
      else process.env.NVIDIA_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });

  it('replaces error-echoing technical roasts with a fluent native reference dialogue while keeping AI English hint', async () => {
    const prevKeys = process.env.NVIDIA_API_KEYS;
    const prevFetch = global.fetch;
    process.env.NVIDIA_API_KEYS = 'key-guard';

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        choices: [
          {
            message: {
              content:
                "ROAST: Missing close quote, string left hangin' dude!\nHINT: Close the double quote at the end of your print statement.",
            },
          },
        ],
      }),
    }) as unknown as typeof fetch;

    try {
      const res = await POST(
        createRequest({
          code: 'print("hello)',
          stdout: '',
          error: 'SyntaxError: unterminated string literal',
          passed: false,
          language: 'python',
          roastLang: 'Tamil (Tanglish)',
        })
      );
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.roast).not.toMatch(/missing|quote|string/i);
      expect(data.hint).toBe('Close the double quote at the end of your print statement.');
    } finally {
      if (prevKeys === undefined) delete process.env.NVIDIA_API_KEYS;
      else process.env.NVIDIA_API_KEYS = prevKeys;
      global.fetch = prevFetch;
    }
  });
});
