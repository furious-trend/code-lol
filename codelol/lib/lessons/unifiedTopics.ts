// agent-notes: { ctx: "Data adapter normalizing all 5 language curricula into unified W3Schools topic and chapter trees", deps: ["./index", "../python/curriculum"], state: active, last: "sato@2026-10-13" }
import { pythonCurriculum } from '../python/curriculum';
import {
  allLessons as jsLessons,
  cAllLessons,
  cppAllLessons,
  javaAllLessons,
} from './index';

export type SupportedTutorialLanguage = 'python' | 'javascript' | 'c' | 'cpp' | 'java';

export interface UnifiedTopic {
  id: string;
  numericId?: number;
  language: SupportedTutorialLanguage;
  chapter: string;
  tier: 'Beginner' | 'Intermediate' | 'Expert' | 'Interview';
  title: string;
  sticker: string;
  explanation: string;
  explanationTamil?: string;
  extendedExplanation?: string;
  keyPoints?: string[];
  funnyLineGeneral?: string;
  funnyLineTamil?: string;
  exampleNote?: string;
  exampleFunnyNote?: string;
  codeExample: string;
  expectedOutput: string;
  examples?: Array<{ title?: string; explanation: string; code: string }>;
  miniQuiz?: {
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation?: string;
  };
  verificationChecks?: Array<{ type: string; pattern?: string; expectedMessage: string }>;
}

const JS_FUNNY_FALLBACKS: Record<string, string> = {
  'Time Complexity': 'Counting how many steps your code takes before your laptop fan turns into a helicopter.',
  'Space Complexity': 'Checking how much RAM your code hoards—like opening 47 Chrome tabs for one recipe.',
  'Two Pointers': 'Sending two friends from opposite ends of a mall to meet in the middle instead of walking twice.',
  'Sliding Window': 'Looking through a train window instead of rebuilding the whole train at every station.',
  'Hash Maps (Objects)': 'A VIP coat check: hand over a key, get your stuff instantly without searching the closet.',
  'Sets (Deduplication)': 'The club bouncer of data structures—duplicate guests get turned away at the door.',
  'Singly Linked Lists': 'A treasure hunt where every clue only tells you where the next clue is hiding.',
  'Fast & Slow Pointers (Tortoise & Hare)': 'If your fast friend laps you on the track, congrats—you just proved the array has a loop!',
  'Stacks (LIFO)': 'A stack of pancakes: try pulling the bottom one first and watch breakfast collapse.',
  'Queues (FIFO)': 'A coffee shop line—whoever ordered first gets served first, no cutting allowed.',
  'Intro to Recursion': 'A function that calls itself until it hits a base case—or crashes the party with a stack overflow.',
  'The Call Stack': 'Your brain remembering what you walked into the kitchen for while holding three other tasks.',
  'Classes & Instances': 'A class is the cookie cutter; instances are the actual cookies you get to eat.',
  "The Constructor & 'this'": 'The welcome desk that stamps each brand-new object with its own name badge.',
  'Inheritance (extends)': 'Getting your parents’ features for free—plus adding your own weird habits.',
  'Encapsulation (Private Fields)': 'Putting a "Staff Only" lock on internal data so nobody accidentally messes it up.',
  'Polymorphism (Overriding)': 'Same "speak()" button, totally different noise depending on whether you press Dog or Cat.',
  'Static Methods': 'A utility tool hanging on the class wall—you use it without building a whole object first.',
  'Error Handling (Try/Catch)': 'Putting a safety net under your code trapeze so one typo does not crash the whole circus.',
  'Sorting: Bubble Sort': 'Comparing neighbors over and over until the biggest numbers float up like soda bubbles.',
  'Sorting: Insertion Sort': 'Sorting playing cards in your hand one card at a time until your deck looks pro.',
  'String Manipulation: Anagrams': 'Checking if "listen" and "silent" are secretly wearing the same letters in a different outfit.',
  'String Manipulation: Palindromes': 'Words like "racecar" that look identical even if you read them upside down in a mirror.',
  'Matrix (2D Arrays) Traversal': 'Walking through a spreadsheet grid row by row without falling off the edge.',
  'Binary Trees': 'A family tree where every parent is allowed at most two kids—Left and Right.',
  'Binary Search Trees (BST)': 'Smaller values go left, bigger values go right—like an ultra-organized bookshelf.',
  'Depth First Search (DFS)': 'Exploring one maze tunnel all the way to the dead end before trying the next turn.',
  'Breadth First Search (BFS)': 'Checking every room on Floor 1 before even thinking about climbing to Floor 2.',
  'Graph Basics': 'Dots (nodes) connected by strings (edges)—basically social networks for data.',
  'Graph Traversal': 'Visiting every friend in a network while keeping a "visited" list so you do not loop forever.',
  'Memoization (Top-Down)': 'Writing sticky notes for expensive math answers so you never solve the same problem twice.',
  'Tabulation (Bottom-Up)': 'Filling out a neat cheat-sheet table from small answers up to the big boss answer.',
  'Merge Sort': 'Split the mess in half until tiny, sort the tiny pieces, then zip them back together.',
  'Quick Sort': 'Pick a pivot, shove smaller items left and bigger items right, and repeat like magic.',
};

