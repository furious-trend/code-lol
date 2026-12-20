import { NextResponse } from 'next/server';

const ONLINECOMPILER_PISTON_URL = 'https://api.onlinecompiler.io/api/v2/piston/execute';
const RETRYABLE_STATUSES = new Set([429, 401, 403]);
const MAX_CODE_CHARS = 20_000;
const MAX_STDIN_CHARS = 10_000;

interface PistonExecuteResponse {
  compile?: {
    stdout?: string;
    stderr?: string;
    code?: number;
  };
  run?: {
    stdout?: string;
    stderr?: string;
    code?: number;
  };
  message?: string;
}

export function getOnlineCompilerKeys(): string[] {
  const multi = process.env.ONLINECOMPILER_API_KEYS || '';
  const single = process.env.ONLINECOMPILER_API_KEY || '';
  const raw = multi.trim() ? multi : single;
  return Array.from(
    new Set(
      raw
        .split(',')
        .map((k) => k.trim())
        .filter((k) => k.length > 0)
    )
  );
}

export async function POST(request: Request) {
  let body: { language?: unknown; code?: unknown; stdin?: unknown };
  try {
    body = (await request.json()) as { language?: unknown; code?: unknown; stdin?: unknown };
  } catch {
    return NextResponse.json(
      { actual: '', error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const language = typeof body.language === 'string' ? body.language.trim() : '';
  const code = typeof body.code === 'string' ? body.code : '';
  const stdin = typeof body.stdin === 'string' ? body.stdin : '';

  if (!language || !code) {
    return NextResponse.json(
      { actual: '', error: 'Both language and code are required.' },
      { status: 400 }
    );
  }

  if (code.length > MAX_CODE_CHARS) {
    return NextResponse.json(
      { actual: '', error: `Code exceeds maximum limit of ${MAX_CODE_CHARS} characters.` },
      { status: 413 }
    );
  }

  if (stdin.length > MAX_STDIN_CHARS) {
    return NextResponse.json(
      { actual: '', error: `Stdin exceeds maximum limit of ${MAX_STDIN_CHARS} characters.` },
      { status: 413 }
    );
  }

  const keys = getOnlineCompilerKeys();
  if (keys.length === 0) {
    return NextResponse.json(
      {
        actual: '',
        error: 'No compiler API keys configured (ONLINECOMPILER_API_KEYS).',
        no_server_compiler: true,
      },
      { status: 503 }
    );
  }

  // Pick a random starting index to distribute load evenly across all keys
  const startIndex = Math.floor(Math.random() * keys.length);

  for (let offset = 0; offset < keys.length; offset++) {
    const apiKey = keys[(startIndex + offset) % keys.length];
    try {
      const upstreamRes = await fetch(ONLINECOMPILER_PISTON_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: apiKey,
        },
        body: JSON.stringify({
          language,
          version: '*',
          files: [{ content: code }],
          stdin: stdin || '',
        }),
        signal: AbortSignal.timeout(15_000),
      });

      if (RETRYABLE_STATUSES.has(upstreamRes.status)) {
        continue;
      }

      if (!upstreamRes.ok) {
        const errText = await upstreamRes.text().catch(() => '');
        return NextResponse.json(
          {
            actual: '',
            error: errText || `Compiler service returned HTTP ${upstreamRes.status}`,
          },
          { status: upstreamRes.status >= 500 ? 502 : upstreamRes.status }
        );
      }

      const data = (await upstreamRes.json()) as PistonExecuteResponse;
      const actual = data.run?.stdout || '';
      const rawError = data.compile?.stderr || data.run?.stderr || 'None';

      return NextResponse.json({
        actual,
        error: rawError && rawError.trim().length > 0 ? rawError : 'None',
      });
    } catch {
      // Network error or timeout on this key — rotate to the next key
      continue;
    }
  }

  return NextResponse.json(
    {
      actual: '',
      error: 'All compiler slots are busy right now. Please wait 2 seconds and try again.',
    },
    { status: 429 }
  );
}
