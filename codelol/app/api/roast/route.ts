// agent-notes: { ctx: "Direct NVIDIA NIM AI roast endpoint using AiKeyPool (least-in-flight + RPM + round-robin + cooldown failover)", deps: ["@/lib/aiKeyPool", "@/lib/roastLanguages", "@/lib/rateLimit", "@/lib/supabase/server"], state: "active", last: "antigravity@2026-12-22" }

import { NextResponse } from 'next/server';
import { AiKeyPool, parseApiKeysFromEnv } from '@/lib/aiKeyPool';
import {
  normalizeRoastLanguage,
  type RoastLanguage,
} from '@/lib/roastLanguages';
import { checkGuestRateLimit } from '@/lib/rateLimit';
import { createClient } from '@/lib/supabase/server';

const DEFAULT_NVIDIA_BASE_URL = 'https://integrate.api.nvidia.com/v1';
const DEFAULT_NVIDIA_MODEL = 'nvidia/nemotron-3.5-lightning-30b-a3b';
const REQUEST_TIMEOUT_MS = 10_000;

// Shared per-instance load balancer pool for concurrent user requests
const keyPool = new AiKeyPool();

export function __resetKeyPoolForTests() {
  keyPool.reset();
}

interface ChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
}

const MAX_ROAST_WORDS = 9;
const MAX_APPRECIATION_WORDS = 5;