function buildOriginalDeepDive(params: {
  langLabel: string;
  chapter: string;
  title: string;
  primary: string;
  extraNotes: string[];
}): string {
  const { langLabel, chapter, title, primary, extraNotes } = params;
  const cleanNotes = extraNotes
    .map((n) => n.trim())
    .filter((n) => n.length > 0 && n !== primary.trim());

  const mentalModel = `Why this matters in ${langLabel}: "${title}" is a core building block in ${chapter}. Instead of memorizing syntax blindly, focus on what the computer stores, checks, or outputs at each step—that mental model makes debugging effortless when your code grows.`;

  return [...cleanNotes, mentalModel].join('\n\n');
}

function buildExampleNote(langLabel: string, title: string, expectedOutput: string): string {
  const firstLine = expectedOutput
    ? expectedOutput.split('\n')[0].trim()
    : '';
  if (firstLine) {
    return `Walk through this ${langLabel} snippet for "${title}"—edit a value, hit Run, and watch how the output changes from "${firstLine}" in real time.`;
  }
  return `Experiment with this ${langLabel} snippet for "${title}"—tweak the values or add a print statement and run it live to see how it behaves.`;
}

function buildExampleFunnyNote(lang: SupportedTutorialLanguage, title: string, funnyLine: string): string {
  const langQuips: Record<SupportedTutorialLanguage, string> = {
    python: 'Pro tip: Python cares deeply about indentation—one rogue space and it acts personally offended.',
    javascript: 'Pro tip: If JavaScript surprises you, console.log() is your trusty flashlight in the dark.',
    c: 'Pro tip: In C, forgetting a semicolon is like forgetting to breathe—the compiler notices immediately.',
    cpp: 'Pro tip: C++ gives you superpowers and lets you shoot your own foot if you skip the basics—test small changes first!',
    java: 'Pro tip: Java loves clear types and matching curly braces—keep both happy and your code flies.',
  };

  if (funnyLine) {
    return `Try tweaking this "${title}" example! ${langQuips[lang]}`;
  }
  return langQuips[lang];
}

export interface UnifiedChapter {
  id: string;
  title: string;
  tier: 'Beginner' | 'Intermediate' | 'Expert' | 'Interview';
  topics: UnifiedTopic[];
}

const tierMap: Record<string, 'Beginner' | 'Intermediate' | 'Expert' | 'Interview'> = {
  Beginner: 'Beginner',
  Intermediate: 'Intermediate',
  Advanced: 'Expert',
  Expert: 'Expert',
  Specialized: 'Interview',
  Interview: 'Interview',
};

