import { describe, it, expect, vi } from 'vitest';

vi.mock('@/lib/browserPython', () => ({
  executeBrowserPython: vi.fn(async (pyCode: string) => ({
    output: pyCode.includes('sqlite3') ? 'greeting\nHello SQL!' : '',
  })),
}));

import { sqlAllLessons, getAllLessons, getLessonCategories } from '@/lib/lessons';
import { getUnifiedTopics, getUnifiedChapters } from '@/lib/lessons/unifiedTopics';
import { getModuleProblems, getProblemsByChapter, SUPPORTED_PROBLEM_LANGUAGES } from '@/lib/problems';
import { executeCode } from '@/lib/executor';

describe('SQL Curriculum & In-Browser Execution', () => {
  it('loads 46 SQL lessons across 12 ordered chapters', () => {
    expect(sqlAllLessons.length).toBe(46);
    expect(getAllLessons('sql').length).toBe(46);

    const categories = getLessonCategories('sql');
    expect(categories.map((c) => c.id)).toEqual(['beginner', 'intermediate', 'expert', 'interview']);

    const topics = getUnifiedTopics('sql');
    expect(topics.length).toBe(46);
    for (const t of topics) {
      expect(t.language).toBe('sql');
      expect(t.explanation.trim().length).toBeGreaterThan(20);
      expect((t.explanationTamil || '').trim().length).toBeGreaterThan(10);
      expect((t.explanationTanglish || '').trim().length).toBeGreaterThan(10);
      expect(t.codeExample.trim().length).toBeGreaterThan(5);
      expect(t.expectedOutput.trim().length).toBeGreaterThan(0);
      expect(t.miniQuiz?.options.length).toBe(4);
    }

    const chapters = getUnifiedChapters('sql');
    expect(chapters.length).toBe(12);
    expect(chapters[0].title).toContain('Chapter 1');
    expect(chapters[chapters.length - 1].title).toContain('Chapter 12');
  });

  it('registers sql in Practice Problems and generates learn-aligned challenges', () => {
    expect(SUPPORTED_PROBLEM_LANGUAGES).toContain('sql');
    const sqlProblems = getModuleProblems('sql');
    expect(sqlProblems.length).toBe(46);

    const grouped = getProblemsByChapter('sql');
    expect(grouped.length).toBe(12);
    expect(sqlProblems[0].starterCode).toContain('-- Challenge:');
  });

  it('executes SQL queries in-browser via sqlite3 wrapper', async () => {
    const res = await executeCode('sql', "SELECT 'Hello SQL!' AS greeting;");
    expect(res.error).toBeUndefined();
    expect(res.output).toContain('Hello SQL!');
  });
});
