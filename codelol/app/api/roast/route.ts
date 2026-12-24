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
const MAX_HINT_WORDS = 16;

function clampWordsOnly(raw: string, maxWords: number): string {
  const cleaned = raw
    .replace(/^(line\s*\d+|roast|appreciation|hint|output|compiler)\s*:\s*/i, '')
    .replace(/^["'`]+|["'`]+$/g, '')
    .trim();

  if (!cleaned) return '';
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return cleaned;

  const sliced = words.slice(0, maxWords);
  let lastPunctIdx = -1;
  for (let i = 0; i < sliced.length; i++) {
    if (/[.!?]$/.test(sliced[i])) lastPunctIdx = i;
  }
  if (lastPunctIdx >= 2) {
    return sliced.slice(0, lastPunctIdx + 1).join(' ');
  }
  return sliced.join(' ');
}

function clampToMaxWords(raw: string, maxWords: number): string {
  const firstLine = raw
    .split(/\r?\n/)
    .map((line) => clampWordsOnly(line, maxWords))
    .find(Boolean);

  return firstLine || '';
}

function parseRoastAndHint(
  raw: string,
  maxRoastWords: number,
  expectHint: boolean
): { text: string; hint: string } {
  if (!expectHint) {
    return { text: clampToMaxWords(raw, maxRoastWords), hint: '' };
  }

  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  let roastLine = '';
  let hintLine = '';

  for (const line of lines) {
    if (/^roast\s*:/i.test(line)) {
      roastLine = line;
    } else if (/^hint\s*:/i.test(line)) {
      hintLine = line;
    } else if (!roastLine) {
      roastLine = line;
    } else if (!hintLine) {
      hintLine = line;
    }
  }

  return {
    text: clampWordsOnly(roastLine, maxRoastWords),
    hint: hintLine ? clampWordsOnly(hintLine, MAX_HINT_WORDS) : '',
  };
}

const LANGUAGE_SLANG_HINTS: Record<RoastLanguage, { roast: string; praise: string }> = {
  'Tamil (Tanglish)': {
    roast:
      'Write in real everyday Tamil Tanglish (Romanized Tamil grammar + words like da, dei, ma, enna, idhukka, padichittu, moodittu, waste, thala, velangum, fees). Example vibe: "Idhukka da fees katti padikkira, olunga paru!". NEVER write pure English. NO Hindi/Telugu/Kannada/Malayalam.',
    praise:
      'Write in real everyday Tamil Tanglish (Romanized Tamil like semma da, mass pannita, kalakkita, thalaiva, super ma, periya aalu). Example vibe: "Semma da, kalakkita thala!". NEVER write pure English. NO Hindi/Telugu/Kannada/Malayalam.',
  },
  'Telugu (Tenglish)': {
    roast:
      'Write in real everyday Telugu Tenglish (Romanized Telugu grammar + words like ra, babu, enti, idhi, chadhuvuko, siggu, waste, mawa, sir, daddy). Example vibe: "Idhena ra nuvvu nerchukunna coding, siggu ledu!". NEVER write pure English. NO Tamil/Hindi/Kannada/Malayalam.',
    praise:
      'Write in real everyday Telugu Tenglish (Romanized Telugu like keka ra, adurs, super babu, racha, mass mawa, goppa). Example vibe: "Keka ra babu, adurs!". NEVER write pure English. NO Tamil/Hindi/Kannada/Malayalam.',
  },
  'Hindi (Hinglish)': {
    roast:
      'Write in real everyday Hindi Hinglish (Romanized Hindi grammar + words like beta, kya, sharam, padhai, tuition, pitaji, nalayak, bakwas, bekaar). Example vibe: "Beta iske liye tuition lagwaya tha kya?". NEVER write pure English. NO Tamil/Telugu/Kannada/Malayalam.',
    praise:
      'Write in real everyday Hindi Hinglish (Romanized Hindi like shabash beta, kamaal, gajab, ekdum mast, lajawab, wah). Example vibe: "Shabash beta, kamaal kar diya!". NEVER write pure English. NO Tamil/Telugu/Kannada/Malayalam.',
  },
  'Kannada (Kanglish)': {
    roast:
      'Write in real everyday Kannada Kanglish (Romanized Kannada grammar + words like maga, guru, yen, idhu, odu, thale, waste, sir, appa). Example vibe: "Idhu coding-aa maga, olle thale kettogide!". NEVER write pure English. NO Tamil/Telugu/Hindi/Malayalam.',
    praise:
      'Write in real everyday Kannada Kanglish (Romanized Kannada like sakkath maga, benki guru, mast, chindi, super kanappa). Example vibe: "Sakkath maga, benki code!". NEVER write pure English. NO Tamil/Telugu/Hindi/Malayalam.',
  },
  'Malayalam (Manglish)': {
    roast:
      'Write in real everyday Malayalam Manglish (Romanized Malayalam grammar + words like mone, mole, enthuva, ithu, padikku, nanam, chatha, sir, achan). Example vibe: "Enthuva mone ithu, ithinano padichathu?". NEVER write pure English. NO Tamil/Telugu/Hindi/Kannada.',
    praise:
      'Write in real everyday Malayalam Manglish (Romanized Malayalam like pwoli mone, adipoli, kidilan, mass, muthe, kalakki). Example vibe: "Pwoli mone, kidilan code!". NEVER write pure English. NO Tamil/Telugu/Hindi/Kannada.',
  },
  English: {
    roast:
      'Write in crisp, dramatic English ONLY (strict teacher / disappointed parent tone, no Indian regional slang). Example vibe: "I paid tuition for THIS disaster?"',
    praise:
      'Write in crisp, proud English ONLY (proud teacher / hyped parent tone, no Indian regional slang). Example vibe: "Finally, pure genius at work!"',
  },
};

const ROAST_ANGLES = [
  'Strict angry school/college teacher questioning if they ever studied',
  'Disappointed Indian parent comparing them to the topper kid next door',
  'Dramatic mom/dad sighing about wasted tuition and college fees',
  'Savage lab examiner ready to tear up their record book',
  'Grumpy tuition sir losing patience over a silly mistake',
  'Furious parent staring at their report card in disbelief',
];

const PRAISE_ANGLES = [
  'Proud strict teacher finally smiling and giving full marks',
  'Shocked happy parent bragging about their genius kid',
  'Hyped tuition sir calling them the class topper',
  'Delighted mentor giving a big thumbs up',
  'Excited parent celebrating a clean 100/100 score',
  'Impressed examiner nodding in genuine respect',
];

function pickRandomAngle(list: string[]): string {
  return list[Math.floor(Math.random() * list.length)];
}

function buildSystemPrompt(
  roastLang: RoastLanguage,
  isErrorCase: boolean,
  recentRoasts: string[] = []
): string {
  const langGuide = LANGUAGE_SLANG_HINTS[roastLang];
  const angle = pickRandomAngle(isErrorCase ? ROAST_ANGLES : PRAISE_ANGLES);
  const avoidBlock =
    recentRoasts.length > 0
      ? `\nDO NOT repeat, reuse, or closely paraphrase any of these recent lines:\n${recentRoasts
          .slice(-8)
          .map((line) => `- ${line.slice(0, 80)}`)
          .join('\n')}`
      : '';

  if (isErrorCase) {
    return `You are code-lol acting as a strict, dramatic teacher or Indian parent roasting a student's mistake.
Selected Language: ${roastLang} (MANDATORY — write ROAST strictly in ${roastLang} Romanized native phrasing, no native script, no quotes).
${langGuide.roast}
Persona angle: ${angle}.
Rules for ROAST:
- Make it HARSH, savage, and genuinely funny like an angry teacher or disappointed parent scolding the student (never use slurs or profanity).
- DO NOT sound like a compiler or program error message. Roast the student's carelessness, NOT dry technical syntax.
- STRICT LIMIT: Maximum ${MAX_ROAST_WORDS} words.
Rules for HINT:
- Give a clear, helpful 1-line technical clue from the Code and Error to help them fix it (clue only, never full copy-paste code), max ${MAX_HINT_WORDS} words.
Format strictly as 2 lines:
ROAST: <harsh funny teacher/parent roast in ${roastLang}, max ${MAX_ROAST_WORDS} words>
HINT: <short 1-line fix clue, max ${MAX_HINT_WORDS} words>${avoidBlock}`;
  }

  return `You are code-lol acting as a proud teacher or hyped parent celebrating a student's clean code.
Selected Language: ${roastLang} (MANDATORY — write strictly in ${roastLang} Romanized native phrasing, no native script, no quotes, no labels, no extra lines).
${langGuide.praise}
Persona angle: ${angle}.
Task: React to their working code and output with a completely fresh, energetic, proud compliment in ${roastLang}.
STRICT LIMIT: Maximum ${MAX_APPRECIATION_WORDS} words total. Never exceed ${MAX_APPRECIATION_WORDS} words.${avoidBlock}
Never use slurs. Output ONLY the single fresh line.`;
}

function hintSafe(value: string): string {
  return value.trim();
}

async function callNvidiaApi(
  url: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
  maxWords: number,
  expectHint = false
): Promise<{ text: string | null; hint: string; status: number }> {
  const payload: Record<string, unknown> = {
    model,
    max_tokens: expectHint ? 85 : 32,
    temperature: 0.95,
    top_p: 0.95,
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
    return { text: null, hint: '', status: res.status };
  }

  const data = (await res.json()) as ChatCompletionResponse;
  const rawContent = data.choices?.[0]?.message?.content?.trim() || '';
  const parsed = parseRoastAndHint(rawContent, maxWords, expectHint);
  return { text: parsed.text || null, hint: parsed.hint, status: res.status };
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
      recentRoasts: rawRecentRoasts,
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
      recentRoasts?: string[];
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

    const recentRoasts = Array.isArray(rawRecentRoasts)
      ? rawRecentRoasts.filter((item): item is string => typeof item === 'string' && item.trim().length > 0).slice(-8)
      : [];

    const expectHint = isErrorCase;

    const maxWords = isErrorCase ? MAX_ROAST_WORDS : MAX_APPRECIATION_WORDS;
    const systemPrompt = buildSystemPrompt(resolvedRoastLang, isErrorCase, recentRoasts);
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
        let result = await callNvidiaApi(targetUrl, apiKey, model, systemPrompt, userPrompt, maxWords, expectHint);

        // Single-key mode: retry once after 1s on HTTP 429
        if (!isMultiKey && result.status === 429) {
          await new Promise((resolve) => setTimeout(resolve, 1000));
          result = await callNvidiaApi(targetUrl, apiKey, model, systemPrompt, userPrompt, maxWords, expectHint);
        }

        if (result.text) {
          keyPool.recordSuccess(apiKey);
          return NextResponse.json({
            roast: result.text,
            message: result.text,
            hint: result.hint,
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
