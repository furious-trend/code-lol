import { NextResponse } from 'next/server';
import type { ExecutionResult, SupportedLanguage } from '@/lib/executors/types';

const CLIENT_SIDE_LANGUAGES = new Set([
  'python',
  'py',
  'python3',
  'javascript',
  'js',
  'typescript',
  'ts',
  'sql',
  'sqlite',
]);

export const SERVER_COMPILER_MAP: Record<
  Extract<SupportedLanguage, 'c' | 'cpp' | 'java' | 'rust'>,
  { onlineCompilerId: string; pistonLang: string; pistonVersion: string }
> = {
  c: { onlineCompilerId: 'c-gcc', pistonLang: 'c', pistonVersion: '10.2.0' },
  cpp: { onlineCompilerId: 'cpp-gcc', pistonLang: 'cpp', pistonVersion: '10.2.0' },
  java: { onlineCompilerId: 'java-openjdk', pistonLang: 'java', pistonVersion: '15.0.2' },
  rust: { onlineCompilerId: 'rust', pistonLang: 'rust', pistonVersion: '1.68.2' },
};

const RETRY_DELAYS_MS = [800, 1600];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(
  url: string,
  init: RequestInit
): Promise<Response> {
  let lastRes: Response | null = null;
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    const res = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(15000),
    });
    if (res.status !== 429 && res.status !== 503) {
      return res;
    }
    lastRes = res;
    if (attempt < RETRY_DELAYS_MS.length) {
      await sleep(RETRY_DELAYS_MS[attempt]);
    }
  }
  return lastRes as Response;
}

export async function POST(request: Request) {
  const t0 = performance.now();

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const rawLang = typeof body?.language === 'string' ? body.language.toLowerCase().trim() : '';
  if (!rawLang) {
    return NextResponse.json({ error: 'Language is required' }, { status: 400 });
  }

  if (CLIENT_SIDE_LANGUAGES.has(rawLang)) {
    return NextResponse.json(
      { error: 'Client-side language must run in browser' },
      { status: 400 }
    );
  }

  const normalizedLang = (rawLang === 'c++' ? 'cpp' : rawLang === 'rs' ? 'rust' : rawLang) as keyof typeof SERVER_COMPILER_MAP;
  const compilerConfig = SERVER_COMPILER_MAP[normalizedLang];
  if (!compilerConfig) {
    return NextResponse.json(
      { error: `Unsupported server language: ${rawLang}` },
      { status: 400 }
    );
  }

  const code = body?.code;
  if (typeof code !== 'string' || code.trim().length === 0) {
    return NextResponse.json({ error: 'Code is required' }, { status: 400 });
  }
  if (code.length > 20000) {
    return NextResponse.json(
      { error: 'Code exceeds 20000 character limit' },
      { status: 413 }
    );
  }

  const stdin = typeof body?.stdin === 'string' ? body.stdin : '';
  if (stdin.length > 10000) {
    return NextResponse.json(
      { error: 'stdin exceeds 10000 character limit' },
      { status: 413 }
    );
  }

  const onlineCompilerKey = process.env.ONLINECOMPILER_API_KEY;
  const pistonUrl = process.env.PISTON_API_URL;

  try {
    if (onlineCompilerKey) {
      const res = await fetchWithRetry('https://api.onlinecompiler.io/api/v2/run-code/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: onlineCompilerKey,
        },
        body: JSON.stringify({
          compiler: compilerConfig.onlineCompilerId,
          code,
          input: stdin,
        }),
      });

      if (res.status === 429 || res.status === 503) {
        return NextResponse.json(
          {
            stdout: '',
            stderr: 'Compiler busy, please try again in a moment',
            exitCode: 1,
            runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
            engine: 'server',
          } satisfies ExecutionResult,
          { status: 429 }
        );
      }

      const data = (await res.json()) as {
        output?: string;
        stdout?: string;
        error?: string;
        stderr?: string;
        compiler_error?: string;
        exit_code?: number;
        status?: string;
      };

      const stdout = String(data.stdout ?? data.output ?? '');
      const stderr = [data.compiler_error, data.stderr, data.error]
        .filter((s) => typeof s === 'string' && s.trim().length > 0)
        .join('\n')
        .trim();
      const exitCode =
        typeof data.exit_code === 'number'
          ? data.exit_code
          : stderr
          ? 1
          : 0;

      const result: ExecutionResult = {
        stdout,
        stderr,
        exitCode,
        runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
        engine: 'server',
      };
      return NextResponse.json(result);
    }

    if (pistonUrl) {
      const res = await fetchWithRetry(pistonUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: compilerConfig.pistonLang,
          version: compilerConfig.pistonVersion,
          files: [{ content: code }],
          stdin,
        }),
      });

      if (res.status === 429 || res.status === 503) {
        return NextResponse.json(
          {
            stdout: '',
            stderr: 'Compiler busy, please try again in a moment',
            exitCode: 1,
            runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
            engine: 'server',
          } satisfies ExecutionResult,
          { status: 429 }
        );
      }

      const data = (await res.json()) as {
        compile?: { stdout?: string; stderr?: string; code?: number };
        run?: { stdout?: string; stderr?: string; code?: number };
      };

      const stderr = [data.compile?.stderr, data.run?.stderr]
        .filter((s) => typeof s === 'string' && s.trim().length > 0)
        .join('\n')
        .trim();
      const stdout = String(data.run?.stdout ?? '');
      const exitCode =
        data.compile?.code && data.compile.code !== 0
          ? data.compile.code
          : data.run?.code ?? (stderr ? 1 : 0);

      const result: ExecutionResult = {
        stdout,
        stderr,
        exitCode,
        runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
        engine: 'server',
      };
      return NextResponse.json(result);
    }

    return NextResponse.json(
      {
        error: 'No server compiler configured (set ONLINECOMPILER_API_KEY or PISTON_API_URL)',
        no_server_compiler: true,
      },
      { status: 503 }
    );
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Server execution failed';
    return NextResponse.json(
      {
        stdout: '',
        stderr: msg,
        exitCode: 1,
        runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
        engine: 'server',
      } satisfies ExecutionResult,
      { status: 500 }
    );
  }
}
