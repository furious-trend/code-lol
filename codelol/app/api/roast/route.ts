// agent-notes: { ctx: "Token-efficient Mistral AI (mistral-small-latest) regional roast agent for 6 languages with 429 retry and no local fallback jokes", deps: ["@/lib/roastLanguages", "@/lib/rateLimit", "@/lib/supabase/server"], state: "active", last: "antigravity@2026-12-20" }

import { NextResponse } from 'next/server';
import {
  normalizeRoastLanguage,
  type RoastLanguage,
} from '@/lib/roastLanguages';
import { checkRateLimit, checkGuestRateLimit } from '@/lib/rateLimit';
import { createClient } from '@/lib/supabase/server';

const MISTRAL_CHAT_URL = 'https://api.mistral.ai/v1/chat/completions';
const MISTRAL_MODEL = 'mistral-small-latest';
const MISTRAL_TIMEOUT_MS = 10_000;

interface MistralChatResponse {
  choices?: Array<{
    message?: {
      content?: string;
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

async function callMistral(
  apiKey: string,
  systemPrompt: string,
  userPrompt: string
): Promise<{ text: string | null; status: number }> {
  const res = await fetch(MISTRAL_CHAT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MISTRAL_MODEL,
      max_tokens: 65,
      temperature: 0.9,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
    signal: AbortSignal.timeout(MISTRAL_TIMEOUT_MS),
  });

  if (!res.ok) {
    return { text: null, status: res.status };
  }

  const data = (await res.json()) as MistralChatResponse;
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

    const mistralKey = process.env.MISTRAL_API_KEY?.trim();
    if (!mistralKey) {
      return NextResponse.json(
        { error: 'MISTRAL_API_KEY is not configured on the server.', fallback: true },
        { status: 503 }
      );
    }

    const systemPrompt = buildSystemPrompt(resolvedRoastLang);

    // Ultra token-efficient user prompt
    const userPrompt = isErrorCase
      ? `FAILED (${language || 'code'})\nError: ${resolvedError.slice(0, 300)}\nCode:\n${code.slice(0, 400)}`
      : `PASSED (${language || 'code'})\nCode:\n${code.slice(0, 300)}`;

    try {
      let result = await callMistral(mistralKey, systemPrompt, userPrompt);

      // Rate-limit protection: wait 1 second and retry once on HTTP 429
      if (result.status === 429) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        result = await callMistral(mistralKey, systemPrompt, userPrompt);
      }

      if (result.text) {
        return NextResponse.json({
          roast: result.text,
          message: result.text,
          fix: '',
          mood: isErrorCase ? 'facepalm' : 'happy',
          fallback: false,
          source: 'mistral',
          roastLang: resolvedRoastLang,
        });
      }

      const status = result.status === 429 ? 429 : result.status === 402 ? 402 : 502;
      const errMsg =
        result.status === 402
          ? 'Mistral AI quota/billing required (HTTP 402). Check your Mistral account.'
          : result.status === 429
            ? 'Mistral AI rate limit reached (HTTP 429). Please wait a second and try again.'
            : `Mistral AI returned HTTP ${result.status}.`;
      return NextResponse.json({ error: errMsg, fallback: true }, { status });
    } catch (mistralErr) {
      console.error('Mistral AI request failed:', mistralErr);
      return NextResponse.json(
        { error: 'Failed to reach Mistral AI. Please try again.', fallback: true },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error('Error roasting code:', err);
    return NextResponse.json(
      { error: 'Failed to process roast request.', fallback: true },
      { status: 500 }
    );
  }
}
