// agent-notes: { ctx: "Self-hosted compiler API route for Python, C, C++, and Java execution with client-side JS enforcement", deps: ["next/server", "@/lib/supabase/server", "@/lib/rateLimit", "@/lib/localCompiler"], state: active, last: "antigravity@2026-12-09" }
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { checkRateLimit } from '@/lib/rateLimit';
import { runLocalCompiler } from '@/lib/localCompiler';

const COMPILER_MAP: Record<string, string> = {
  // Python
  'python': 'python-3.14',
  'python-3.14': 'python-3.14',
  'py': 'python-3.14',

  // C
  'c': 'gcc-15',
  'gcc-15': 'gcc-15',

  // C++
  'cpp': 'g++-15',
  'c++': 'g++-15',
  'g++-15': 'g++-15',

  // Java
  'java': 'openjdk-25',
  'openjdk-25': 'openjdk-25',
};

export async function POST(request: Request) {
  try {
    // 1. Supabase server auth verification
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (!user || authError) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in to run code.' },
        { status: 401 }
      );
    }

    // 2. Parse and enforce body bounds
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON payload.' },
        { status: 400 }
      );
    }

    const { language, code, assertions } = body || {};

    if (!language || typeof language !== 'string') {
      return NextResponse.json(
        { error: 'Language is required.' },
        { status: 400 }
      );
    }

    const normalizedLang = language.toLowerCase();
    if (normalizedLang === 'javascript' || normalizedLang === 'js') {
      return NextResponse.json(
        { error: 'JavaScript must execute client-side in the browser.' },
        { status: 400 }
      );
    }

    const compiler = COMPILER_MAP[normalizedLang];
    if (!compiler) {
      return NextResponse.json(
        { error: `Language '${language}' is not supported.` },
        { status: 400 }
      );
    }

    if (code === undefined || code === null || typeof code !== 'string') {
      return NextResponse.json(
        { error: 'Code string is required.' },
        { status: 400 }
      );
    }

    // Enforce body bounds: max 20,000 characters (~20KB)
    if (code.length > 20000) {
      return NextResponse.json(
        { error: 'Code exceeds maximum allowed size (20KB limit).' },
        { status: 400 }
      );
    }

    // Bounds on assertions
    if (assertions !== undefined && !Array.isArray(assertions)) {
      return NextResponse.json(
        { error: 'Assertions must be an array.' },
        { status: 400 }
      );
    }

    if (Array.isArray(assertions) && assertions.length > 20) {
      return NextResponse.json(
        { error: 'Too many assertions (maximum 20 allowed).' },
        { status: 400 }
      );
    }

    // 3. DB-backed rate limiting (10 per minute)
    const rateLimit = await checkRateLimit(supabase, '/api/run', 10, 60);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: rateLimit.error || 'Too many requests. Please wait a moment before running code again 🐢' },
        { status: 429 }
      );
    }

    // 4. Execute locally on this website's server (no external compiler API)
    const result = await runLocalCompiler(normalizedLang, code, assertions);

    if (result.timedOut) {
      return NextResponse.json(
        { error: result.error || 'Compilation timed out. Try simpler code.' },
        { status: 504 }
      );
    }

    return NextResponse.json(
      {
        output: result.output,
        error: result.error || '',
        verificationResults: result.verificationResults ?? [],
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Failed to parse request or internal error.' },
      { status: 500 }
    );
  }
}