export function getUnifiedTopics(language: string): UnifiedTopic[] {
  const lang = (language?.toLowerCase() || 'javascript') as SupportedTutorialLanguage;

  if (lang === 'python') {
    const pyTopics: UnifiedTopic[] = pythonCurriculum.flatMap((ch, chIdx) =>
      ch.lessons.map((lesson, lIdx) => {
        const correctIdx =
          lesson.miniQuiz?.correctAnswerIndex ??
          lesson.miniQuiz?.answerIndex ??
          0;

        const primaryExplanation = lesson.englishExplanation || lesson.explanation || '';
        const funnyGeneral = lesson.funnyLineGeneral || '';

        return {
          id: lesson.id || `ch${chIdx + 1}-l${lIdx + 1}`,
          numericId: (chIdx + 1) * 100 + (lIdx + 1),
          language: 'python',
          chapter: ch.title,
          tier: tierMap[ch.tier] || 'Beginner',
          title: lesson.title,
          sticker: '🐍',
          explanation: primaryExplanation,
          explanationTamil: lesson.explanation || '',
          extendedExplanation: buildOriginalDeepDive({
            langLabel: 'Python',
            chapter: ch.title,
            title: lesson.title,
            primary: primaryExplanation,
            extraNotes: [ch.analogyGeneral || ''],
          }),
          keyPoints: [
            ...(ch.technicalCore || []).slice(0, 4).map((tc) => `Core concept: ${tc}`),
            ...(lesson.verificationChecks || []).map((vc) => vc.errorMessage || vc.description).filter(Boolean),
          ],
          funnyLineGeneral: funnyGeneral,
          funnyLineTamil: lesson.funnyLineTamil || lesson.tamilRoast || '',
          exampleNote: buildExampleNote('Python', lesson.title, lesson.expectedOutput || ''),
          exampleFunnyNote: buildExampleFunnyNote('python', lesson.title, funnyGeneral),
          codeExample: lesson.codeExample || 'print("Hello from Python!")',
          expectedOutput: lesson.expectedOutput || '',
          examples: [
            {
              title: lesson.title,
              explanation: lesson.englishExplanation || lesson.explanation || '',
              code: lesson.codeExample || '',
            },
          ],
          miniQuiz: lesson.miniQuiz
            ? {
                question: lesson.miniQuiz.question,
                options: lesson.miniQuiz.options || [],
                correctAnswerIndex: correctIdx,
                explanation: lesson.englishExplanation || '',
              }
            : undefined,
          verificationChecks: lesson.verificationChecks?.map((vc) => ({
            type: 'requires_syntax',
            pattern: vc.pattern,
            expectedMessage: vc.errorMessage || vc.description,
          })),
        };
      })
    );
    return normalizeAndOrderChapters(pyTopics);
  }

  // Standard lessons
  const rawLessons =
    lang === 'c'
      ? cAllLessons
      : lang === 'cpp'
      ? cppAllLessons
      : lang === 'java'
      ? javaAllLessons
      : jsLessons;

  const stickerMap: Record<SupportedTutorialLanguage, string> = {
    python: '🐍',
    javascript: '🟨',
    c: '⚡',
    cpp: '🔷',
    java: '☕',
  };

  const langLabelMap: Record<SupportedTutorialLanguage, string> = {
    python: 'Python',
    javascript: 'JavaScript',
    c: 'C',
    cpp: 'C++',
    java: 'Java',
  };

  const standardTopics: UnifiedTopic[] = rawLessons.map((l) => {
    const primary = l.biteSized?.meaningGeneral || l.biteSized?.meaning || '';
    const extraConceptNote =
      l.workoutSteps?.find((s) => s.explanation)?.explanation ||
      l.workoutSteps?.find((s) => s.memeNote)?.memeNote ||
      '';
    const expectedOutStr =
      typeof l.expectedOutput === 'string'
        ? l.expectedOutput
        : l.expectedOutput instanceof RegExp
        ? l.expectedOutput.source
        : '';
    const funnyGeneral = l.biteSized?.funnyEgGeneral || JS_FUNNY_FALLBACKS[l.title] || '';

    const keyPoints: string[] = [];
    if (expectedOutStr) {
      keyPoints.push(`Expected output when run cleanly: ${expectedOutStr.split('\n')[0]}`);
    }
    if (l.verificationChecks) {
      for (const vc of l.verificationChecks) {
        if (vc.expectedMessage) keyPoints.push(vc.expectedMessage);
      }
    }
    if (l.workoutSteps && l.workoutSteps.length > 0) {
      for (const step of l.workoutSteps.slice(0, 3)) {
        if (step.lineExplanation) keyPoints.push(`${step.title}: ${step.lineExplanation}`);
      }
    }

    return {
      id: String(l.id),
      numericId: l.id,
      language: lang,
      chapter: l.chapter || `${l.tier} Essentials`,
      tier: (tierMap[l.tier] || 'Beginner') as 'Beginner' | 'Intermediate' | 'Expert' | 'Interview',
      title: l.title,
      sticker: l.sticker || stickerMap[lang],
      explanation: primary,
      explanationTamil: l.biteSized?.meaning || '',
      extendedExplanation: buildOriginalDeepDive({
        langLabel: langLabelMap[lang],
        chapter: l.chapter || `${l.tier} Essentials`,
        title: l.title,
        primary,
        extraNotes: [extraConceptNote],
      }),
      keyPoints,
      funnyLineGeneral: funnyGeneral,
      funnyLineTamil: l.biteSized?.funnyEgTamil || '',
      exampleNote: buildExampleNote(langLabelMap[lang], l.title, expectedOutStr),
      exampleFunnyNote: buildExampleFunnyNote(lang, l.title, funnyGeneral),
      codeExample: l.codeExample,
      expectedOutput: expectedOutStr,
    examples: l.examples || [
      {
        title: l.title,
        explanation: l.biteSized?.meaningGeneral || l.biteSized?.meaning || '',
        code: l.codeExample,
      },
    ],
    miniQuiz: l.miniQuizQuestion
      ? {
          question: l.miniQuizQuestion.question,
          options: l.miniQuizQuestion.options,
          correctAnswerIndex: l.miniQuizQuestion.correctAnswerIndex,
        }
      : undefined,
      verificationChecks: l.verificationChecks?.map((vc) => ({
        type: vc.type,
        pattern: vc.pattern,
        expectedMessage: vc.expectedMessage,
      })),
    };
  });

  return normalizeAndOrderChapters(standardTopics);
}

