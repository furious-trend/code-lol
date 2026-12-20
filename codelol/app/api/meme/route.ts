import { NextResponse } from 'next/server';

const ALLOWED_PREFIX = 'https://huggingface.co/datasets/shafiqahmed0075/codelol-media/';
const RESOLVED_URL_TTL_MS = 10 * 60 * 1000;
const resolvedUrlCache = new Map<string, { url: string; expiresAt: number }>();

async function fetchWithCachedRedirect(targetUrl: string, rangeHeader: string | null): Promise<Response> {
  const forwardHeaders: Record<string, string> = {};
  if (rangeHeader) {
    forwardHeaders['Range'] = rangeHeader;
  }

  const cached = resolvedUrlCache.get(targetUrl);
  if (cached && cached.expiresAt > Date.now()) {
    const fastRes = await fetch(cached.url, {
      headers: forwardHeaders,
      signal: AbortSignal.timeout(8000),
    });
    if (fastRes.ok || fastRes.status === 206) {
      return fastRes;
    }
    resolvedUrlCache.delete(targetUrl);
  }

  const upstream = await fetch(targetUrl, {
    headers: forwardHeaders,
    redirect: 'follow',
    signal: AbortSignal.timeout(8000),
  });

  if ((upstream.ok || upstream.status === 206) && upstream.url && upstream.url !== targetUrl) {
    if (resolvedUrlCache.size >= 500) {
      const oldestKey = resolvedUrlCache.keys().next().value;
      if (oldestKey) resolvedUrlCache.delete(oldestKey);
    }
    resolvedUrlCache.set(targetUrl, {
      url: upstream.url,
      expiresAt: Date.now() + RESOLVED_URL_TTL_MS,
    });
  }

  return upstream;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url');

  if (!targetUrl || !targetUrl.startsWith(ALLOWED_PREFIX)) {
    return NextResponse.json({ error: 'Invalid meme URL' }, { status: 400 });
  }

  try {
    const upstream = await fetchWithCachedRedirect(targetUrl, request.headers.get('range'));

    if (!upstream.ok && upstream.status !== 206) {
      return NextResponse.json(
        { error: `Upstream returned ${upstream.status}` },
        { status: upstream.status }
      );
    }

    const responseHeaders = new Headers();
    responseHeaders.set('Content-Type', upstream.headers.get('content-type') || 'video/mp4');
    responseHeaders.set('Accept-Ranges', upstream.headers.get('accept-ranges') || 'bytes');
    responseHeaders.set('Cache-Control', 'public, max-age=31536000, immutable');
    responseHeaders.set('Cross-Origin-Resource-Policy', 'same-origin');

    const contentLength = upstream.headers.get('content-length');
    if (contentLength) responseHeaders.set('Content-Length', contentLength);

    const contentRange = upstream.headers.get('content-range');
    if (contentRange) responseHeaders.set('Content-Range', contentRange);

    return new NextResponse(upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (err) {
    console.error('Error proxying meme video:', err);
    return NextResponse.json({ error: 'Failed to load meme video' }, { status: 502 });
  }
}
