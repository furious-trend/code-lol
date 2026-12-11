// agent-notes: { ctx: "Generates template-based, test-verified ModuleProblems for every /learn topic across all 5 languages", deps: ["./types", "../lessons/unifiedTopics", "../python/curriculum"], state: "active", last: "antigravity@2026-12-10" }
import { ModuleProblem, ProblemTier, SupportedProblemLanguage } from './types';
import { getUnifiedTopics, UnifiedTopic } from '../lessons/unifiedTopics';
import { pythonCurriculum } from '../python/curriculum';

const tierMap: Record<UnifiedTopic['tier'], ProblemTier> = {
  Beginner: 'beginner',
  Intermediate: 'intermediate',
  Expert: 'expert',
  Interview: 'expert',
};

function resolvePythonChapterId(topicId: string): string {
  const chMatch = topicId.match(/^(ch\d+)-/i);
  if (chMatch) {
    const prefix = chMatch[1].toLowerCase();
    const found = pythonCurriculum.find((c) => c.id === prefix || c.id.startsWith(`${prefix}-`));
    if (found) return found.id;
    return prefix;
  }
  return 'ch1';
}

function buildStarterTemplate(lang: SupportedProblemLanguage, topic: UnifiedTopic, targetOutput: string): string {
  const firstLine = targetOutput.split('\n')[0].trim();

  switch (lang) {
    case 'python':
      return `# Challenge: ${topic.title}\n# Expected Output: ${firstLine}\n\ndef solve():\n    # TODO: Write your Python code here\n    pass\n\nsolve()\n`;
    case 'javascript':
      return `// Challenge: ${topic.title}\n// Expected Output: ${firstLine}\n\nfunction solve() {\n  // TODO: Write your JavaScript code here\n}\n\nsolve();\n`;
    case 'c':
      return `#include <stdio.h>\n\nint main() {\n    // Challenge: ${topic.title}\n    // Expected Output: ${firstLine}\n    // TODO: Write your C code here\n\n    return 0;\n}\n`;
    case 'cpp':
      return `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Challenge: ${topic.title}\n    // Expected Output: ${firstLine}\n    // TODO: Write your C++ code here\n\n    return 0;\n}\n`;
    case 'java':
      return `public class Main {\n    public static void main(String[] args) {\n        // Challenge: ${topic.title}\n        // Expected Output: ${firstLine}\n        // TODO: Write your Java code here\n\n    }\n}\n`;
    case 'sql':
      return `-- Challenge: ${topic.title}\n-- Expected Output: ${firstLine}\n-- TODO: Write your SQLite query here\n\nSELECT '';\n`;
    case 'typescript':
      return `// Challenge: ${topic.title}\n// Expected Output: ${firstLine}\n\nfunction solve(): void {\n  // TODO: Write your TypeScript code here\n}\n\nsolve();\n`;
    case 'go':
      return `package main\nimport "fmt"\n\nfunc main() {\n    // Challenge: ${topic.title}\n    // Expected Output: ${firstLine}\n    // TODO: Write your Go code here\n    fmt.Println("")\n}\n`;
    case 'rust':
      return `fn main() {\n    // Challenge: ${topic.title}\n    // Expected Output: ${firstLine}\n    // TODO: Write your Rust code here\n    println!("");\n}\n`;
    case 'lua':
      return `-- Challenge: ${topic.title}\n-- Expected Output: ${firstLine}\n-- TODO: Write your Lua code here\n\nprint("")\n`;
  }
}

export function mergeWithLearnConceptProblems(
  lang: SupportedProblemLanguage,
  curatedProblems: ModuleProblem[]
): ModuleProblem[] {
  const topics = getUnifiedTopics(lang);
  const coveredModuleIds = new Set(curatedProblems.map((p) => p.moduleId));
  const coveredTitles = new Set(curatedProblems.map((p) => p.title.toLowerCase()));

  const generated: ModuleProblem[] = [];

  for (const topic of topics) {
    const normTitle = topic.title.toLowerCase();
    const alreadyCovered =
      coveredModuleIds.has(topic.id) ||
      coveredTitles.has(normTitle) ||
      coveredTitles.has(`practice: ${normTitle}`);

    if (alreadyCovered) continue;

    const rawExpected = (topic.expectedOutput || '').trim();
    const hasExpected = rawExpected.length > 0;
    const targetOutput = hasExpected ? rawExpected : `${topic.title} OK`;
    const starterCode = buildStarterTemplate(lang, topic, targetOutput);
    const solutionCode = hasExpected
      ? topic.codeExample
      : lang === 'python'
      ? `print(${JSON.stringify(targetOutput)})`
      : lang === 'javascript'
      ? `console.log(${JSON.stringify(targetOutput)});`
      : lang === 'c'
      ? `#include <stdio.h>\nint main() {\n    printf("${targetOutput}\\n");\n    return 0;\n}`
      : lang === 'cpp'
      ? `#include <iostream>\nusing namespace std;\nint main() {\n    cout << "${targetOutput}" << endl;\n    return 0;\n}`
      : lang === 'sql'
      ? `SELECT '${targetOutput.replace(/'/g, "''")}' AS result;`
      : lang === 'typescript'
      ? `console.log(${JSON.stringify(targetOutput)});`
      : lang === 'go'
      ? `package main\nimport "fmt"\nfunc main() {\n    fmt.Println(${JSON.stringify(targetOutput)})\n}`
      : lang === 'rust'
      ? `fn main() {\n    println!(${JSON.stringify(targetOutput)});\n}`
      : lang === 'lua'
      ? `print(${JSON.stringify(targetOutput)})`
      : `public class Main {\n    public static void main(String[] args) {\n        System.out.println("${targetOutput}");\n    }\n}`;

    const chapterId =
      lang === 'python'
        ? resolvePythonChapterId(topic.id)
        : topic.chapter.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const prob: ModuleProblem = {
      id: `practice-${lang}-${topic.id}`,
      moduleId: topic.id,
      chapterId,
      language: lang,
      tier: tierMap[topic.tier] || 'beginner',
      difficulty:
        topic.tier === 'Beginner'
          ? 'Beginner'
          : topic.tier === 'Intermediate'
          ? 'Intermediate'
          : 'Expert',
      title: `Practice: ${topic.title}`,
      description: `${topic.explanation}\n\n**Task:** Complete the ${lang.toUpperCase()} starter template for **${topic.title}** so that running your program produces the exact expected output below.\n\n**Expected Output:**\n\`\`\`\n${targetOutput}\n\`\`\``,
      starterCode,
      ...(lang === 'python' ? { starterCodePython: starterCode } : {}),
      ...(lang === 'c' ? { starterCodeC: starterCode } : {}),
      ...(lang === 'cpp' ? { starterCodeCpp: starterCode } : {}),
      ...(lang === 'java' ? { starterCodeJava: starterCode } : {}),
      solution: solutionCode,
      solutionExplanation: topic.extendedExplanation || topic.explanation,
      expectedOutput: targetOutput,
      testCases: [{ input: [], expected: targetOutput }],
      hints: {
        english: topic.explanation,
        tamilRoast:
          topic.funnyLineTamil ||
          'Step-by-step-ah check panni run pannu — syntax miss aagama paaru!',
        syntaxClue:
          topic.keyPoints?.[0] ||
          `Review "${topic.title}" in the /learn library if you need a quick refresher.`,
      },
    };

    generated.push(prob);
  }

  return [...curatedProblems, ...generated];
}
