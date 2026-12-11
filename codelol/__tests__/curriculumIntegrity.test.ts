import { describe, it, expect } from 'vitest';
import {
  getUnifiedChapters,
  getUnifiedTopics,
  SupportedTutorialLanguage,
} from '@/lib/lessons/unifiedTopics';

const LANGUAGES: SupportedTutorialLanguage[] = [
  'python',
  'javascript',
  'typescript',
  'c',
  'cpp',
  'java',
  'go',
  'rust',
  'lua',
  'sql',
];

describe('Curriculum Integrity Across All 6 Languages', () => {
  for (const lang of LANGUAGES) {
    it(`ensures ${lang} has no duplicate chapters, no duplicate lesson IDs, no placeholders, and complete active-learning fields`, () => {
      const chapters = getUnifiedChapters(lang);
      const topics = getUnifiedTopics(lang);

      expect(chapters.length).toBeGreaterThan(0);
      expect(topics.length).toBeGreaterThan(0);

      const seenChapters = new Set<string>();
      for (const ch of chapters) {
        expect(ch.title).not.toMatch(/Chapter:\s*Chapter:/i);
        expect(ch.title).not.toMatch(/:\s*Chapter:/i);
        expect(seenChapters.has(ch.title)).toBe(false);
        seenChapters.add(ch.title);
      }

      const seenIds = new Set<string>();
      for (const t of topics) {
        expect(seenIds.has(t.id), `Duplicate lesson ID in ${lang}: ${t.id} (${t.title})`).toBe(false);
        seenIds.add(t.id);

        expect(t.explanation).not.toContain('A fundamental concept.');
        expect(t.extendedExplanation || '').not.toContain('Why this matters in');
        expect((t.starterCode || '').trim().length).toBeGreaterThan(0);
        expect((t.solutionCode || '').trim().length).toBeGreaterThan(0);
        expect((t.hints || []).length).toBeGreaterThanOrEqual(2);
      }
    });
  }

  it('includes the Async JavaScript chapter with 4 lessons', () => {
    const jsChapters = getUnifiedChapters('javascript');
    const asyncChapter = jsChapters.find((c) => /Async JavaScript/i.test(c.title));
    expect(asyncChapter).toBeDefined();
    expect(asyncChapter!.topics.length).toBe(4);
  });
});
