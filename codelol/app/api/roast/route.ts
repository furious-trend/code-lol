// agent-notes: { ctx: "Multi-key round-robin + cooldown failover OpenAI-compatible/OmniRoute roast API for 6 regional languages", deps: ["@/lib/roastLanguages", "@/lib/rateLimit", "@/lib/supabase/server"], state: "active", last: "antigravity@2026-12-22" }

import { NextResponse } from 'next/server';
import {
  normalizeRoastLanguage,
  type RoastLanguage,
} from '@/lib/roastLanguages';
import { checkRateLimit, checkGuestRateLimit } from '@/lib/rateLimit';
import { createClient } from '@/lib/supabase/server';

const REQUEST_TIMEOUT_MS = 10_000;
const COOLDOWN_RATE_LIMIT_MS = 60_000;
const COOLDOWN_AUTH_ERROR_MS = 5 * 60_000;
const COOLDOWN_SERVER_ERROR_MS = 30_000;

// Module-level round-robin cursor and per-key cooldown state (persists per warm serverless instance)
let roundRobinCursor = 0;
const keyCooldowns = new Map<string, number>();

export function __resetKeyPoolForTests() {
  roundRobinCursor = 0;
  keyCooldowns.clear();
}

function getConfiguredApiKeys(): string[] {
  const multi = process.env.OMNIROUTE_API_KEYS?.trim();
  if (multi) {
    const parsed = Array.from(
      new Set(
        multi
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean)
      )
    );
    if (parsed.length > 0) return parsed;
  }
  const single = process.env.OMNIROUTE_API_KEY?.trim() || '';
  return [single];
}

function buildOrderedKeys(keys: string[], now: number): string[] {
  if (keys.length <= 1) return keys;

  const start = roundRobinCursor % keys.length;
  roundRobinCursor = (roundRobinCursor + 1) % keys.length;

  const rotated: string[] = [];
  for (let i = 0; i < keys.length; i++) {
    rotated.push(keys[(start + i) % keys.length]);
  }

  const healthy = rotated.filter((k) => (keyCooldowns.get(k) ?? 0) <= now);
  const cooling = rotated
    .filter((k) => (keyCooldowns.get(k) ?? 0) > now)
    .sort((a, b) => (keyCooldowns.get(a) ?? 0) - (keyCooldowns.get(b) ?? 0));

  return [...healthy, ...cooling];
}

function markKeyCooldown(key: string, status: number, now: number) {
  if (!key) return;
  if (status === 429) {
    keyCooldowns.set(key, now + COOLDOWN_RATE_LIMIT_MS);
  } else if (status === 401 || status === 403) {
    keyCooldowns.set(key, now + COOLDOWN_AUTH_ERROR_MS);
  } else if (status >= 500 || status === 0) {
    keyCooldowns.set(key, now + COOLDOWN_SERVER_ERROR_MS);
  }
}

interface ChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
}

function buildSystemPrompt(roastLang: RoastLanguage): string {
  return `You are code-lol, a savage, funny Indian cinema-style coding critic.
Reply in ${roastLang} using natural Romanized everyday slang (NO native script, NO textbook translations, NO emojis overload).
Max 2 short lines (under 25 words total).

If code FAILED:
Line 1: One punchy, funny regional roast dialogue (e.g., Tamil: "Onna padika vachathuku naalu maadu vangirukalam!" or "Padi da parama!"; Hindi: "Beta tumse na ho payega!"; Telugu: "Idhi code ah leka comedy ah?"; Kannada: "Yen guru idu, compiler kooda altha ide!"; Malayalam: "Mone ithokke enthu code aanu?").
Line 2: Briefly roast the exact compiler error in 1 short phrase.

If code PASSED:
One mass, hype appreciation dialogue (e.g., Tamil: "Periya aalu pah nee! Mass panita po." or "Neeya pah idhu!"; Hindi: "Kya baat hai boss, aag laga di!"; Telugu: "Mass ra mama, next level code!"; Kannada: "Guru, benki code hakidya!"; Malayalam: "Pwoli macha, mass aakki!").

Keep it witty and PG-13. Roast the code, never use slurs.`;
}

