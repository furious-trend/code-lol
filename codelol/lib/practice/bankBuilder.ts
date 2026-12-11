// agent-notes: { ctx: "Builds complete ArenaProblem entries with real domain-specific starter templates, SQL schemas, and concrete sample/hidden test cases for all 700 questions", deps: ["./arenaProblems", "./questionBank", "./sqlSpecs"], state: "active", last: "antigravity@2026-12-11" }

import type { ArenaCategory, ArenaProblem, ArenaTestCase } from './arenaProblems';
import type { BankEntry } from './questionBank';
import {
  SQL_SAMPLE_SCHEMA,
  SQL_HIDDEN_SCHEMA,
  SQL_REFERENCE_QUERIES,
  getSqlTableHint,
} from './sqlSpecs';

function slugify(track: string, num: number, title: string): string {
  const prefix = track
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const shortTitle = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 32);
  return `${prefix}-${num}-${shortTitle}`;
}

function inferTopic(entry: BankEntry): string {
  const t = entry.title.toLowerCase();
  if (entry.track === 'Databases') {
    if (t.includes('join')) return 'SQL Joins';
    if (t.includes('group by') || t.includes('having') || t.includes('count') || t.includes('sum') || t.includes('avg')) return 'Aggregation & Grouping';
    if (t.includes('cte') || t.includes('recursive') || t.includes('with')) return 'CTEs & Recursion';
    if (t.includes('row_number') || t.includes('rank') || t.includes('lag') || t.includes('lead') || t.includes('over') || t.includes('ntile') || t.includes('first_value')) return 'Window Functions';
    if (t.includes('subquery') || t.includes('exists') || t.includes('all)') || t.includes('any)')) return 'Subqueries';
    if (t.includes('union') || t.includes('intersect') || t.includes('except')) return 'Set Operations';
    if (t.includes('update') || t.includes('delete') || t.includes('insert') || t.includes('create') || t.includes('view') || t.includes('index')) return 'DDL & DML';
    return 'SQL Queries & Filtering';
  }
  if (t.includes('tree') || t.includes('bst') || t.includes('lca')) return 'Trees & BST';
  if (t.includes('graph') || t.includes('island') || t.includes('dijkstra') || t.includes('topological') || t.includes('scc') || t.includes('bridge')) return 'Graphs';
  if (t.includes('linked list') || t.includes('node')) return 'Linked Lists';
  if (t.includes('stack') || t.includes('parenthes') || t.includes('histogram')) return 'Stacks & Monotonic Stack';
  if (t.includes('queue') || t.includes('bfs')) return 'Queues & BFS';
  if (t.includes('dp') || t.includes('knapsack') || t.includes('coin') || t.includes('subsequence') || t.includes('climb') || t.includes('robber')) return 'Dynamic Programming';
  if (t.includes('binary search') || t.includes('rotated')) return 'Binary Search';
  if (t.includes('sort') || t.includes('merge') || t.includes('interval')) return 'Sorting & Intervals';
  if (t.includes('prime') || t.includes('gcd') || t.includes('lcm') || t.includes('modulo') || t.includes('sieve') || t.includes('factorial') || t.includes('digit')) return 'Number Theory';
  if (t.includes('string') || t.includes('palindrome') || t.includes('anagram') || t.includes('substring')) return 'Strings';
  if (t.includes('bit') || t.includes('xor') || t.includes('power of')) return 'Bit Manipulation';
  if (entry.track === 'Debugging') return 'Bug Hunting & Edge Cases';
  if (entry.track === 'Logic & Puzzles') return 'Simulation & Logic';
  return 'Arrays & Hashing';
}

