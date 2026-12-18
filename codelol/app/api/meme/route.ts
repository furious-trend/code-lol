import { NextResponse } from 'next/server';

const ALLOWED_PREFIX = 'https://huggingface.co/datasets/shafiqahmed0075/codelol-media/';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url');

  if (!targetUrl || !targetUrl.startsWith(ALLOWED_PREFIX)) {
    return NextResponse.json({ error: 'Invalid meme URL' }, { status: 400 });
  }

  try {
    const forwardHeaders: Record<string, string> = {};
    const rangeHeader = request.headers.get('range');
    if (rangeHeader) {
      forwardHeaders['Range'] = rangeHeader;
    }

    const upstream = await fetch(targetUrl, {
      headers: forwardHeaders,
      redirect: 'follow',
    });

    if (!upstream.ok && upstream.status !== 206) {
      return NextResponse.json(
        { error: `Upstream returned ${upstream.status}` },
        { status: upstream.status }
      );
    }

    const responseHeaders = new Headers();
    responseHeaders.set('Content-Type', upstream.headers.get('content-type') || 'video/mp4');
    responseHeaders.set('Accept-Ranges', upstream.headers.get('accept-ranges') || 'bytes');
    responseHeaders.set('Cache-Control', 'public, max-age=86400, s-maxage=86400');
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
