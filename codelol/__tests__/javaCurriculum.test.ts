import { describe, it, expect } from 'vitest';
import { javaBeginnerLessons } from '@/lib/lessons/beginner-java';
import { javaIntermediateLessons } from '@/lib/lessons/intermediate-java';
import { executeBrowserJava } from '@/lib/browserJava';
import { getUnifiedTopics, getUnifiedChapters } from '@/lib/lessons/unifiedTopics';

describe('W3Schools-aligned Java Curriculum', () => {
  it('provides comprehensive beginner and intermediate Java topics', () => {
    const topics = getUnifiedTopics('java');
    const chapters = getUnifiedChapters('java');
    expect(topics.length).toBeGreaterThanOrEqual(20);
    expect(chapters.length).toBeGreaterThanOrEqual(5);
  });

  const runnableLessons = [...javaBeginnerLessons, ...javaIntermediateLessons];

  runnableLessons.forEach((lesson) => {
    it(`executes Java lesson "${lesson.title}" cleanly in-browser and matches expectedOutput`, async () => {
      const res = await executeBrowserJava(lesson.codeExample);
      expect(res.error).toBeUndefined();
      if (typeof lesson.expectedOutput === 'string') {
        expect(res.output.trim()).toBe(lesson.expectedOutput.trim());
      }
    });
  });
});
