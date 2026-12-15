import { describe, it, expect } from 'vitest';
import { getUnifiedTopics, type SupportedTutorialLanguage } from '../lib/lessons/unifiedTopics';

const ALL_LANGS: SupportedTutorialLanguage[] = [
  'python',
  'javascript',
  'typescript',
  'c',
  'cpp',
  'java',
  'rust',
  'sql',
];

describe('/learn Curriculum Pedagogy & Missing Concepts', () => {
  it.each(ALL_LANGS)(
    'provides deep explanations, syntax blueprints, worked examples, walkthroughs, common mistakes, and active starter/hints for every %s topic',
    (lang) => {
      const topics = getUnifiedTopics(lang);
      expect(topics.length).toBeGreaterThan(20);

      for (const topic of topics) {
        expect(topic.explanation.trim().length).toBeGreaterThan(10);
        expect(topic.codeExample).not.toMatch(/(Expert Level|Beginner Level|Intermediate Level|Interview Level)/i);
        expect((topic.extendedExplanation || '').trim().length).toBeGreaterThan(40);
        expect((topic.extendedExplanationTamil || '').trim().length).toBeGreaterThan(20);
        expect((topic.extendedExplanationTanglish || '').trim().length).toBeGreaterThan(20);
        expect(topic.syntaxBlueprint?.pattern.trim().length).toBeGreaterThan(0);
        expect(topic.syntaxBlueprint?.rule.trim().length).toBeGreaterThan(0);
        expect(topic.commonMistakes && topic.commonMistakes.length).toBeGreaterThanOrEqual(1);
        expect(topic.stepByStepWalkthrough && topic.stepByStepWalkthrough.length).toBeGreaterThanOrEqual(1);
        expect(topic.examples && topic.examples.length).toBeGreaterThanOrEqual(2);
        for (const ex of topic.examples || []) {
          expect(ex.code).not.toContain('demo_concept');
          expect(ex.code).not.toContain('safe_process');
          expect(ex.code).not.toContain('demo_items');
        }
        expect((topic.starterCode || '').trim().length).toBeGreaterThan(0);
        expect((topic.solutionCode || '').trim().length).toBeGreaterThan(0);
        expect(topic.hints && topic.hints.length).toBeGreaterThanOrEqual(2);
      }
    }
  );

  it('includes the newly added core concepts across Python, JS, C, C++, Java, and SQL', () => {
    const checkTitles = (lang: SupportedTutorialLanguage, expected: string[]) => {
      const titles = getUnifiedTopics(lang).map((t) => t.title);
      for (const title of expected) {
        expect(titles).toContain(title);
      }
    };

    checkTitles('python', [
      'List & Dict Comprehensions',
      '*args & **kwargs (Flexible Parameters)',
      'Decorators (@decorator)',
      'Generators & yield (Lazy Iteration)',
      'Context Managers (with Statement)',
      'Lambda, map(), filter() & zip()',
    ]);
    checkTitles('javascript', [
      'Destructuring, Spread (...) & Rest',
      'Array map(), filter() & reduce()',
      'Closures & Lexical Scope',
      'Optional Chaining (?.) & Nullish Coalescing (??)',
      'JSON.stringify() & JSON.parse()',
      'Map & Set Collections',
    ]);
    checkTitles('c', [
      'Sorting with qsort() & Comparator Functions',
      'Dangling Pointers & Safe free()',
      'Binary Search on Sorted Arrays in C',
      'Header Guards & Modular C (#ifndef / #define)',
      'Binary File I/O (fwrite & fread)',
    ]);
    checkTitles('cpp', [
      'STL Algorithms (sort, binary_search, accumulate)',
      'Priority Queue (Max-Heap & Min-Heap)',
      'Smart Pointers (std::unique_ptr & std::shared_ptr)',
      'std::optional & Structured Bindings',
    ]);
    checkTitles('java', [
      'Optional<T> & Null-Safe Design',
      'Java Records (Immutable Data Classes)',
      'Try-With-Resources (AutoCloseable)',
      'Deque & PriorityQueue (Collections)',
      'Concurrency: ExecutorService & CompletableFuture',
    ]);
    checkTitles('sql', [
      'Table Constraints (UNIQUE, CHECK, DEFAULT, NOT NULL)',
      'Upsert (INSERT ... ON CONFLICT DO UPDATE)',
      'Many-to-Many Junction Tables & Multi-Joins',
    ]);
  });

  it('excludes non-teaching Workout/CTCI/System Design filler from JavaScript /learn and ensures every JS example prints output', () => {
    const jsTopics = getUnifiedTopics('javascript');
    for (const topic of jsTopics) {
      expect(topic.title).not.toMatch(/^(Workout|Final Workout)\s*:/i);
      expect(topic.chapter).not.toMatch(/(CTCI Framework|System Design|Logic & Math)/i);
      expect(topic.codeExample).toMatch(/console\.log\s*\(/);
    }
  });
});
