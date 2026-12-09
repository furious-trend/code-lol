import { describe, it, expect } from 'vitest';
import { cppBeginnerLessons } from '@/lib/lessons/beginner-cpp';
import { cppIntermediateLessons } from '@/lib/lessons/intermediate-cpp';
import { executeBrowserCpp } from '@/lib/browserCpp';
import { getUnifiedTopics, getUnifiedChapters } from '@/lib/lessons/unifiedTopics';

describe('W3Schools-aligned C++ Curriculum', () => {
  it('provides comprehensive beginner and intermediate C++ topics', () => {
    const topics = getUnifiedTopics('cpp');
    const chapters = getUnifiedChapters('cpp');
    expect(topics.length).toBeGreaterThanOrEqual(20);
    expect(chapters.length).toBeGreaterThanOrEqual(5);
  });

  const runnableLessons = [...cppBeginnerLessons, ...cppIntermediateLessons];

  runnableLessons.forEach((lesson) => {
    it(`executes C++ lesson "${lesson.title}" cleanly in-browser and matches expectedOutput`, async () => {
      const res = await executeBrowserCpp('cpp', lesson.codeExample);
      expect(res.error).toBeUndefined();
      if (typeof lesson.expectedOutput === 'string') {
        expect(res.output.trim()).toBe(lesson.expectedOutput.trim());
      }
    });
  });
});
