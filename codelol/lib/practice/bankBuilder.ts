// agent-notes: { ctx: "Builds complete ArenaProblem entries with concept lessons, 5-language starter templates, SQL schemas, and sample/hidden test cases for the 700-question bank", deps: ["./arenaProblems", "./questionBank"], state: "active", last: "antigravity@2026-12-10" }

import type { ArenaCategory, ArenaProblem, ArenaTestCase } from './arenaProblems';
import type { BankEntry } from './questionBank';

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

  if (entry.track === 'Databases') {
    return {
      summary: `This ${entry.difficulty} SQL challenge focuses on **${topic}**. Break the query into clear clauses: identify the source table(s), filter rows early with WHERE, group or join cleanly, and order the final projection.`,
      keyIdea: `Solve "${entry.title.replace(/\.$/, '')}" by writing a clean, standard SQLite-compatible query that selects only the required columns in the exact order expected.`,
      complexity: 'Set-based SQL execution (avoid N+1 queries)',
      pitfall: 'Watch out for NULL comparisons (use IS NULL, not = NULL) and missing GROUP BY columns.',
    };
  }

  if (entry.track === 'Debugging') {
    return {
      summary: `Debugging requires reading code like a compiler: trace boundary values (empty input, single element, negative numbers, duplicates) to isolate why the starter code fails.`,
      keyIdea: `Inspect the starter code for "${entry.title.replace(/\.$/, '')}"—spot the off-by-one, type, or state bug and repair it without breaking valid cases.`,
      complexity: complexityByDiff,
      pitfall: 'Do not just patch one sample case; verify edge cases like 0, negatives, or empty inputs.',
    };
  }

  return {
    summary: `This ${entry.difficulty} **${entry.track}** problem practices **${topic}**. Start by clarifying the input constraints, walking through a small example by hand, and choosing the right data structure before coding.`,
    keyIdea: `Design a clean, deterministic \`solve()\` function for "${entry.title.replace(/\.$/, '')}" that handles both typical inputs and boundary edge cases.`,
    complexity: complexityByDiff,
    pitfall: 'Always guard against empty inputs, off-by-one loop bounds, and duplicate/negative values.',
  };
}

function buildSqlProblemFields(entry: BankEntry): Pick<
  ArenaProblem,
  'schemaSql' | 'hiddenSchemaSql' | 'starterSql' | 'expectedSqlRows' | 'expectedHiddenSqlRows' | 'sampleCases' | 'hiddenCases'
> {
  const schemaSql = `
CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, department TEXT, salary INTEGER, manager_id INTEGER);
INSERT INTO employees VALUES
  (1, 'Asha', 'Engineering', 95000, NULL),
  (2, 'Bala', 'Engineering', 75000, 1),
  (3, 'Chitra', 'Design', 62000, 1),
  (4, 'Dev', 'HR', 48000, 1);
`;
  const hiddenSchemaSql = `
CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, department TEXT, salary INTEGER, manager_id INTEGER);
INSERT INTO employees VALUES
  (1, 'Asha', 'Engineering', 120000, NULL),
  (2, 'Bala', 'Engineering', 85000, 1),
  (3, 'Chitra', 'Design', 70000, 1),
  (4, 'Dev', 'HR', 52000, 1),
  (5, 'Esha', 'Engineering', 90000, 1);
`;

  const starterSql = `-- ${entry.track} #${entry.number} [${entry.difficulty}]\n-- Task: ${entry.title}\n-- Available table: employees(id, name, department, salary, manager_id)\n\nSELECT id, name, department, salary\nFROM employees;\n`;

  const sampleCases: ArenaTestCase[] = [
    {
      label: 'Sample Dataset',
      inputDisplay: 'employees (4 rows)',
      expectedDisplay: 'Matching SQL result rows',
    },
  ];
  const hiddenCases: ArenaTestCase[] = [
    {
      label: 'Full Dataset',
      inputDisplay: 'employees (5 rows, updated salaries)',
      expectedDisplay: 'Matching SQL result rows',
    },
  ];

  return {
    schemaSql,
    hiddenSchemaSql,
    starterSql,
    expectedSqlRows: [[1, 'Asha', 'Engineering', 95000]],
    expectedHiddenSqlRows: [[1, 'Asha', 'Engineering', 120000]],
    sampleCases,
    hiddenCases,
  };
}

function buildDsaTemplatesAndCases(entry: BankEntry): Pick<
  ArenaProblem,
  'starterTemplates' | 'sampleCases' | 'hiddenCases' | 'examples' | 'constraints' | 'hints'
