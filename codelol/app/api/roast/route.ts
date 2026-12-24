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

const MAX_ROAST_WORDS = 14;
const MAX_APPRECIATION_WORDS = 10;
const MAX_HINT_WORDS = 18;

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

const REFERENCE_DIALOGUES: Record<RoastLanguage, { failed: string[]; passed: string[] }> = {
  'Tamil (Tanglish)': {
    failed: [
      'Onna padika vachathuku naalu maadu vangirukalam!',
      'Padi da parama, keyboard-ah vidru!',
      'Idha code nu solluviya? Compiler-ey alugudhu!',
      'Enna da kodumai idhu, empty file kooda idha vida better!',
      'Ayyo kadavule, un brain-um compiler-um sandai podudhu!',
    ],
    passed: [
      'Periya aalu pah nee! Mass panita po.',
      'Neeya pah idhu? Verithanam!',
      'Vera level thalaiva, compiler-ey salute pannudhu!',
    ],
  },
  'Telugu (Tenglish)': {
    failed: [
      'Idhi code ah leka comedy show ah ra babu?',
      'Chaduvukokunda keyboard enduku ra pattukuntav?',
      'Ee code chusi compiler kuda edusthundi!',
      'Neeku coding radhu ra, quiet ga nidrapo!',
    ],
    passed: [
      'Mass ra mama! Next level kottavu.',
      'Thaggedhe le, keka code idi!',
    ],
  },
  'Hindi (Hinglish)': {
    failed: [
      'Bhai padhai chhod de, yeh tere bas ka nahi hai!',
      'Yeh code likha hai ya compiler ka murder kiya hai?',
      'Itna ganda logic dekha toh laptop ne bhi haar maan li!',
      'Beta tumse na ho payega, book khol lo!',
    ],
    passed: [
      'Kya baat hai boss, aag laga di!',
      'Bawaal code likha hai bhai, full respect!',
    ],
  },
  'Kannada (Kanglish)': {
    failed: [
      'Yen guru idu, compiler kooda altha ide!',
      'Code bariyo badlu niddhe maadidre chennagirtittu!',
      'Ninna code nodi system-ey hang aagtha ide!',
      'Odhko guru, idella ninna kaili aagalla!',
    ],
    passed: [
      'Guru, benki code hakidya!',
      'Sakkath aagide maga, mass!',
    ],
  },
  'Malayalam (Manglish)': {
    failed: [
      'Ninakku coding pattoolla mone, vere valla panikkum po!',
      'Ninte code kandittu compiler-inu thala karangunnu!',
      'Ithenthuva da ithu, empty file ithinekkal bhedam!',
      'Padi da mone, keyboard thottal pora!',
    ],
    passed: [
      'Pwoli mone, mass aakki!',
      'Kalakki aliya, adipoli code!',
    ],
  },
  English: {
    failed: [
      "I've seen smarter logic inside a broken toaster.",
      'Did you write this code or drop your cat on the keyboard?',
      'Even the compiler is begging for mercy right now.',
      'Delete the file and try reading the textbook once.',
    ],
    passed: [
      'Absolute cinema. Not a single bug in sight.',
      'Clean, sharp, and deadly. Respect.',
    ],
  },
};

const TECHNICAL_ROAST_LEAK_RE =
  /\b(missing|quote|quotes|string|colon|semicolon|bracket|brackets|parenthes\w*|indent\w*|syntax\w*|traceback|unterminated|unexpected|undefined|variable|exception|typeerror|nameerror|valueerror|keyerror|zerodivision\w*|division by zero)\b/i;

function pickFreshReferenceDialogue(
  roastLang: RoastLanguage,
  isErrorCase: boolean,
  recentRoasts: string[]
): string {
  const pool = REFERENCE_DIALOGUES[roastLang][isErrorCase ? 'failed' : 'passed'];
  const recentSet = new Set(recentRoasts.map((r) => r.trim().toLowerCase()));
  const fresh = pool.filter((line) => !recentSet.has(line.trim().toLowerCase()));
  const source = fresh.length > 0 ? fresh : pool;
  return source[Math.floor(Math.random() * source.length)];
}