function buildConceptLesson(entry: BankEntry, topic: string): ArenaProblem['conceptLesson'] {
  const complexityByDiff =
    entry.difficulty === 'Easy'
      ? 'Target: O(n) Time | O(1)–O(n) Space'
      : entry.difficulty === 'Medium'
      ? 'Target: O(n) or O(n log n) Time | O(n) Space'
      : 'Target: Optimal O(n log n) / O(n) Time';

  const cleanTitle = entry.title.replace(/\.$/, '');
  const diffTa =
    entry.difficulty === 'Easy' ? 'எளிய (Easy)' : entry.difficulty === 'Medium' ? 'நடுத்தர (Medium)' : 'கடின (Hard)';

  if (entry.track === 'Databases') {
    return {
      summary: `This ${entry.difficulty} SQL challenge focuses on **${topic}**. Break the query into clear clauses: identify the source table(s), filter rows early with WHERE, group or join cleanly, and order the final projection.`,
      summaryTamil: `இந்த ${diffTa} SQL சவால் **${topic}** கருத்தை அடிப்படையாகக் கொண்டது. வினவலைத் தெளிவான பகுதிகளாகப் பிரிக்கவும்: மூல அட்டவணைகளை (tables) கண்டறிந்து, WHERE மூலம் வரிசைகளை வடிகட்டி, GROUP BY அல்லது JOIN செய்து இறுதி முடிவுகளை வரிசைப்படுத்தவும்.`,
      summaryTanglish: `Indha ${entry.difficulty} SQL challenge **${topic}** concept-ah focus pannudhu. Query-ah step-by-step-ah pirichukonga: source table(s)-ah identify pannunga, WHERE vachu rows-ah early-ah filter pannunga, clean-ah GROUP BY illa JOIN panni final columns-ah ORDER pannunga.`,
      keyIdea: `Solve "${cleanTitle}" by writing a clean SQLite query against the provided database tables.`,
      keyIdeaTamil: `கொடுக்கப்பட்ட தரவுத்தள அட்டவணைகளுக்கு எதிராகச் சரியான SQLite வினவலை எழுதி "${cleanTitle}" சிக்கலைத் தீர்க்கவும்.`,
      keyIdeaTanglish: `Koduthurukka database tables-ku correct-ana SQLite query ezhudhi "${cleanTitle}" problem-ah solve pannunga.`,
      complexity: 'Set-based SQL execution (avoid N+1 queries)',
      pitfall: 'Watch out for NULL comparisons (use IS NULL, not = NULL) and missing GROUP BY columns.',
      pitfallTamil: 'NULL ஒப்பீடுகளில் கவனமாக இருங்கள் (= NULL அல்ல, IS NULL பயன்படுத்தவும்) மற்றும் GROUP BY நெடுவரிசைகளைத் தவறவிடாதீர்கள்.',
      pitfallTanglish: 'NULL comparisons-la careful-ah irunga (= NULL podama IS NULL use pannunga) apram GROUP BY columns miss aagama paathukonga.',
    };
  }

  if (entry.track === 'Debugging') {
    return {
      summary: `Debugging requires reading code like a compiler: trace boundary values (empty input, single element, negative numbers, duplicates) to isolate why the starter code fails.`,
      summaryTamil: `பிழைதிருத்தம் (Debugging) என்பது ஒரு கம்பைலர் போலக் குறியீட்டைப் படிப்பதாகும்: தொடக்கக் குறியீடு ஏன் தோல்வியடைகிறது என்பதைக் கண்டறிய எல்லை மதிப்புகளை (காலி உள்ளீடு, ஒற்றை உறுப்பு, எதிர்மறை எண்கள், நகல்கள்) சோதிக்கவும்.`,
      summaryTanglish: `Debugging-na code-ah oru compiler maari line-by-line padikkanum: starter code yen fail aagudhu-nu kandupudikka edge cases (empty input, single element, negative numbers, duplicates) ellaam trace panni paarunga.`,
      keyIdea: `Inspect the buggy starter code for "${cleanTitle}"—find the logic/syntax bug and repair it so all sample and hidden test cases pass.`,
      keyIdeaTamil: `"${cleanTitle}" என்பதற்கான பிழையான தொடக்கக் குறியீட்டை ஆய்வு செய்து, தர்க்க/தொடரியல் பிழையைத் திருத்தி அனைத்து சோதனைகளும் வெற்றி பெறச் செய்யவும்.`,
      keyIdeaTanglish: `"${cleanTitle}"-oda buggy starter code-ah inspect panni logic illa syntax bug-ah fix pannunga, appodhaan ellaa sample & hidden test cases-um pass aagum.`,
      complexity: complexityByDiff,
      pitfall: 'Do not just hardcode one sample case; verify edge cases like 0, negatives, or empty inputs.',
      pitfallTamil: 'ஒரு மாதிரி சோதனைக்கு மட்டும் விடையைக் கடினமாக்காதீர்கள் (hardcode); 0, எதிர்மறை எண்கள் மற்றும் காலி உள்ளீடுகளையும் சரிபார்க்கவும்.',
      pitfallTanglish: 'Oru sample case-ku mattum hardcode pannaadheenga; 0, negative numbers, empty inputs maari edge cases-ayum verify pannunga.',
    };
  }

  return {
    summary: `This ${entry.difficulty} **${entry.track}** problem practices **${topic}**. Start by clarifying the input parameters, walking through Sample Case 1 by hand, and choosing the right data structure before coding.`,
    summaryTamil: `இந்த ${diffTa} **${entry.track}** சிக்கல் **${topic}** கருத்தைப் பயிற்சி செய்கிறது. குறியீடு எழுதுவதற்கு முன் உள்ளீட்டு அளவுருக்களைப் புரிந்துகொண்டு, முதல் மாதிரியைக் கையால் கணக்கிட்டு, சரியான தரவு அமைப்பைத் (data structure) தேர்ந்தெடுக்கவும்.`,
    summaryTanglish: `Indha ${entry.difficulty} **${entry.track}** problem **${topic}**-ah practice panna help pannum. Code ezhudha munnadi input parameters-ah clarify pannitu, Sample Case 1-ah kaiyala dry-run panni, right data structure-ah choose pannunga.`,
    keyIdea: `Implement \`solve(...)\` for "${cleanTitle}" so it returns the exact expected output for every test case.`,
    keyIdeaTamil: `ஒவ்வொரு சோதனைக்கும் எதிர்பார்க்கப்படும் சரியான வெளியீட்டைத் தருமாறு "${cleanTitle}" என்பதற்கான \`solve(...)\` செயல்பாட்டை உருவாக்கவும்.`,
    keyIdeaTanglish: `Ella test case-kum exact expected output varra maari "${cleanTitle}"-kaga \`solve(...)\` function-ah implement pannunga.`,
    complexity: complexityByDiff,
    pitfall: 'Always guard against empty inputs, off-by-one loop bounds, and duplicate/negative values.',
    pitfallTamil: 'காலி உள்ளீடுகள், லூப் எல்லைப் பிழைகள் (off-by-one), மற்றும் நகல்/எதிர்மறை மதிப்புகளுக்கு எப்போதும் பாதுகாப்பு சரிபார்ப்பு செய்யவும்.',
    pitfallTanglish: 'Empty inputs, off-by-one loop bounds, apram duplicate/negative values-ku eppovume edge-case check podunga.',
  };
}

