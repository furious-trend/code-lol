// agent-notes: { ctx: "Custom hook for dispatching code roasts via AI-first path with /api/roast server fallback", deps: ["@/lib/moodToGif", "@/lib/codelolAi", "@/lib/localGifs"], state: active, last: "sato@2026-11-26" }
import { useState, useCallback, useRef } from 'react';
import { RoastMood } from '@/lib/moodToGif';
import { getAiStatusSnapshot, getCodeFeedback, normalizeAiLang, normalizeAiProg } from '@/lib/codelolAi';
import type { HumorPreference } from '@/lib/python/types';

export interface RoastResult {
  roast: string;
  fix: string;
  hint?: string;
  mood: RoastMood;
  gifUrl: string;
  source?: 'browser-ai' | 'server-fallback';
  verdict?: 'roast' | 'praise';
}

const RECENT_ROASTS_STORAGE_KEY = 'codelol_recent_roasts_v1';
const MAX_RECENT_ROASTS = 10;

function readRecentRoasts(): string[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(RECENT_ROASTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string' && item.trim().length > 0).slice(-MAX_RECENT_ROASTS);
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

function saveRecentRoast(text: string): void {
  const trimmed = text.trim();
  if (!trimmed || typeof window === 'undefined' || !window.localStorage) return;
  try {
    const existing = readRecentRoasts().filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
    existing.push(trimmed);
    window.localStorage.setItem(
      RECENT_ROASTS_STORAGE_KEY,
      JSON.stringify(existing.slice(-MAX_RECENT_ROASTS))
    );
  } catch {
    // Ignore storage write errors
  }
}

export function useRoast() {
  const [isRoasting, setIsRoasting] = useState(false);
  const [roastStatus, setRoastStatus] = useState<string>('');
  const [roastData, setRoastData] = useState<RoastResult | null>(null);
  const [roastError, setRoastError] = useState<string>('');
  const [runTrigger, setRunTrigger] = useState(0);

  // Monotonic run-id for stale-result guard
  const runIdRef = useRef(0);

  const notifyRunStart = useCallback(() => {
    setRunTrigger((c) => c + 1);
  }, []);

  const clearRoast = useCallback(() => {
    setRoastData(null);
    setRoastError('');
  }, []);

  const handleRoast = useCallback(async (
    code: string,
    output?: string,
    isSuccess?: boolean,
    soundUrl?: string,
    humorPref: HumorPreference = 'general',
    language?: string,
    roastLang?: string
  ) => {
    if (!code.trim()) {
      setRoastError('Please provide some code to roast!');
      return;
    }

    const myRunId = ++runIdRef.current;

    setRoastError('');
    setRoastData(null);
    setRoastStatus('Critic is reviewing your scene...');

    let isDone = false;
    const timeoutId = setTimeout(() => {
      if (!isDone) {
        setIsRoasting(true);
      }
    }, 500);

    try {
      const aiSnap = getAiStatusSnapshot();
      const useAi = aiSnap.status === 'ready';

      if (useAi) {
        try {
          const feedback = await getCodeFeedback({
            lang: normalizeAiLang(humorPref === 'tamil' ? 'ta-Latn' : 'en'),
            prog: normalizeAiProg(language ?? 'javascript'),
            expected: 'N/A',
            actual: output ?? '',
            error: output ?? '',
            code,
          });

          if (runIdRef.current !== myRunId) return; // stale

          let gifUrl = '';
          try {
            const { getResultGif } = await import('@/lib/localGifs');
            gifUrl = getResultGif(!!isSuccess, humorPref);
          } catch { /* ignore */ }

          setRoastData({
            roast: feedback.joke,
            fix: '',
            mood: feedback.type === 'roast' ? 'facepalm' : 'happy',
            gifUrl,
            source: 'browser-ai',
            verdict: feedback.condition_satisfied ? 'praise' : 'roast',
          });
          return;
        } catch {
          // AI failed — fall through to server
        }
      }

      const resolvedRoastLang =
        roastLang ||
        (typeof window !== 'undefined' ? window.localStorage.getItem('codelol_roast_lang') : null) ||
        humorPref ||
        'Tamil (Tanglish)';

      // Pre-select the reaction meme video URL for the exact selected roast language
      // (actual video preloading and direct streaming is handled by MemeVideoPool)
      let preselectedGifUrl = '';
      try {
        const { getResultGif } = await import('@/lib/localGifs');
        const { normalizeMemeVideoUrl } = await import('@/lib/memeVideoPool');
        preselectedGifUrl = normalizeMemeVideoUrl(getResultGif(!!isSuccess, resolvedRoastLang));
      } catch { /* ignore */ }

      // Server critic path (NVIDIA AI multi-key pool)
      const recentRoasts = readRecentRoasts();
      const roastRes = await fetch('/api/roast', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          output,
          stdout: output || '',
          error: isSuccess ? 'None' : (output || 'Error'),
          isSuccess,
          passed: Boolean(isSuccess),
          humorPref,
          language,
          roastLang: resolvedRoastLang,
          recentRoasts,
        }),
      });

      const roastResponseData = await roastRes.json();

      if (!roastRes.ok) {
        throw new Error(roastResponseData.error || 'Failed to connect to the roasting service.');
      }

      if (runIdRef.current !== myRunId) return; // stale

      const roastText = roastResponseData.roast || roastResponseData.message || '';
      if (roastText) {
        saveRecentRoast(roastText);
      }
      const hintText = typeof roastResponseData.hint === 'string' ? roastResponseData.hint.trim() : '';
      const mood: RoastMood = roastResponseData.mood || 'facepalm';
      const gifUrl = preselectedGifUrl;

      const finalResult: RoastResult = {
        roast: roastText,
        fix: roastResponseData.fix || '',
        hint: hintText || undefined,
        mood: mood,
        gifUrl: gifUrl,
        source: 'server-fallback',
        verdict: isSuccess ? 'praise' : 'roast',
      };

      setRoastData(finalResult);

    } catch (err) {
      if (runIdRef.current !== myRunId) return;
      setRoastError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      isDone = true;
      clearTimeout(timeoutId);
      setIsRoasting(false);
      setRoastStatus('');
    }
  }, []);

  return {
    isRoasting,
    roastStatus,
    roastData,
    roastError,
    runTrigger,
    notifyRunStart,
    handleRoast,
    clearRoast
  };
}
