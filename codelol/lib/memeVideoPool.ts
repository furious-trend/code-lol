// agent-notes: { ctx: "2-slot MP4 meme pool selection and URL normalization helpers for instant playback", deps: ["@/lib/localGifs"], state: "active", last: "antigravity@2026-12-22" }

import { getMemePool } from '@/lib/localGifs';

export type MemeSlotKind = 'roast' | 'appreciate';

/**
 * Strip cache-busting query params (?t=..., ?v=...) from Hugging Face URLs
 * so repeat clips load straight from the browser cache and stream via HTTP byte-range.
 */
export function normalizeMemeVideoUrl(url: string): string {
  if (!url) return url;
  if (url.startsWith('https://huggingface.co/')) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.delete('t');
      parsed.searchParams.delete('v');
      return parsed.toString();
    } catch {
      return url.split('?')[0];
    }
  }
  return url;
}

/**
 * Pick a single random MP4 URL for the given slot ('roast' or 'appreciate')
 * and humor language, avoiding any URLs in `excludeUrls` when alternatives exist.
 */
export function pickSlotVideoUrl(
  slot: MemeSlotKind,
  humorPref: string = 'general',
  excludeUrls?: ReadonlySet<string>
): string {
  const isCorrect = slot === 'appreciate';
  const pool = getMemePool(isCorrect, humorPref)
    .map(normalizeMemeVideoUrl)
    .filter((u) => {
      const clean = u.split('?')[0].split('#')[0].toLowerCase();
      return clean.endsWith('.mp4') || clean.endsWith('.webm') || clean.endsWith('.mov');
    });

  if (pool.length === 0) return '';

  const candidates = excludeUrls && excludeUrls.size > 0
    ? pool.filter((u) => !excludeUrls.has(u))
    : pool;

  const source = candidates.length > 0 ? candidates : pool;
  return source[Math.floor(Math.random() * source.length)];
}