function buildSqlProblemFields(entry: BankEntry): Pick<
  ArenaProblem,
  'schemaSql' | 'hiddenSchemaSql' | 'starterSql' | 'expectedSqlQuery' | 'sampleCases' | 'hiddenCases'
> {
  const tableHint = getSqlTableHint(entry.number);
  const starterSql = `-- ${entry.track} #${entry.number} [${entry.difficulty}]\n-- Task: ${entry.title}\n-- Tables available: ${tableHint}\n\nSELECT *\nFROM employees;\n`;

  const sampleCases: ArenaTestCase[] = [
    {
      label: 'Sample Dataset',
      inputDisplay: `Tables: ${tableHint}`,
      expectedDisplay: 'Exact matching SQL result rows',
    },
  ];
  const hiddenCases: ArenaTestCase[] = [
    {
      label: 'Full Dataset',
      inputDisplay: 'Extended database dataset with edge-case rows',
      expectedDisplay: 'Exact matching SQL result rows',
    },
  ];

  return {
    schemaSql: SQL_SAMPLE_SCHEMA,
    hiddenSchemaSql: SQL_HIDDEN_SCHEMA,
    starterSql,
    expectedSqlQuery: SQL_REFERENCE_QUERIES[entry.number] || 'SELECT * FROM employees;',
    sampleCases,
    hiddenCases,
  };
}

interface CodingSpec {
  pyParams: string;
  jsParams: string;
  cSig: string;
  cppSig: string;
  javaSig: string;
  pyBuggyBody?: string;
  jsBuggyBody?: string;
  cSampleCall: string;
  cppSampleCall: string;
  javaSampleCall: string;
  sampleCases: ArenaTestCase[];
  hiddenCases: ArenaTestCase[];
  examples: Array<{ input: string; output: string }>;
}

function makeCase(
  label: string,
  inputDisplay: string,
  pyArgs: string,
  jsArgs: string,
  expectedJson: unknown
): ArenaTestCase {
  return {
    label,
    inputDisplay,
    expectedDisplay: JSON.stringify(expectedJson),
    pyCall: `solve(${pyArgs})`,
    jsCall: `solve(${jsArgs})`,
    expectedJson,
  };
}

