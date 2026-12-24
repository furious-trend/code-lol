// agent-notes: { ctx: "2-slot MP4 meme pool selection using a Fisher-Yates shuffle bag and URL normalization for instant non-repeating playback", deps: ["@/lib/localGifs", "@/lib/humorLanguages"], state: "active", last: "antigravity@2026-12-24" }

import { getMemePool, pickFromShuffleBag } from '@/lib/localGifs';
import { normalizeHumorPreference } from '@/lib/humorLanguages';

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
 * Pick the next unseen MP4 URL for the given slot ('roast' or 'appreciate')
 * and humor language using a shuffle bag, avoiding any URLs in `excludeUrls`
 * when alternatives exist so memes don't repeat.
 */
export function pickSlotVideoUrl(
  slot: MemeSlotKind,
  humorPref: string = 'general',
  excludeUrls?: ReadonlySet<string>
): string {
  const isCorrect = slot === 'appreciate';
  const normalizedPref = normalizeHumorPreference(humorPref);
  const pool = getMemePool(isCorrect, normalizedPref)
    .map(normalizeMemeVideoUrl)
    .filter((u) => {
      const clean = u.split('?')[0].split('#')[0].toLowerCase();
      return clean.endsWith('.mp4') || clean.endsWith('.webm') || clean.endsWith('.mov');
    });

  return pickFromShuffleBag(`slot:${normalizedPref}:${slot}`, pool, excludeUrls);
}
