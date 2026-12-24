// agent-notes: { ctx: "Helper to select Hugging Face MP4 reaction memes using a per-language/mood Fisher-Yates shuffle bag so memes never repeat back-to-back", deps: ["./memeManifest.json", "./humorLanguages"], state: active, last: "antigravity@2026-12-24" }
import memeManifest from './memeManifest.json';
import { normalizeHumorPreference } from './humorLanguages';
import type { HumorPreference } from './python/types';

type MemeMood = 'right' | 'wrong';
type DatasetLang = keyof typeof memeManifest;

const PREF_TO_DATASET_LANG: Record<HumorPreference, DatasetLang> = {
  general: 'english',
  tamil: 'tamil',
  kannada: 'kannada',
  malayalam: 'malayalam',
  telugu: 'telugu',
  hindi: 'hindi',
};

const SHUFFLE_BAG_STORAGE_KEY = 'codelol_meme_shuffle_bags_v1';

interface ShuffleBagState {
  remaining: string[];
  lastUrl: string;
  recentUrls?: string[];
}

const memoryBags = new Map<string, ShuffleBagState>();

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function readPersistedBag(key: string): ShuffleBagState | null {
  if (memoryBags.has(key)) {
    return memoryBags.get(key) || null;
  }
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(SHUFFLE_BAG_STORAGE_KEY);
    if (!raw) return null;
    const all = JSON.parse(raw) as Record<string, ShuffleBagState>;
    const entry = all?.[key];
    if (entry && Array.isArray(entry.remaining)) {
      memoryBags.set(key, entry);
      return entry;
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function persistBag(key: string, state: ShuffleBagState): void {
  memoryBags.set(key, state);
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    const raw = window.localStorage.getItem(SHUFFLE_BAG_STORAGE_KEY);
    const all = raw ? (JSON.parse(raw) as Record<string, ShuffleBagState>) : {};
    all[key] = state;
    window.localStorage.setItem(SHUFFLE_BAG_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage write errors
  }
}

/**
 * Picks the next unseen URL from a per-key Fisher-Yates shuffle bag.
 * Guarantees every unique URL in `pool` is shown once before any URL repeats,
 * and avoids back-to-back repeats across reshuffles and page navigations.
 */
export function pickFromShuffleBag(
  bagKey: string,
  pool: string[],
  excludeUrls?: ReadonlySet<string>
): string {
  const uniquePool = Array.from(new Set(pool));
  if (uniquePool.length === 0) return '';
  if (uniquePool.length === 1) return uniquePool[0];

  const validSet = new Set(uniquePool);
  const existing = readPersistedBag(bagKey);
  let remaining = (existing?.remaining || []).filter((u) => validSet.has(u));
  const lastUrl = existing?.lastUrl || '';
  const prevRecent = (existing?.recentUrls || []).filter((u) => validSet.has(u));
  const maxRecent = Math.min(uniquePool.length - 1, 5);
  const recentToAvoid = new Set<string>([
    ...prevRecent.slice(-maxRecent),
    ...(lastUrl ? [lastUrl] : []),
  ]);

  if (remaining.length === 0) {
    const freshBatch = shuffleArray(uniquePool);
    const nonRecent = freshBatch.filter((u) => !recentToAvoid.has(u));
    const recent = freshBatch.filter((u) => recentToAvoid.has(u));
    remaining = [...nonRecent, ...recent];
    // Prevent repeating the very last shown meme right after reshuffling
    if (lastUrl && remaining[0] === lastUrl) {
      const swapIdx = 1 + Math.floor(Math.random() * (remaining.length - 1));
      [remaining[0], remaining[swapIdx]] = [remaining[swapIdx], remaining[0]];
    }
  }

  let pickIdx = 0;
  if (excludeUrls && excludeUrls.size > 0) {
    const foundIdx = remaining.findIndex((u) => !excludeUrls.has(u));
    if (foundIdx !== -1) {
      pickIdx = foundIdx;
    } else {
      // All remaining items are excluded — refill from non-excluded items in full pool
      const freshCandidates = uniquePool.filter((u) => !excludeUrls.has(u));
      if (freshCandidates.length > 0) {
        const picked = shuffleArray(freshCandidates)[0];
        const nextRecent = [...prevRecent.filter((u) => u !== picked), picked].slice(-maxRecent);
        persistBag(bagKey, { remaining, lastUrl: picked, recentUrls: nextRecent });
        return picked;
      }
    }
  }

  const [picked] = remaining.splice(pickIdx, 1);
  const nextRecent = [...prevRecent.filter((u) => u !== picked), picked].slice(-maxRecent);
  persistBag(bagKey, { remaining, lastUrl: picked, recentUrls: nextRecent });
  return picked;
}

/**
 * Returns the pool of reaction meme URLs for a given outcome and humor language.
 * - English ('english') memes are included for ALL languages.
 * - Specific-language memes (tamil, kannada, malayalam, telugu, hindi) are ONLY used for that language.
 * - Strictly classified by 'right' (program passed) vs 'wrong' (program failed).
 */
export function getMemePool(
  isCorrect: boolean,
  humorPref: HumorPreference | string = 'general'
): string[] {
  const mood: MemeMood = isCorrect ? 'right' : 'wrong';
  const normalizedPref = normalizeHumorPreference(humorPref);
  const datasetLang = PREF_TO_DATASET_LANG[normalizedPref];
  const englishPool = memeManifest.english[mood] ?? [];

  if (datasetLang === 'english') {
    return Array.from(new Set(englishPool));
  }

  const regionalPool = memeManifest[datasetLang]?.[mood] ?? [];
  return Array.from(new Set([...regionalPool, ...englishPool]));
}

export const tamilHappyGifs = getMemePool(true, 'tamil');
export const tamilRoastingGifs = getMemePool(false, 'tamil');
export const generalHappyGifs = getMemePool(true, 'general');
export const generalRoastingGifs = getMemePool(false, 'general');

export function getResultGif(
  isCorrect: boolean,
  humorPref: HumorPreference | string = 'general'
): string {
  const normalizedPref = normalizeHumorPreference(humorPref);
  const mood: MemeMood = isCorrect ? 'right' : 'wrong';
  const pool = getMemePool(isCorrect, normalizedPref);
  return pickFromShuffleBag(`gif:${normalizedPref}:${mood}`, pool);
}