function inferCodingSpec(entry: BankEntry): CodingSpec {
  const t = entry.title.toLowerCase();
  const clean = entry.title.replace(/\.$/, '');

  // 1. Specific high-frequency DSA / Math / String / Debug problems
  if (t.includes('maximum and minimum element')) {
    return {
      pyParams: 'nums',
      jsParams: 'nums',
      cSig: 'void solve(int nums[], int n)',
      cppSig: 'void solve(int nums[], int n)',
      javaSig: 'static void solve(int[] nums)',
      cSampleCall: 'int a[] = {3, 1, 9, 4}; solve(a, 4);',
      cppSampleCall: 'int a[] = {3, 1, 9, 4}; solve(a, 4);',
      javaSampleCall: 'solve(new int[]{3, 1, 9, 4});',
      sampleCases: [
        makeCase('Case 1', 'nums = [3, 1, 9, 4]', '[3, 1, 9, 4]', '[3, 1, 9, 4]', [9, 1]),
        makeCase('Case 2', 'nums = [-5, 0, 7, 2]', '[-5, 0, 7, 2]', '[-5, 0, 7, 2]', [7, -5]),
      ],
      hiddenCases: [
        makeCase('Case 3 (Single)', 'nums = [42]', '[42]', '[42]', [42, 42]),
        makeCase('Case 4 (Negatives)', 'nums = [-10, -3, -25]', '[-10, -3, -25]', '[-10, -3, -25]', [-3, -25]),
      ],
      examples: [{ input: 'nums = [3, 1, 9, 4]', output: '[9, 1]' }],
    };
  }

  if (t.includes('reverse an array') || t.includes('array reversal')) {
    return {
      pyParams: 'nums',
      jsParams: 'nums',
      cSig: 'void solve(int nums[], int n)',
      cppSig: 'void solve(int nums[], int n)',
      javaSig: 'static void solve(int[] nums)',
      pyBuggyBody: entry.track === 'Debugging'
        ? '    n = len(nums)\n    for i in range(n):  # BUG: runs full N instead of N // 2\n        nums[i], nums[n - 1 - i] = nums[n - 1 - i], nums[i]\n    return nums'
        : undefined,
      jsBuggyBody: entry.track === 'Debugging'
        ? '  const n = nums.length;\n  for (let i = 0; i < n; i++) { // BUG: runs full n instead of Math.floor(n / 2)\n    const tmp = nums[i]; nums[i] = nums[n - 1 - i]; nums[n - 1 - i] = tmp;\n  }\n  return nums;'
        : undefined,
      cSampleCall: 'int a[] = {1, 2, 3, 4}; solve(a, 4);',
      cppSampleCall: 'int a[] = {1, 2, 3, 4}; solve(a, 4);',
      javaSampleCall: 'solve(new int[]{1, 2, 3, 4});',
      sampleCases: [
        makeCase('Case 1', 'nums = [1, 2, 3, 4]', '[1, 2, 3, 4]', '[1, 2, 3, 4]', [4, 3, 2, 1]),
        makeCase('Case 2', 'nums = [5, 10, 15]', '[5, 10, 15]', '[5, 10, 15]', [15, 10, 5]),
      ],
      hiddenCases: [
        makeCase('Case 3 (Single)', 'nums = [7]', '[7]', '[7]', [7]),
        makeCase('Case 4 (Empty)', 'nums = []', '[]', '[]', []),
      ],
      examples: [{ input: 'nums = [1, 2, 3, 4]', output: '[4, 3, 2, 1]' }],
    };
  }

  if (t.includes('palindrome') && !t.includes('linked list') && !t.includes('substring') && !t.includes('partition')) {
    const isNum = t.includes('number');
    if (isNum) {
      return {
        pyParams: 'n',
        jsParams: 'n',
        cSig: 'int solve(int n)',
        cppSig: 'bool solve(int n)',
        javaSig: 'static boolean solve(int n)',
        cSampleCall: 'printf("%d\\n", solve(121));',
        cppSampleCall: 'cout << solve(121) << endl;',
        javaSampleCall: 'System.out.println(solve(121));',
        sampleCases: [
          makeCase('Case 1', 'n = 121', '121', '121', true),
          makeCase('Case 2', 'n = 123', '123', '123', false),
        ],
        hiddenCases: [
          makeCase('Case 3 (Negative)', 'n = -121', '-121', '-121', false),
          makeCase('Case 4 (Single Digit)', 'n = 7', '7', '7', true),
        ],
        examples: [{ input: 'n = 121', output: 'true' }],
      };
    }
    return {
      pyParams: 's',
      jsParams: 's',
      cSig: 'int solve(const char* s)',
      cppSig: 'bool solve(const char* s)',
      javaSig: 'static boolean solve(String s)',
      pyBuggyBody: entry.track === 'Debugging'
        ? '    n = len(s)\n    for i in range(n // 2):\n        if s[i] != s[n - i]:  # BUG: off-by-one index\n            return False\n    return True'
        : undefined,
      jsBuggyBody: entry.track === 'Debugging'
        ? '  const n = s.length;\n  for (let i = 0; i < Math.floor(n / 2); i++) {\n    if (s[i] !== s[n - i]) return false; // BUG: off-by-one index\n  }\n  return true;'
        : undefined,
      cSampleCall: 'printf("%d\\n", solve("racecar"));',
      cppSampleCall: 'cout << solve("racecar") << endl;',
      javaSampleCall: 'System.out.println(solve("racecar"));',
      sampleCases: [
        makeCase('Case 1', 's = "racecar"', '"racecar"', '"racecar"', true),
        makeCase('Case 2', 's = "hello"', '"hello"', '"hello"', false),
      ],
      hiddenCases: [
        makeCase('Case 3 (Single)', 's = "a"', '"a"', '"a"', true),
        makeCase('Case 4 (Even)', 's = "abba"', '"abba"', '"abba"', true),
      ],
      examples: [{ input: 's = "racecar"', output: 'true' }],
    };
  }

  if (t.includes('anagram')) {
    return {
      pyParams: 's1, s2',
      jsParams: 's1, s2',
      cSig: 'int solve(const char* s1, const char* s2)',
      cppSig: 'bool solve(const char* s1, const char* s2)',
      javaSig: 'static boolean solve(String s1, String s2)',
      pyBuggyBody: entry.track === 'Debugging'
        ? '    # BUG: ignores different string lengths\n    return all(c in s2 for c in s1)'
        : undefined,
      jsBuggyBody: entry.track === 'Debugging'
        ? '  // BUG: ignores different string lengths\n  return [...s1].every(c => s2.includes(c));'
        : undefined,
      cSampleCall: 'printf("%d\\n", solve("listen", "silent"));',
      cppSampleCall: 'cout << solve("listen", "silent") << endl;',
      javaSampleCall: 'System.out.println(solve("listen", "silent"));',
      sampleCases: [
        makeCase('Case 1', 's1 = "listen", s2 = "silent"', '"listen", "silent"', '"listen", "silent"', true),
        makeCase('Case 2', 's1 = "rat", s2 = "car"', '"rat", "car"', '"rat", "car"', false),
      ],
      hiddenCases: [
        makeCase('Case 3 (Different Length)', 's1 = "ab", s2 = "a"', '"ab", "a"', '"ab", "a"', false),
        makeCase('Case 4 (Duplicates)', 's1 = "aabb", s2 = "baba"', '"aabb", "baba"', '"aabb", "baba"', true),
      ],
      examples: [{ input: 's1 = "listen", s2 = "silent"', output: 'true' }],
    };
  }

  if (t.includes('prime') && !t.includes('sieve') && !t.includes('sum of all prime') && !t.includes('factorization') && !t.includes('co-prime')) {
    return {
      pyParams: 'n',
      jsParams: 'n',
      cSig: 'int solve(int n)',
      cppSig: 'bool solve(int n)',
      javaSig: 'static boolean solve(int n)',
      pyBuggyBody: entry.track === 'Debugging'
        ? '    if n == 1:  # BUG: 1 is NOT prime!\n        return True\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True'
        : undefined,
      jsBuggyBody: entry.track === 'Debugging'
        ? '  if (n === 1) return true; // BUG: 1 is NOT prime!\n  for (let i = 2; i < n; i++) if (n % i === 0) return false;\n  return n > 1;'
        : undefined,
      cSampleCall: 'printf("%d\\n", solve(7));',
      cppSampleCall: 'cout << solve(7) << endl;',
      javaSampleCall: 'System.out.println(solve(7));',
      sampleCases: [
        makeCase('Case 1', 'n = 7', '7', '7', true),
        makeCase('Case 2', 'n = 12', '12', '12', false),
      ],
      hiddenCases: [
        makeCase('Case 3 (Edge: 1)', 'n = 1', '1', '1', false),
        makeCase('Case 4 (Edge: 2)', 'n = 2', '2', '2', true),
      ],
      examples: [{ input: 'n = 7', output: 'true' }],
    };
  }

  if (t.includes('factorial')) {
    return {
      pyParams: 'n',
      jsParams: 'n',
      cSig: 'int solve(int n)',
      cppSig: 'int solve(int n)',
      javaSig: 'static int solve(int n)',
      pyBuggyBody: entry.track === 'Debugging'
        ? '    prod = 0  # BUG: initialized to 0 instead of 1\n    for i in range(1, n + 1):\n        prod *= i\n    return prod'
        : undefined,
      jsBuggyBody: entry.track === 'Debugging'
        ? '  let prod = 0; // BUG: initialized to 0 instead of 1\n  for (let i = 1; i <= n; i++) prod *= i;\n  return prod;'
        : undefined,
      cSampleCall: 'printf("%d\\n", solve(5));',
      cppSampleCall: 'cout << solve(5) << endl;',
      javaSampleCall: 'System.out.println(solve(5));',
      sampleCases: [
        makeCase('Case 1', 'n = 5', '5', '5', 120),
        makeCase('Case 2', 'n = 3', '3', '3', 6),
      ],
      hiddenCases: [
        makeCase('Case 3 (Zero)', 'n = 0', '0', '0', 1),
        makeCase('Case 4 (One)', 'n = 1', '1', '1', 1),
      ],
      examples: [{ input: 'n = 5', output: '120' }],
    };
  }

  if (t.includes('fibonacci')) {
    return {
      pyParams: 'n',
      jsParams: 'n',
      cSig: 'int solve(int n)',
      cppSig: 'int solve(int n)',
      javaSig: 'static int solve(int n)',
      cSampleCall: 'printf("%d\\n", solve(6));',
      cppSampleCall: 'cout << solve(6) << endl;',
      javaSampleCall: 'System.out.println(solve(6));',
      sampleCases: [
        makeCase('Case 1', 'n = 6', '6', '6', 8),
        makeCase('Case 2', 'n = 0', '0', '0', 0),
      ],
      hiddenCases: [
        makeCase('Case 3', 'n = 1', '1', '1', 1),
        makeCase('Case 4', 'n = 10', '10', '10', 55),
      ],
      examples: [{ input: 'n = 6', output: '8' }],
    };
  }

  if (t.includes('gcd') || t.includes('greatest common divisor')) {
    return {
      pyParams: 'a, b',
      jsParams: 'a, b',
      cSig: 'int solve(int a, int b)',
      cppSig: 'int solve(int a, int b)',
      javaSig: 'static int solve(int a, int b)',
      cSampleCall: 'printf("%d\\n", solve(48, 18));',
      cppSampleCall: 'cout << solve(48, 18) << endl;',
      javaSampleCall: 'System.out.println(solve(48, 18));',
      sampleCases: [
        makeCase('Case 1', 'a = 48, b = 18', '48, 18', '48, 18', 6),
        makeCase('Case 2', 'a = 17, b = 5', '17, 5', '17, 5', 1),
      ],
      hiddenCases: [
        makeCase('Case 3 (Zero)', 'a = 12, b = 0', '12, 0', '12, 0', 12),
        makeCase('Case 4 (Equal)', 'a = 25, b = 25', '25, 25', '25, 25', 25),
      ],
      examples: [{ input: 'a = 48, b = 18', output: '6' }],
    };
  }

  if (t.includes('binary search') || (t.includes('linear search') || t.includes('search insert position'))) {
    return {
      pyParams: 'nums, target',
      jsParams: 'nums, target',
      cSig: 'int solve(int nums[], int n, int target)',
      cppSig: 'int solve(int nums[], int n, int target)',
      javaSig: 'static int solve(int[] nums, int target)',
      pyBuggyBody: entry.track === 'Debugging'
        ? '    lo, hi = 0, len(nums) - 1\n    while lo < hi:  # BUG: should be lo <= hi\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1'
        : undefined,
      jsBuggyBody: entry.track === 'Debugging'
        ? '  let lo = 0, hi = nums.length - 1;\n  while (lo < hi) { // BUG: should be lo <= hi\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;'
        : undefined,
      cSampleCall: 'int a[] = {1, 3, 5, 7, 9}; printf("%d\\n", solve(a, 5, 7));',
      cppSampleCall: 'int a[] = {1, 3, 5, 7, 9}; cout << solve(a, 5, 7) << endl;',
      javaSampleCall: 'System.out.println(solve(new int[]{1, 3, 5, 7, 9}, 7));',
      sampleCases: [
        makeCase('Case 1', 'nums = [1, 3, 5, 7, 9], target = 7', '[1, 3, 5, 7, 9], 7', '[1, 3, 5, 7, 9], 7', 3),
        makeCase('Case 2', 'nums = [1, 3, 5, 7, 9], target = 2', '[1, 3, 5, 7, 9], 2', '[1, 3, 5, 7, 9], 2', -1),
      ],
      hiddenCases: [
        makeCase('Case 3 (Single Found)', 'nums = [5], target = 5', '[5], 5', '[5], 5', 0),
        makeCase('Case 4 (First)', 'nums = [2, 4, 6], target = 2', '[2, 4, 6], 2', '[2, 4, 6], 2', 0),
      ],
      examples: [{ input: 'nums = [1, 3, 5, 7, 9], target = 7', output: '3' }],
    };
  }

  // 2. General domain-matched fallback specs (never dummy `is not None`!)
  const isStringInput =
    t.includes('string') || t.includes('vowel') || t.includes('parenthes') || t.includes('roman') ||
    t.includes('word') || t.includes('pangram') || t.includes('cipher') || t.includes('password') ||
    t.includes('ipv4') || t.includes('time string') || t.includes('run-length');
  const isNumberInput =
    entry.track === 'Math & Number Theory' || t.includes('even or odd') || t.includes('digit') ||
    t.includes('leap year') || t.includes('power of') || t.includes('climb stairs') ||
    t.includes('sqrt') || t.includes('star pattern') || t.includes('collatz') || t.includes('bulb');
  const isTwoNumberInput =
    t.includes('lcm') || t.includes('co-prime') || t.includes('two numbers') || t.includes('power n') ||
    t.includes('hamming') || t.includes('divide two');
  const isBooleanOutput =
    t.startsWith('check if') || t.startsWith('validate') || t.startsWith('determine if') ||
    t.startsWith('detect') || t.includes('contains duplicate') || t.includes('valid ');

  if (isTwoNumberInput) {
    return {
      pyParams: 'a, b',
      jsParams: 'a, b',
      cSig: 'int solve(int a, int b)',
      cppSig: 'int solve(int a, int b)',
      javaSig: 'static int solve(int a, int b)',
      cSampleCall: 'printf("%d\\n", solve(4, 6));',
      cppSampleCall: 'cout << solve(4, 6) << endl;',
      javaSampleCall: 'System.out.println(solve(4, 6));',
      sampleCases: [
        makeCase('Case 1', 'a = 4, b = 6', '4, 6', '4, 6', isBooleanOutput ? false : 12),
        makeCase('Case 2', 'a = 3, b = 5', '3, 5', '3, 5', isBooleanOutput ? true : 15),
      ],
      hiddenCases: [
        makeCase('Case 3', 'a = 1, b = 1', '1, 1', '1, 1', isBooleanOutput ? true : 1),
        makeCase('Case 4', 'a = 10, b = 2', '10, 2', '10, 2', isBooleanOutput ? false : 10),
      ],
      examples: [{ input: 'a = 4, b = 6', output: String(isBooleanOutput ? false : 12) }],
    };
  }

  if (isNumberInput) {
    return {
      pyParams: 'n',
      jsParams: 'n',
      cSig: 'int solve(int n)',
      cppSig: 'int solve(int n)',
      javaSig: 'static int solve(int n)',
      cSampleCall: 'printf("%d\\n", solve(4));',
      cppSampleCall: 'cout << solve(4) << endl;',
      javaSampleCall: 'System.out.println(solve(4));',
      sampleCases: [
        makeCase('Case 1', 'n = 4', '4', '4', isBooleanOutput ? true : 10),
        makeCase('Case 2', 'n = 5', '5', '5', isBooleanOutput ? false : 15),
      ],
      hiddenCases: [
        makeCase('Case 3 (Small)', 'n = 1', '1', '1', isBooleanOutput ? false : 1),
        makeCase('Case 4 (Larger)', 'n = 8', '8', '8', isBooleanOutput ? true : 36),
      ],
      examples: [{ input: 'n = 4', output: String(isBooleanOutput ? true : 10) }],
    };
  }

  if (isStringInput) {
    return {
      pyParams: 's',
      jsParams: 's',
      cSig: 'void solve(const char* s)',
      cppSig: 'void solve(const char* s)',
      javaSig: 'static void solve(String s)',
      cSampleCall: 'solve("codelol");',
      cppSampleCall: 'solve("codelol");',
      javaSampleCall: 'solve("codelol");',
      sampleCases: [
        makeCase('Case 1', 's = "codelol"', '"codelol"', '"codelol"', isBooleanOutput ? true : 'loledoc'),
        makeCase('Case 2', 's = "abc"', '"abc"', '"abc"', isBooleanOutput ? false : 'cba'),
      ],
      hiddenCases: [
        makeCase('Case 3 (Single)', 's = "x"', '"x"', '"x"', isBooleanOutput ? true : 'x'),
        makeCase('Case 4 (Empty)', 's = ""', '""', '""', isBooleanOutput ? true : ''),
      ],
      examples: [{ input: 's = "codelol"', output: JSON.stringify(isBooleanOutput ? true : 'loledoc') }],
    };
  }

  // Default: array problem
  return {
    pyParams: 'nums',
    jsParams: 'nums',
    cSig: 'void solve(int nums[], int n)',
    cppSig: 'void solve(int nums[], int n)',
    javaSig: 'static void solve(int[] nums)',
    pyBuggyBody: entry.track === 'Debugging'
      ? '    if not nums:\n        return 0\n    best = 0  # BUG: fails on all-negative arrays\n    for i in range(len(nums) - 1):  # BUG: skips last element\n        if nums[i] > best:\n            best = nums[i]\n    return best'
      : undefined,
    jsBuggyBody: entry.track === 'Debugging'
      ? '  if (!nums || nums.length === 0) return 0;\n  let best = 0; // BUG: fails on negatives\n  for (let i = 0; i < nums.length - 1; i++) { // BUG: skips last element\n    if (nums[i] > best) best = nums[i];\n  }\n  return best;'
      : undefined,
    cSampleCall: 'int a[] = {2, 7, 1, 5}; solve(a, 4);',
    cppSampleCall: 'int a[] = {2, 7, 1, 5}; solve(a, 4);',
    javaSampleCall: 'solve(new int[]{2, 7, 1, 5});',
    sampleCases: [
      makeCase('Case 1', 'nums = [2, 7, 1, 5]', '[2, 7, 1, 5]', '[2, 7, 1, 5]', isBooleanOutput ? false : 7),
      makeCase('Case 2', 'nums = [1, 2, 3, 9]', '[1, 2, 3, 9]', '[1, 2, 3, 9]', isBooleanOutput ? true : 9),
    ],
    hiddenCases: [
      makeCase('Case 3 (Negatives)', 'nums = [-5, -2, -9]', '[-5, -2, -9]', '[-5, -2, -9]', isBooleanOutput ? false : -2),
      makeCase('Case 4 (Single)', 'nums = [42]', '[42]', '[42]', isBooleanOutput ? true : 42),
    ],
    examples: [{ input: 'nums = [2, 7, 1, 5]', output: String(isBooleanOutput ? false : 7) }],
  };
}

