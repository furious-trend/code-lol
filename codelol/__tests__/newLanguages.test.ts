import { describe, it, expect } from 'vitest';
import vm from 'node:vm';
import { transpileSimpleTsToJs } from '@/lib/browserTypescript';
import { transpileSimpleRustToJs } from '@/lib/browserRust';
import {
  typescriptAllLessons,
  rustAllLessons,
} from '@/lib/lessons';
import { getModuleProblems, SUPPORTED_PROBLEM_LANGUAGES } from '@/lib/problems';

function runTranspiled(jsCode: string): string {
  const logs: string[] = [];
  const sandbox = {
    console: {
      log: (...args: unknown[]) => {
        logs.push(
          args
            .map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a)))
            .join(' ')
        );
      },
    },
    Promise,
    setTimeout,
    Math,
    JSON,
    Number,
    String,
  };
  vm.runInNewContext(jsCode, sandbox, { timeout: 1000 });
  return logs.join('\n').trim();
}

describe('TypeScript and Rust Curricula & Transpilers', () => {
  it('registers TypeScript and Rust in SUPPORTED_PROBLEM_LANGUAGES and generates learn-aligned problems', () => {
    const expectedCounts: Record<'typescript' | 'rust', number> = {
      typescript: 72,
      rust: 64,
    };
    for (const lang of ['typescript', 'rust'] as const) {
      expect(SUPPORTED_PROBLEM_LANGUAGES).toContain(lang);
      const probs = getModuleProblems(lang);
      expect(probs.length).toBe(expectedCounts[lang]);
    }
  });

  for (const lesson of typescriptAllLessons.filter((l) => !/async|setTimeout/i.test(l.codeExample))) {
    it(`executes TypeScript lesson "${lesson.title}" and matches expectedOutput`, () => {
      const out = runTranspiled(transpileSimpleTsToJs(lesson.codeExample));
      expect(out).toBe(String(lesson.expectedOutput).trim());
    });
  }

  for (const lesson of rustAllLessons) {
    it(`executes Rust lesson "${lesson.title}" and matches expectedOutput`, () => {
      const out = runTranspiled(transpileSimpleRustToJs(lesson.codeExample));
      expect(out).toBe(String(lesson.expectedOutput).trim());
    });
  }
});
