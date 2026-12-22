import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { proxy } from '../proxy';

vi.mock('@supabase/ssr', () => ({
  createServerClient: vi.fn(),
}));

describe('Auth Proxy Route Protection', () => {
  const mockGetUser = vi.fn();
  const mockSingle = vi.fn();
  const mockEq = vi.fn(() => ({ single: mockSingle }));
  const mockSelect = vi.fn(() => ({ eq: mockEq }));

  const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-anon-key';

    (createServerClient as any).mockReturnValue({
      auth: { getUser: mockGetUser },
      from: vi.fn(() => ({ select: mockSelect })),
    });
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
  });

  it('redirects unauthenticated visitors on / to /login', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: null } });

    const req = new NextRequest('http://localhost:3000/');
    const res = await proxy(req);

    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toBe('http://localhost:3000/login');
  });

  it('redirects unauthenticated visitors on /learn and /problems to /login?next=...', async () => {
    for (const path of ['/learn', '/problems', '/playground', '/battle', '/settings']) {
      mockGetUser.mockResolvedValueOnce({ data: { user: null } });
      const req = new NextRequest(`http://localhost:3000${path}`);
      const res = await proxy(req);

      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe(
        `http://localhost:3000/login?next=${encodeURIComponent(path)}`
      );
    }
  });

  it('allows unauthenticated visitors to access /login, /auth/callback, and /api/compile', async () => {
    for (const path of ['/login', '/auth/callback', '/api/compile']) {
      mockGetUser.mockResolvedValueOnce({ data: { user: null } });
      const req = new NextRequest(`http://localhost:3000${path}`);
      const res = await proxy(req);

      expect(res.status).toBe(200);
      expect(res.headers.get('location')).toBeNull();
    }
  });

  it('allows authenticated and onboarded users to access /learn', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: { id: 'user-1' } } });
    mockSingle.mockResolvedValueOnce({ data: { onboarding_complete: true } });

    const req = new NextRequest('http://localhost:3000/learn');
    const res = await proxy(req);

    expect(res.status).toBe(200);
    expect(res.headers.get('location')).toBeNull();
  });

  it('redirects authenticated and onboarded users away from /login to /', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: { id: 'user-1' } } });
    mockSingle.mockResolvedValueOnce({ data: { onboarding_complete: true } });

    const req = new NextRequest('http://localhost:3000/login');
    const res = await proxy(req);

    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toBe('http://localhost:3000/');
  });

  it('ignores codelol_local_guest=1 on both localhost and production domains', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: null } });
    const localReq = new NextRequest('http://localhost:3000/learn', {
      headers: { cookie: 'codelol_local_guest=1' },
    });
    const localRes = await proxy(localReq);
    expect(localRes.status).toBe(307);
    expect(localRes.headers.get('location')).toBe(
      'http://localhost:3000/login?next=%2Flearn'
    );

    mockGetUser.mockResolvedValueOnce({ data: { user: null } });
    const prodReq = new NextRequest('https://codelol.vercel.app/learn', {
      headers: { cookie: 'codelol_local_guest=1' },
    });
    const prodRes = await proxy(prodReq);
    expect(prodRes.status).toBe(307);
    expect(prodRes.headers.get('location')).toBe(
      'https://codelol.vercel.app/login?next=%2Flearn'
    );
  });
});