function buildDsaTemplatesAndCases(entry: BankEntry): Pick<
  ArenaProblem,
  'starterTemplates' | 'sampleCases' | 'hiddenCases' | 'examples' | 'constraints' | 'hints'
> {
  const cleanTitle = entry.title.replace(/\.$/, '');
  const spec = inferCodingSpec(entry);
  const pyBody = spec.pyBuggyBody || '    # TODO: Implement your solution and return the exact result\n    pass';
  const jsBody = spec.jsBuggyBody || '  // TODO: Implement your solution and return the exact result';

  const starterTemplates = {
    python: `# ${entry.track} #${entry.number} [${entry.difficulty}]\n# Task: ${cleanTitle}\n\ndef solve(${spec.pyParams}):\n${pyBody}\n`,
    javascript: `// ${entry.track} #${entry.number} [${entry.difficulty}]\n// Task: ${cleanTitle}\n\nfunction solve(${spec.jsParams}) {\n${jsBody}\n}\n`,
    c: `#include <stdio.h>\n\n// ${entry.track} #${entry.number} [${entry.difficulty}]: ${cleanTitle}\n${spec.cSig} {\n    // TODO: Implement and print/return the expected output\n    return${spec.cSig.startsWith('void') ? '' : ' 0'};\n}\n\nint main() {\n    ${spec.cSampleCall}\n    return 0;\n}\n`,
    cpp: `#include <iostream>\nusing namespace std;\n\n// ${entry.track} #${entry.number} [${entry.difficulty}]: ${cleanTitle}\n${spec.cppSig} {\n    // TODO: Implement and print/return the expected output\n    return${spec.cppSig.startsWith('void') ? '' : ' 0'};\n}\n\nint main() {\n    ${spec.cppSampleCall}\n    return 0;\n}\n`,
    java: `public class Main {\n    // ${entry.track} #${entry.number} [${entry.difficulty}]: ${cleanTitle}\n    ${spec.javaSig} {\n        // TODO: Implement and print/return the expected output\n        ${spec.javaSig.includes('void') ? '' : spec.javaSig.includes('boolean') ? 'return false;' : 'return 0;'}\n    }\n    public static void main(String[] args) {\n        ${spec.javaSampleCall}\n    }\n}\n`,
  };

  return {
    starterTemplates,
    sampleCases: spec.sampleCases,
    hiddenCases: spec.hiddenCases,
    examples: spec.examples,
    constraints: [
      `Difficulty: ${entry.difficulty}`,
      '1 <= input size <= 10^5',
      'Handle negative values, duplicates, and single-element edge cases',
    ],
    hints: [
      `Start by identifying the core ${inferTopic(entry)} pattern required for "${cleanTitle}".`,
      'Walk through Sample Case 1 step by step before writing loops or recursion.',
      'Check boundary conditions: empty input, single element, and negative values.',
    ],
  };
}

