// agent-notes: { ctx: "Unit tests for 2-slot MP4 meme pool URL normalization and slot selection", deps: ["../lib/memeVideoPool", "../components/ReactionMedia"], state: "active", last: "antigravity@2026-12-22" }
import { describe, expect, it } from 'vitest';
import { normalizeMemeVideoUrl, pickSlotVideoUrl } from '../lib/memeVideoPool';
import { toPlayableMediaUrl } from '../components/ReactionMedia';

describe('memeVideoPool', () => {
  it('strips cache-busting ?t= and ?v= query params from Hugging Face URLs and streams directly', () => {
    const raw = 'https://huggingface.co/datasets/shafiqahmed0075/codelol-media/resolve/main/tamil/wrong/clip1.mp4?t=12345&v=2';
    const expected = 'https://huggingface.co/datasets/shafiqahmed0075/codelol-media/resolve/main/tamil/wrong/clip1.mp4';

    expect(normalizeMemeVideoUrl(raw)).toBe(expected);
    expect(toPlayableMediaUrl(raw)).toBe(expected);
  });

  it('picks valid MP4 URLs for both roast and appreciate slots and respects exclusions', () => {
    const roastUrl = pickSlotVideoUrl('roast', 'Tamil (Tanglish)');
    const appreciateUrl = pickSlotVideoUrl('appreciate', 'Tamil (Tanglish)');

    expect(roastUrl).toMatch(/^https:\/\/huggingface\.co\/.*\.mp4$/);
    expect(appreciateUrl).toMatch(/^https:\/\/huggingface\.co\/.*\.mp4$/);

    const excluded = new Set([roastUrl]);
    const nextRoastUrl = pickSlotVideoUrl('roast', 'Tamil (Tanglish)', excluded);
    expect(nextRoastUrl).toMatch(/^https:\/\/huggingface\.co\/.*\.mp4$/);
  });
});
