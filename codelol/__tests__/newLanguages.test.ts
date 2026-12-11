import { describe, it, expect } from 'vitest';
import vm from 'node:vm';
import { transpileSimpleTsToJs } from '@/lib/browserTypescript';
import { transpileSimpleGoToJs } from '@/lib/browserGo';
import { transpileSimpleRustToJs } from '@/lib/browserRust';
import { transpileSimpleLuaToJs } from '@/lib/browserLua';
import {
  typescriptAllLessons,
  goAllLessons,
  rustAllLessons,
  luaAllLessons,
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

describe('TypeScript, Go, Rust, and Lua Curricula & Transpilers', () => {
  it('registers all 4 new languages in SUPPORTED_PROBLEM_LANGUAGES and generates learn-aligned problems', () => {
    const expectedCounts: Record<'typescript' | 'go' | 'rust' | 'lua', number> = {
      typescript: 72,
      go: 24,
      rust: 24,
      lua: 12,
    };
    for (const lang of ['typescript', 'go', 'rust', 'lua'] as const) {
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

  for (const lesson of goAllLessons) {
    it(`executes Go lesson "${lesson.title}" and matches expectedOutput`, () => {
      const out = runTranspiled(transpileSimpleGoToJs(lesson.codeExample));
      expect(out).toBe(String(lesson.expectedOutput).trim());
    });
  }

  for (const lesson of rustAllLessons) {
    it(`executes Rust lesson "${lesson.title}" and matches expectedOutput`, () => {
      const out = runTranspiled(transpileSimpleRustToJs(lesson.codeExample));
      expect(out).toBe(String(lesson.expectedOutput).trim());
    });
  }

  for (const lesson of luaAllLessons) {
    it(`executes Lua lesson "${lesson.title}" and matches expectedOutput`, () => {
      const out = runTranspiled(transpileSimpleLuaToJs(lesson.codeExample));
      expect(out).toBe(String(lesson.expectedOutput).trim());
    });
  }
});