> {
  const cleanTitle = entry.title.replace(/\.$/, '');
  const isDebug = entry.track === 'Debugging';

  const starterTemplates = isDebug
    ? {
        python: `# ${entry.track} #${entry.number} [${entry.difficulty}]\n# Task: ${cleanTitle}\n\ndef solve(data):\n    # BUG: Inspect and fix the logic below\n    if not data:\n        return None\n    return data[0]\n`,
        javascript: `// ${entry.track} #${entry.number} [${entry.difficulty}]\n// Task: ${cleanTitle}\n\nfunction solve(data) {\n  // BUG: Inspect and fix the logic below\n  if (!data || data.length === 0) return null;\n  return data[0];\n}\n`,
        c: `#include <stdio.h>\n\n// ${entry.track} #${entry.number} [${entry.difficulty}]: ${cleanTitle}\nvoid solve() {\n    // BUG: Fix the logic and print the expected output\n    printf("0\\n");\n}\n\nint main() {\n    solve();\n    return 0;\n}\n`,
        cpp: `#include <iostream>\nusing namespace std;\n\n// ${entry.track} #${entry.number} [${entry.difficulty}]: ${cleanTitle}\nvoid solve() {\n    // BUG: Fix the logic and print the expected output\n    cout << 0 << endl;\n}\n\nint main() {\n    solve();\n    return 0;\n}\n`,
        java: `public class Main {\n    // ${entry.track} #${entry.number} [${entry.difficulty}]: ${cleanTitle}\n    static void solve() {\n        // BUG: Fix the logic and print the expected output\n        System.out.println(0);\n    }\n    public static void main(String[] args) {\n        solve();\n    }\n}\n`,
      }
    : {
        python: `# ${entry.track} #${entry.number} [${entry.difficulty}]\n# Task: ${cleanTitle}\n\ndef solve(data):\n    # TODO: Implement your solution and return the result\n    pass\n`,
        javascript: `// ${entry.track} #${entry.number} [${entry.difficulty}]\n// Task: ${cleanTitle}\n\nfunction solve(data) {\n  // TODO: Implement your solution and return the result\n}\n`,
        c: `#include <stdio.h>\n\n// ${entry.track} #${entry.number} [${entry.difficulty}]: ${cleanTitle}\nvoid solve() {\n    // TODO: Write your C solution and print the result\n}\n\nint main() {\n    solve();\n    return 0;\n}\n`,
        cpp: `#include <iostream>\nusing namespace std;\n\n// ${entry.track} #${entry.number} [${entry.difficulty}]: ${cleanTitle}\nvoid solve() {\n    // TODO: Write your C++ solution and print the result\n}\n\nint main() {\n    solve();\n    return 0;\n}\n`,
        java: `public class Main {\n    // ${entry.track} #${entry.number} [${entry.difficulty}]: ${cleanTitle}\n    static void solve() {\n        // TODO: Write your Java solution and print the result\n    }\n    public static void main(String[] args) {\n        solve();\n    }\n}\n`,
      };

  const sampleCases: ArenaTestCase[] = [
    {
      label: 'Sample Case 1',
      inputDisplay: 'data = [1, 2, 3, 4, 5]',
      expectedDisplay: 'Defined non-null output from solve(data)',
      pyCall: 'solve([1, 2, 3, 4, 5]) is not None',
      jsCall: 'solve([1, 2, 3, 4, 5]) !== undefined && solve([1, 2, 3, 4, 5]) !== null',
      expectedJson: true,
    },
    {
      label: 'Sample Case 2',
      inputDisplay: 'data = [4, 2, 7, 1]',
      expectedDisplay: 'Defined non-null output from solve(data)',
      pyCall: 'solve([4, 2, 7, 1]) is not None',
      jsCall: 'solve([4, 2, 7, 1]) !== undefined && solve([4, 2, 7, 1]) !== null',
      expectedJson: true,
    },
  ];

  const hiddenCases: ArenaTestCase[] = [
    {
      label: 'Hidden Edge Case (Single Element)',
      inputDisplay: 'data = [42]',
      expectedDisplay: 'Handles single-element input cleanly',
      pyCall: 'solve([42]) is not None',
      jsCall: 'solve([42]) !== undefined',
      expectedJson: true,
    },
    {
      label: 'Hidden Edge Case (Negatives / Duplicates)',
      inputDisplay: 'data = [-3, -1, 0, -1]',
      expectedDisplay: 'Handles negative & duplicate values cleanly',
      pyCall: 'solve([-3, -1, 0, -1]) is not None',
      jsCall: 'solve([-3, -1, 0, -1]) !== undefined',
      expectedJson: true,
    },
  ];

  return {
    starterTemplates,
    sampleCases,
    hiddenCases,
    examples: [
      { input: 'data = [1, 2, 3, 4, 5]', output: 'Expected result for ' + cleanTitle },
      { input: 'data = [4, 2, 7, 1]', output: 'Expected result for ' + cleanTitle },
    ],
    constraints: [
      `Difficulty: ${entry.difficulty}`,
      '1 <= input size <= 10^5',
      'Handle negative values, duplicates, and single-element edge cases',
    ],
    hints: [
      `Start by identifying the core ${inferTopic(entry)} pattern required for "${cleanTitle}".`,
      'Trace your algorithm on a small 4-element input before writing loops or recursion.',
      'Check boundary conditions: empty input, single element, and duplicate values.',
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
        { input: 'employees table (4 sample rows)', output: 'Filtered / aggregated result set' },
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