function clampToMaxWords(raw: string, maxWords: number): string {
  const firstLine = raw
    .split(/\r?\n/)
    .map((line) =>
      line
        .replace(/^(line\s*\d+|roast|appreciation|output|compiler)\s*:\s*/i, '')
        .replace(/^["'`]+|["'`]+$/g, '')
        .trim()
    )
    .find(Boolean);

  if (!firstLine) return '';
  const words = firstLine.split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return firstLine;

  const sliced = words.slice(0, maxWords);
  // Prefer ending on a complete sentence boundary within the word cap
  let lastPunctIdx = -1;
  for (let i = 0; i < sliced.length; i++) {
    if (/[.!?]$/.test(sliced[i])) lastPunctIdx = i;
  }
  if (lastPunctIdx >= 2) {
    return sliced.slice(0, lastPunctIdx + 1).join(' ');
  }
  return sliced.join(' ');
}

const LANGUAGE_SLANG_HINTS: Record<RoastLanguage, { slang: string; roastEx: string; praiseEx: string }> = {
  'Tamil (Tanglish)': {
    slang: 'Use natural Tamil Tanglish slang ONLY (no Hindi/Telugu/Kannada/Malayalam).',
    roastEx: 'Onna padika vachathuku naalu madu vangidalam',
    praiseEx: 'Periya alu tha nenga!',
  },
  'Telugu (Tenglish)': {
    slang: 'Use natural Telugu Tenglish slang ONLY (no Tamil/Hindi/Kannada/Malayalam).',
    roastEx: 'Idhi code ah leka comedy ah?',
    praiseEx: 'Mass ra mawa!',
  },
  'Hindi (Hinglish)': {
    slang: 'Use natural Hindi Hinglish slang ONLY (no Tamil/Telugu/Kannada/Malayalam).',
    roastEx: 'Beta tumse na ho payega',
    praiseEx: 'Kya baat hai boss!',
  },
  'Kannada (Kanglish)': {
    slang: 'Use natural Kannada Kanglish slang ONLY (no Tamil/Telugu/Hindi/Malayalam).',
    roastEx: 'Yen guru compiler altha ide',
    praiseEx: 'Guru benki code!',
  },
  'Malayalam (Manglish)': {
    slang: 'Use natural Malayalam Manglish slang ONLY (no Tamil/Telugu/Hindi/Kannada).',
    roastEx: 'Mone ithokke enthu code aanu',
    praiseEx: 'Pwoli macha mass!',
  },
  English: {
    slang: 'Use clean, witty English ONLY (no Indian regional slang).',
    roastEx: 'Even my toaster codes better',
    praiseEx: 'Clean code, total legend!',
  },
};

function buildSystemPrompt(roastLang: RoastLanguage, isErrorCase: boolean): string {
  const hint = LANGUAGE_SLANG_HINTS[roastLang];
  if (isErrorCase) {
    return `You are code-lol, a witty, normal coding buddy.
Reply strictly in ${roastLang} using natural everyday Romanized slang (no native script, no quotes, no labels, no extra lines).
${hint.slang}
Task: Read the Code, Error, and Output. Give a normal, funny roast in that language vibe (example vibe: "${hint.roastEx}") AND clearly tell the exact mistake in the program.
STRICT LIMIT: Maximum ${MAX_ROAST_WORDS} words total. Never exceed ${MAX_ROAST_WORDS} words.
Never use slurs. Output ONLY the single line.`;
  }

  return `You are code-lol, a witty, normal coding buddy.
Reply strictly in ${roastLang} using natural everyday Romanized slang (no native script, no quotes, no labels, no extra lines).
${hint.slang}
Task: Read the Code and Output. Give a short, normal, friendly appreciation in that language vibe (example: "${hint.praiseEx}").
STRICT LIMIT: Maximum ${MAX_APPRECIATION_WORDS} words total. Never exceed ${MAX_APPRECIATION_WORDS} words.
Never use slurs. Output ONLY the single short line.`;
}

async function callNvidiaApi(
  url: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
  maxWords: number
): Promise<{ text: string | null; status: number }> {
  const payload: Record<string, unknown> = {
    model,
    max_tokens: 32,
    temperature: 0.75,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    chat_template_kwargs: { enable_thinking: false },
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!res.ok) {
    return { text: null, status: res.status };
  }

  const data = (await res.json()) as ChatCompletionResponse;
  const rawContent = data.choices?.[0]?.message?.content?.trim() || '';
  const content = clampToMaxWords(rawContent, maxWords);
  return { text: content || null, status: res.status };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      code,
      output,
      stdout,
      error,
      isSuccess,
      passed,
      humorPref = 'general',
      language,
      roastLang: rawRoastLang,
    } = body as {
      code?: string;
      output?: string;
      stdout?: string;
      error?: string;
      isSuccess?: boolean;
      passed?: boolean;
      humorPref?: string;
      language?: string;
      roastLang?: string;
    };

    console.log('RECEIVED HUMOR PREF:', humorPref, 'LANGUAGE:', language, 'ROAST_LANG:', rawRoastLang);

    const supabase = await createClient();
    const hasAuth = typeof (supabase as unknown as { auth?: { getUser?: unknown } })?.auth?.getUser === 'function';
    let user: { id: string } | null = null;
    if (hasAuth) {
      const { data } = await supabase.auth.getUser();
      user = data?.user ?? null;
    }

    // Use per-user (60/min) or per-IP guest (40/min) in-memory limiter so a missing/failing
    // Supabase check_rate_limit RPC on production never falsely blocks logged-in users.
    const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    const guestIp = forwardedFor || request.headers.get('x-real-ip') || 'anonymous-guest';
    const rateKey = user?.id ? `roast:user:${user.id}` : `roast:${guestIp}`;
    const rateMax = user?.id ? 60 : 40;
    const rateLimit = checkGuestRateLimit(rateKey, rateMax, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json({ error: rateLimit.error }, { status: 429 });
    }

    if (!code) {
      return NextResponse.json({ error: 'Code is required' }, { status: 400 });
    }

    const apiKeys = parseApiKeysFromEnv(
      process.env.NVIDIA_API_KEYS,
      process.env.NVIDIA_API_KEY
    );
    if (apiKeys.length === 0) {
      return NextResponse.json(
        { error: 'NVIDIA_API_KEYS is not configured on the server.', fallback: true },
        { status: 503 }
      );
    }

    const baseUrl = process.env.NVIDIA_API_BASE_URL?.trim() || DEFAULT_NVIDIA_BASE_URL;
    const model = process.env.NVIDIA_API_MODEL?.trim() || DEFAULT_NVIDIA_MODEL;

    const resolvedPassed = typeof passed === 'boolean' ? passed : Boolean(isSuccess);
    const resolvedStdout =
      typeof stdout === 'string' ? stdout : typeof output === 'string' ? output : '';
    const resolvedError =
      typeof error === 'string'
        ? error
        : !resolvedPassed && resolvedStdout
          ? resolvedStdout
          : 'None';

    const isErrorCase = Boolean(!resolvedPassed || (resolvedError && resolvedError !== 'None'));
    const resolvedRoastLang: RoastLanguage = rawRoastLang
      ? normalizeRoastLanguage(rawRoastLang)
      : normalizeRoastLanguage(humorPref);

    const maxWords = isErrorCase ? MAX_ROAST_WORDS : MAX_APPRECIATION_WORDS;
    const systemPrompt = buildSystemPrompt(resolvedRoastLang, isErrorCase);
    const trimmedCode = code.trim().slice(0, 600);
    const trimmedOutput = resolvedStdout.slice(0, 200) || '(no output)';
    const userPrompt = isErrorCase
      ? `FAILED (${language || 'code'})\nCode:\n${trimmedCode}\nError: ${resolvedError.slice(0, 240)}\nOutput: ${trimmedOutput}`
      : `PASSED (${language || 'code'})\nCode:\n${trimmedCode}\nOutput: ${trimmedOutput}`;

    const targetUrl = `${baseUrl.replace(/\/+$/, '')}/chat/completions`;
    const rankedKeys = keyPool.rankKeys(apiKeys);
    const isMultiKey = rankedKeys.length > 1;

    let lastStatus = 502;
    let lastHadNetworkError = false;

    for (let i = 0; i < rankedKeys.length; i++) {
      const apiKey = rankedKeys[i];
      keyPool.acquire(apiKey);
      try {
        let result = await callNvidiaApi(targetUrl, apiKey, model, systemPrompt, userPrompt, maxWords);

        // Single-key mode: retry once after 1s on HTTP 429
        if (!isMultiKey && result.status === 429) {
          await new Promise((resolve) => setTimeout(resolve, 1000));
          result = await callNvidiaApi(targetUrl, apiKey, model, systemPrompt, userPrompt, maxWords);
        }

        if (result.text) {
          keyPool.recordSuccess(apiKey);
          return NextResponse.json({
            roast: result.text,
            message: result.text,
            fix: '',
            mood: isErrorCase ? 'facepalm' : 'happy',
            fallback: false,
            source: 'nvidia-ai',
            roastLang: resolvedRoastLang,
          });
        }

        lastStatus = result.status;
        lastHadNetworkError = false;
        keyPool.recordFailure(apiKey, result.status);
      } catch (providerErr) {
        console.error(`NVIDIA AI request failed (key slot ${i + 1}/${rankedKeys.length}):`, providerErr);
        lastStatus = 502;
        lastHadNetworkError = true;
        keyPool.recordFailure(apiKey, 0);
      } finally {
        keyPool.release(apiKey);
      }
    }

    if (lastHadNetworkError) {
      return NextResponse.json(
        { error: 'Failed to reach NVIDIA AI API. Please try again.', fallback: true },
        { status: 502 }
      );
    }

    const status = lastStatus === 429 ? 429 : lastStatus === 402 ? 402 : 502;
    const errMsg =
      lastStatus === 402
        ? 'AI provider quota/billing required (HTTP 402).'
        : lastStatus === 429
          ? 'All AI API keys are temporarily rate-limited (HTTP 429). Please try again in a moment.'
          : `AI provider returned HTTP ${lastStatus}.`;
    return NextResponse.json({ error: errMsg, fallback: true }, { status });
  } catch (err) {
    console.error('Error roasting code:', err);
    return NextResponse.json(
      { error: 'Failed to process roast request.', fallback: true },
      { status: 500 }
    );
  }
}
