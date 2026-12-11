// agent-notes: { ctx: "In-browser C and C++ interpreter using JSCPP with std:: namespace normalization", deps: ["JSCPP", "./executor"], state: "active", last: "antigravity@2026-12-09" }
import type { ExecutionResult } from './executor';

interface JscppModule {
  run: (
    code: string,
    input: string,
    config?: {
      stdio?: { write: (s: string) => void };
      maxTimeout?: number;
      unsigned_overflow?: 'error' | 'warn' | 'ignore';
    }
  ) => number | void;
}

function normalizeCppForJscpp(code: string, isCpp: boolean): string {
  let normalized = code;
  if (isCpp) {
    normalized = normalized.replace(/\bstd::(cout|cin|endl|string|cerr)\b/g, '$1');
    if (normalized.includes('<iostream>') && !/using\s+namespace\s+std\s*;/.test(normalized)) {
      normalized = normalized.replace(
        /#include\s*<iostream>/,
        '#include <iostream>\nusing namespace std;'
      );
    }
    // Lower simple C++ pass-by-reference parameters (e.g. `void addTen(int &val)`) for JSCPP
    const refFns: Array<{ fn: string; param: string }> = [];
    normalized = normalized.replace(
      /\b([A-Za-z_][A-Za-z0-9_]*)\s*\(\s*(int|long|double|float|char|bool)\s*&\s*([A-Za-z_][A-Za-z0-9_]*)\s*\)\s*\{([\s\S]*?)\n\}/g,
      (_m, fn: string, type: string, param: string, body: string) => {
        refFns.push({ fn, param });
        const ptrBody = body.replace(new RegExp(`\\b${param}\\b`, 'g'), `(*${param})`);
        return `${fn}(${type} *${param}) {${ptrBody}\n}`;
      }
    );
    for (const { fn } of refFns) {
      normalized = normalized.replace(
        new RegExp(`(?<!\\w)${fn}\\s*\\(\\s*([A-Za-z_][A-Za-z0-9_]*)\\s*\\)`, 'g'),
        `${fn}(&$1)`
      );
    }
  }
  return normalized;
}

export async function executeBrowserCpp(
  language: 'c' | 'cpp',
  code: string
): Promise<ExecutionResult> {
  try {
    const jscppImport = await import('JSCPP');
    const JSCPP = (jscppImport.default || jscppImport) as unknown as JscppModule;

    let output = '';
    const preparedCode = normalizeCppForJscpp(code, language === 'cpp');

    JSCPP.run(preparedCode, '', {
      stdio: {
        write: (str: string) => {
          output += str;
        },
      },
      maxTimeout: 3000,
      unsigned_overflow: 'ignore',
    });

    return {
      output: output.replace(/\r?\n$/, ''),
      verificationResults: [],
    };
  } catch (err: unknown) {
    const rawMsg = err instanceof Error ? err.message : String(err);
    const lineMatch = rawMsg.match(/\bline\s+(\d+)/i);
    const formatted =
      lineMatch && !/^Line\s+\d+:/i.test(rawMsg)
        ? `Line ${lineMatch[1]}: ${rawMsg}`
        : rawMsg;
    return {
      output: '',
      error: formatted || `${language.toUpperCase()} execution error`,
    };
  }
}
