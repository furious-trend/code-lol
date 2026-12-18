// agent-notes: { ctx: "Helper to select Hugging Face MP4 reaction memes by humor preference and right/wrong outcome", deps: ["./memeManifest.json", "./humorLanguages"], state: active, last: "antigravity@2026-12-18" }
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
    return englishPool;
  }

  const regionalPool = memeManifest[datasetLang]?.[mood] ?? [];
  return [...regionalPool, ...englishPool];
}

export const tamilHappyGifs = getMemePool(true, 'tamil');
export const tamilRoastingGifs = getMemePool(false, 'tamil');
export const generalHappyGifs = getMemePool(true, 'general');
export const generalRoastingGifs = getMemePool(false, 'general');

let lastGifIndex = -1;

export function getResultGif(
  isCorrect: boolean,
  humorPref: HumorPreference | string = 'general'
): string {
  const pool = getMemePool(isCorrect, humorPref);
  if (pool.length === 0) {
    return '';
  }

  let randomIndex = Math.floor(Math.random() * pool.length);
  if (pool.length > 1) {
    while (randomIndex === lastGifIndex) {
      randomIndex = Math.floor(Math.random() * pool.length);
    }
  }
  lastGifIndex = randomIndex;
  return pool[randomIndex];
}