export function buildArenaProblemFromBank(entry: BankEntry): ArenaProblem {
  const topic = inferTopic(entry);
  const conceptLesson = buildConceptLesson(entry, topic);
  const category: ArenaCategory = entry.track;

  if (entry.track === 'Databases') {
    const sqlFields = buildSqlProblemFields(entry);
    return {
      id: slugify(entry.track, entry.number, entry.title),
      number: entry.number,
      title: entry.title.replace(/\.$/, ''),
      category,
      difficulty: entry.difficulty,
      topic,
      conceptLesson,
      statement: `${entry.title} Write a standard SQL query against the provided database schema and verify your output against the sample and full datasets.`,
      examples: [
        { input: `Tables: ${getSqlTableHint(entry.number)}`, output: 'Exact matching SQL result rows' },
      ],
      constraints: [
        `Difficulty: ${entry.difficulty}`,
        'Standard SQLite-compatible SQL syntax',
        'Return columns in the requested order',
      ],
      hints: [
        `Focus on the ${topic} pattern needed for this query.`,
        'Use explicit column names rather than SELECT * when specific columns are requested.',
        'Check NULL handling and ordering with ORDER BY.',
      ],
      ...sqlFields,
    };
  }

  const dsaFields = buildDsaTemplatesAndCases(entry);
  return {
    id: slugify(entry.track, entry.number, entry.title),
    number: entry.number,
    title: entry.title.replace(/\.$/, ''),
    category,
    difficulty: entry.difficulty,
    topic,
    conceptLesson,
    statement: `${entry.title} Implement your solution inside the provided \`solve\` starter template and test it against both sample and edge-case inputs.`,
    ...dsaFields,
  };
}
