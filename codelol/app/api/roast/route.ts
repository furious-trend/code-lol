// agent-notes: { ctx: "Direct NVIDIA NIM AI roast endpoint using AiKeyPool (least-in-flight + RPM + round-robin + cooldown failover)", deps: ["@/lib/aiKeyPool", "@/lib/roastLanguages", "@/lib/rateLimit", "@/lib/supabase/server"], state: "active", last: "antigravity@2026-12-22" }

import { NextResponse } from 'next/server';
import { AiKeyPool, parseApiKeysFromEnv } from '@/lib/aiKeyPool';
import {
  normalizeRoastLanguage,
  type RoastLanguage,
} from '@/lib/roastLanguages';
import { checkRateLimit, checkGuestRateLimit } from '@/lib/rateLimit';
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

const MAX_RESPONSE_WORDS = 8;

function clampToMaxWords(raw: string, maxWords = MAX_RESPONSE_WORDS): string {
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
  // Prefer ending on a complete sentence boundary within the 8-word cap
  let lastPunctIdx = -1;
  for (let i = 0; i < sliced.length; i++) {
    if (/[.!?]$/.test(sliced[i])) lastPunctIdx = i;
  }
  if (lastPunctIdx >= 2) {
    return sliced.slice(0, lastPunctIdx + 1).join(' ');
  }
  return sliced.join(' ');
}

const LANGUAGE_SLANG_HINTS: Record<RoastLanguage, string> = {
  'Tamil (Tanglish)': 'Use Tamil slang words like da, machi, bro, semma, thalaiva, mass (ONLY Tamil, NO Hindi/Telugu/Kannada/Malayalam).',
  'Telugu (Tenglish)': 'Use Telugu slang words like mawa, ra, babu, bro, keka, adurs (ONLY Telugu, NO Tamil/Hindi/Kannada/Malayalam).',
  'Hindi (Hinglish)': 'Use Hindi slang words like bhai, yaar, dost, mast, badhiya (ONLY Hindi, NO Tamil/Telugu/Kannada/Malayalam).',
  'Kannada (Kanglish)': 'Use Kannada slang words like guru, maga, bro, sakkath, super (ONLY Kannada, NO Tamil/Telugu/Hindi/Malayalam).',
  'Malayalam (Manglish)': 'Use Malayalam slang words like aliya, macha, mone, pwoli, adipoli (ONLY Malayalam, NO Tamil/Telugu/Hindi/Kannada).',
  English: 'Use clean, witty Gen-Z English only (no Indian regional slang).',
};

function buildSystemPrompt(roastLang: RoastLanguage): string {
  const slangHint = LANGUAGE_SLANG_HINTS[roastLang];
  return `You are code-lol, a witty coding critic.
Reply strictly in ${roastLang} using natural Romanized everyday slang (no native script, no quotes, no labels, no extra lines).
${slangHint}
STRICT LIMIT: 1 complete sentence, 5 to 7 words total (never more than 8 words).

If FAILED: read the Output/Error and roast that exact mistake sharply.
If PASSED: read the Output and give a short, normal, friendly appreciation.

Never use slurs. Output ONLY the single sentence.`;
}

async function callNvidiaApi(
  url: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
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
  const content = clampToMaxWords(rawContent);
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

    const isPlaceholderSupabase =
      (process.env.NEXT_PUBLIC_SUPABASE_URL || '').includes('placeholder.supabase.co');

    if (!isPlaceholderSupabase && (!hasAuth || user)) {
      const rateLimit = await checkRateLimit(supabase, '/api/roast', 60, 60);
      if (!rateLimit.success) {
        return NextResponse.json({ error: rateLimit.error }, { status: 429 });
      }
    } else {
      const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
      const guestIp = forwardedFor || request.headers.get('x-real-ip') || 'anonymous-guest';
      const guestLimit = checkGuestRateLimit(`roast:${guestIp}`, 40, 60_000);
      if (!guestLimit.allowed) {
        return NextResponse.json({ error: guestLimit.error }, { status: 429 });
      }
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

    const isErrorCase = !resolvedPassed || (resolvedError && resolvedError !== 'None');
    const resolvedRoastLang: RoastLanguage = rawRoastLang
      ? normalizeRoastLanguage(rawRoastLang)
      : normalizeRoastLanguage(humorPref);

    const systemPrompt = buildSystemPrompt(resolvedRoastLang);
    const trimmedOutput = resolvedStdout.slice(0, 200) || '(no output)';
    const userPrompt = isErrorCase
      ? `FAILED (${language || 'code'})\nError: ${resolvedError.slice(0, 240)}\nOutput: ${trimmedOutput}`
      : `PASSED (${language || 'code'})\nOutput: ${trimmedOutput}`;

    const targetUrl = `${baseUrl.replace(/\/+$/, '')}/chat/completions`;
    const rankedKeys = keyPool.rankKeys(apiKeys);
    const isMultiKey = rankedKeys.length > 1;

    let lastStatus = 502;
    let lastHadNetworkError = false;

    for (let i = 0; i < rankedKeys.length; i++) {
      const apiKey = rankedKeys[i];
      keyPool.acquire(apiKey);
      try {
        let result = await callNvidiaApi(targetUrl, apiKey, model, systemPrompt, userPrompt);

        // Single-key mode: retry once after 1s on HTTP 429
        if (!isMultiKey && result.status === 429) {
          await new Promise((resolve) => setTimeout(resolve, 1000));
          result = await callNvidiaApi(targetUrl, apiKey, model, systemPrompt, userPrompt);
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