const TIER_ORDER: Record<UnifiedTopic['tier'], number> = {
  Beginner: 0,
  Intermediate: 1,
  Expert: 2,
  Interview: 3,
};

function parseChapterNumber(chapterTitle: string): number {
  const match = chapterTitle.match(/^Chapter\s+(\d+)\s*:/i);
  return match ? parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER;
}

function stripChapterPrefix(chapterTitle: string): string {
  return chapterTitle.replace(/^Chapter\s+\d+\s*:\s*/i, '').trim();
}

function normalizeAndOrderChapters(topics: UnifiedTopic[]): UnifiedTopic[] {
  const chapterGroups = new Map<
    string,
    {
      rawChapter: string;
      tier: UnifiedTopic['tier'];
      tierRank: number;
      chapterNum: number;
      originalIndex: number;
      topics: UnifiedTopic[];
    }
  >();

  let indexCounter = 0;
  for (const topic of topics) {
    const key = `${topic.tier}::${topic.chapter}`;
    if (!chapterGroups.has(key)) {
      chapterGroups.set(key, {
        rawChapter: topic.chapter,
        tier: topic.tier,
        tierRank: TIER_ORDER[topic.tier] ?? 99,
        chapterNum: parseChapterNumber(topic.chapter),
        originalIndex: indexCounter++,
        topics: [],
      });
    }
    chapterGroups.get(key)!.topics.push(topic);
  }

  const sortedGroups = Array.from(chapterGroups.values()).sort((a, b) => {
    if (a.tierRank !== b.tierRank) return a.tierRank - b.tierRank;
    if (a.chapterNum !== b.chapterNum) return a.chapterNum - b.chapterNum;
    return a.originalIndex - b.originalIndex;
  });

  return sortedGroups.flatMap((group, idx) => {
    const cleanTitle = stripChapterPrefix(group.rawChapter);
    const normalizedChapter = `Chapter ${idx + 1}: ${cleanTitle}`;
    return group.topics.map((topic) => ({
      ...topic,
      chapter: normalizedChapter,
    }));
  });
}

export function getUnifiedChapters(language: string): UnifiedChapter[] {
  const topics = getUnifiedTopics(language);
  const chapterMap = new Map<string, UnifiedChapter>();

  topics.forEach((topic) => {
    if (!chapterMap.has(topic.chapter)) {
      chapterMap.set(topic.chapter, {
        id: topic.chapter.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: topic.chapter,
        tier: topic.tier,
        topics: [],
      });
    }
    chapterMap.get(topic.chapter)!.topics.push(topic);
  });

  return Array.from(chapterMap.values());
}
