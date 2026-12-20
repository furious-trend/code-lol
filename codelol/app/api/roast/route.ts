// agent-notes: { ctx: "API route providing Mistral AI (mistral-small-latest) code roasts and praises with 429 retry, contextual fallback, and rate limiting", deps: ["@/lib/fallbackRoasts", "@/lib/rateLimit", "@/lib/supabase/server"], state: "active", last: "antigravity@2026-12-20" }

import { NextResponse } from 'next/server';
import { getRandomFallback, SupportedLanguage } from '@/lib/fallbackRoasts';
import { normalizeHumorPreference } from '@/lib/humorLanguages';
import { checkRateLimit, checkGuestRateLimit } from '@/lib/rateLimit';
import { createClient } from '@/lib/supabase/server';

const MISTRAL_CHAT_URL = 'https://api.mistral.ai/v1/chat/completions';
const MISTRAL_MODEL = 'mistral-small-latest';
const MAX_CODE_CHARS = 1500;
const MISTRAL_TIMEOUT_MS = 10_000;

interface MistralChatResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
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
      max_tokens: 120,
      temperature: 0.85,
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
    } = body as {
      code?: string;
      output?: string;
      stdout?: string;
      error?: string;
      isSuccess?: boolean;
      passed?: boolean;
      humorPref?: string;
      language?: string;
    };

    console.log('RECEIVED HUMOR PREF:', humorPref, 'LANGUAGE:', language);

    const supabase = await createClient();
    const hasAuth = typeof (supabase as unknown as { auth?: { getUser?: unknown } })?.auth?.getUser === 'function';
    let user: { id: string } | null = null;
    if (hasAuth) {
      const { data } = await supabase.auth.getUser();
      user = data?.user ?? null;
    }

    if (!hasAuth || user) {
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

    const buildFallbackResponse = () => {
      const fb = getRandomFallback(
        resolvedPassed,
        normalizeHumorPreference(humorPref),
        undefined,
        language as SupportedLanguage,
        resolvedError !== 'None' ? resolvedError : resolvedStdout
      );
      return NextResponse.json({
        ...fb,
        fallback: true,
        message: fb.roast,
      });
    };

    const mistralKey = process.env.MISTRAL_API_KEY?.trim();
    if (!mistralKey) {
      return buildFallbackResponse();
    }

    const isErrorCase = !resolvedPassed || (resolvedError && resolvedError !== 'None');
    const systemPrompt = isErrorCase
      ? 'You are a sarcastic, funny senior developer reviewing code. Roast the code bugs, logic, or syntax in 2 punchy sentences. Keep it witty and PG-13, and always roast the code—never the person.'
      : 'You are an impressed cinema critic watching a clean premiere. Give a dramatic, joyful 2-sentence standing-ovation praise for the clean, working code.';

    const userPrompt = [
      `Language: ${language || 'unknown'}`,
      `Code:\n${code.slice(0, MAX_CODE_CHARS)}`,
      `Stdout: ${resolvedStdout || '(none)'}`,
      `Compiler Error: ${resolvedError || 'None'}`,
    ].join('\n\n');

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
        });
      }
    } catch (mistralErr) {
      console.warn('Mistral AI request failed, using contextual fallback:', mistralErr);
    }

    return buildFallbackResponse();
  } catch (err) {
    console.error('Error roasting code:', err);
    const fallbackMsg = 'Something went completely wrong, but honestly your code probably did too.';
    return NextResponse.json({
      roast: fallbackMsg,
      message: fallbackMsg,
      fix: '',
      mood: 'dead',
      gifKeyword: 'explosion',
      fallback: true,
    });
  }
}