async function callOmniRoute(
  url: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
): Promise<{ text: string | null; status: number }> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const payload: Record<string, unknown> = {
    model,
    max_tokens: url.includes('integrate.api.nvidia.com') ? 80 : 65,
    temperature: 0.9,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
  };

  if (url.includes('integrate.api.nvidia.com')) {
    payload.chat_template_kwargs = { enable_thinking: false };
  }

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!res.ok) {
    return { text: null, status: res.status };
  }

  const data = (await res.json()) as ChatCompletionResponse;
  const content = data.choices?.[0]?.message?.content?.trim() || '';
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
      const rateLimit = await checkRateLimit(supabase, '/api/roast', 10, 60);
      if (!rateLimit.success) {
        return NextResponse.json({ error: rateLimit.error }, { status: 429 });
      }
    } else {
      const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
      const guestIp = forwardedFor || request.headers.get('x-real-ip') || 'anonymous-guest';
      const guestLimit = checkGuestRateLimit(`roast:${guestIp}`, 20, 60_000);
      if (!guestLimit.allowed) {
        return NextResponse.json({ error: guestLimit.error }, { status: 429 });
      }
    }

    if (!code) {
      return NextResponse.json({ error: 'Code is required' }, { status: 400 });
    }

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

    const omniBaseUrl = process.env.OMNIROUTE_BASE_URL?.trim();
    const omniKeys = getConfiguredApiKeys();
    const omniModel = process.env.OMNIROUTE_MODEL?.trim() || 'auto';

    if (!omniBaseUrl) {
      return NextResponse.json(
        { error: 'OMNIROUTE_BASE_URL is not configured on the server.', fallback: true },
        { status: 503 }
      );
    }

    const systemPrompt = buildSystemPrompt(resolvedRoastLang);

    // Ultra token-efficient user prompt
    const userPrompt = isErrorCase
      ? `FAILED (${language || 'code'})\nError: ${resolvedError.slice(0, 300)}\nCode:\n${code.slice(0, 400)}`
      : `PASSED (${language || 'code'})\nCode:\n${code.slice(0, 300)}`;

    const targetUrl = `${omniBaseUrl.replace(/\/+$/, '')}/chat/completions`;
    const now = Date.now();
    const orderedKeys = buildOrderedKeys(omniKeys, now);
    const isMultiKey = orderedKeys.length > 1;

    let lastStatus = 502;
    let lastHadNetworkError = false;

    for (let i = 0; i < orderedKeys.length; i++) {
      const apiKey = orderedKeys[i];
      try {
        let result = await callOmniRoute(targetUrl, apiKey, omniModel, systemPrompt, userPrompt);

        // Single-key mode: preserve 1-second retry on HTTP 429
        if (!isMultiKey && result.status === 429) {
          await new Promise((resolve) => setTimeout(resolve, 1000));
          result = await callOmniRoute(targetUrl, apiKey, omniModel, systemPrompt, userPrompt);
        }

        if (result.text) {
          return NextResponse.json({
            roast: result.text,
            message: result.text,
            fix: '',
            mood: isErrorCase ? 'facepalm' : 'happy',
            fallback: false,
            source: 'omniroute',
            roastLang: resolvedRoastLang,
          });
        }

        lastStatus = result.status;
        lastHadNetworkError = false;
        markKeyCooldown(apiKey, result.status, Date.now());
      } catch (providerErr) {
        console.error(`AI provider request failed (key slot ${i + 1}/${orderedKeys.length}):`, providerErr);
        lastStatus = 502;
        lastHadNetworkError = true;
        markKeyCooldown(apiKey, 0, Date.now());
      }
    }

    if (lastHadNetworkError) {
      return NextResponse.json(
        { error: 'Failed to reach OmniRoute. Please try again.', fallback: true },
        { status: 502 }
      );
    }

    const status = lastStatus === 429 ? 429 : lastStatus === 402 ? 402 : 502;
    const errMsg =
      lastStatus === 402
        ? 'OmniRoute provider quota/billing required (HTTP 402).'
        : lastStatus === 429
          ? 'OmniRoute rate limit reached (HTTP 429). Please wait a second and try again.'
          : `OmniRoute returned HTTP ${lastStatus}.`;
    return NextResponse.json({ error: errMsg, fallback: true }, { status });
  } catch (err) {
    console.error('Error roasting code:', err);
    return NextResponse.json(
      { error: 'Failed to process roast request.', fallback: true },
      { status: 500 }
    );
  }
}