function buildSystemPrompt(
  roastLang: RoastLanguage,
  isErrorCase: boolean,
  recentRoasts: string[] = []
): string {
  const status = isErrorCase ? 'FAILED' : 'PASSED';
  const refs = REFERENCE_DIALOGUES[roastLang][isErrorCase ? 'failed' : 'passed'];
  const refBlock = refs.map((line) => `- "${line}"`).join('\n');
  const avoidBlock =
    recentRoasts.length > 0
      ? `\nDO NOT repeat, reuse, or closely paraphrase any of these recent lines:\n${recentRoasts
          .slice(-8)
          .map((line) => `- ${line.slice(0, 100)}`)
          .join('\n')}`
      : '';

  if (isErrorCase) {
    return `You are code-lol.
RULES FOR "roast" (Language: ${roastLang}, Status: ${status}):
- Speak strictly in natural, fluent, everyday TALKABLE Romanized slang (the exact way college friends, strict teachers, or Indian parents roast out loud).
- NEVER translate English insults word-for-word. NEVER use formal, textbook, or literary words. Broken/stiff grammar is strictly forbidden.
- NO technical error explanations inside "roast", NO hashtags, NO emojis, NO explaining the joke.
- CRITICAL: Do NOT mention or roast the specific error message, output text, line number, quote, colon, bracket, semicolon, string, or variable name inside "roast". Roast ONLY their coding skills/logic like the reference dialogues below.
- If you are unsure how to phrase a new joke fluently in ${roastLang}, use or lightly remix one of the reference dialogues below so it always sounds 100% natural.
- Keep it harsh, savage, and funny about their coding skills/logic—no slurs, no hate speech, no self-harm jokes.
- Length: 1 short, hard-hitting sentence (5 to ${MAX_ROAST_WORDS} words).
- NO other regional languages. Strictly ${roastLang}.

Reference dialogues for ${roastLang} (FAILED):
${refBlock}

RULES FOR "hint" (Language: English ONLY):
- Always write HINT strictly in clear, simple ENGLISH (even when ROAST is in ${roastLang}).
- Give a helpful 1-line clue from the Code and Error to fix the bug (clue only, never full copy-paste code).
- Maximum ${MAX_HINT_WORDS} words.

Format strictly as 2 lines:
ROAST: <fluent harsh talkable roast in ${roastLang}, 5 to ${MAX_ROAST_WORDS} words>
HINT: <clear 1-line fix clue in English, max ${MAX_HINT_WORDS} words>${avoidBlock}`;
  }

  return `You are code-lol.
RULES FOR "roast" (Language: ${roastLang}, Status: ${status}):
- Speak strictly in natural, fluent, everyday TALKABLE Romanized slang (hype, mass appreciation).
- NEVER translate English phrases word-for-word. NEVER use formal, textbook, or literary words.
- NO hashtags, NO emojis, NO quotes, NO labels, NO extra lines.
- If you are unsure how to phrase a fresh compliment fluently in ${roastLang}, use or lightly remix one of the reference dialogues below so it always sounds 100% natural.
- Length: 1 short, punchy line (max ${MAX_APPRECIATION_WORDS} words).
- NO other regional languages. Strictly ${roastLang}.

Reference dialogues for ${roastLang} (PASSED):
${refBlock}${avoidBlock}
Output ONLY the single fresh line.`;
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
    max_tokens: expectHint ? 96 : 48,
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
          const finalRoast =
            isErrorCase && TECHNICAL_ROAST_LEAK_RE.test(result.text)
              ? pickFreshReferenceDialogue(resolvedRoastLang, true, recentRoasts)
              : result.text;
          return NextResponse.json({
            roast: finalRoast,
            message: finalRoast,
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
