import { describe, it, expect } from 'vitest';
import { cBeginnerLessons } from '@/lib/lessons/beginner-c';
import { cIntermediateLessons } from '@/lib/lessons/intermediate-c';
import { executeBrowserCpp } from '@/lib/browserCpp';
import { getUnifiedTopics, getUnifiedChapters } from '@/lib/lessons/unifiedTopics';

describe('W3Schools-aligned C Curriculum', () => {
  it('provides comprehensive beginner and intermediate C topics', () => {
    const topics = getUnifiedTopics('c');
    const chapters = getUnifiedChapters('c');
    expect(topics.length).toBeGreaterThanOrEqual(20);
    expect(chapters.length).toBeGreaterThanOrEqual(5);
  });

  const runnableLessons = [...cBeginnerLessons, ...cIntermediateLessons];

  runnableLessons.forEach((lesson) => {
    it(`executes C lesson "${lesson.title}" cleanly in-browser and matches expectedOutput`, async () => {
      const res = await executeBrowserCpp('c', lesson.codeExample);
      expect(res.error).toBeUndefined();
      if (typeof lesson.expectedOutput === 'string') {
        expect(res.output.trim()).toBe(lesson.expectedOutput.trim());
      }
    });
  });
});
