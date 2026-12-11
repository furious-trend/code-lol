// agent-notes: { ctx: "In-browser TypeScript executor using lightweight type-stripping transpiler + sandboxed JS iframe", deps: ["./executor"], state: active, last: "antigravity@2026-12-11" }
import { executeSandboxedJs, type ExecutionResult } from './executor';

/**
 * Strips TypeScript-only syntax (interfaces, type aliases, type annotations,
 * access modifiers, generics, and `as` assertions) so code runs cleanly in JS.
 */
export function transpileSimpleTsToJs(tsCode: string): string {
  let js = tsCode;

  // Strip `interface Name { ... }` and `type Name = ...;` declarations
  js = js.replace(/^\s*(?:export\s+)?interface\s+[A-Za-z_][A-Za-z0-9_<>,\s]*\{[\s\S]*?\}/gm, '');
  js = js.replace(/^\s*(?:export\s+)?type\s+[A-Za-z_][A-Za-z0-9_<>,\s]*=\s*[^;]+;/gm, '');

  // Strip class field type-only declarations like `public name: string;` or `score: number;`
  js = js.replace(/^\s*(?:public|private|protected|readonly)\s+[A-Za-z_][A-Za-z0-9_]*\s*:\s*[^;=]+;\s*$/gm, '');

  // Convert simple `enum Name { A, B }` or `enum Name { A = "a" }`
  js = js.replace(
    /\b(?:export\s+)?enum\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([^}]*)\}/g,
    (_m, name: string, body: string) => {
      let autoIdx = 0;
      const entries = body
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => {
          const eqIdx = item.indexOf('=');
          if (eqIdx !== -1) {
            const k = item.slice(0, eqIdx).trim();
            const v = item.slice(eqIdx + 1).trim();
            const num = Number(v);
            if (!Number.isNaN(num)) autoIdx = num + 1;
            return `${k}: ${v}`;
          }
          return `${item}: ${autoIdx++}`;
        });
      return `const ${name} = { ${entries.join(', ')} };`;
    }
  );

  // Strip `abstract` class/method declarations
  js = js
    .replace(/\babstract\s+[A-Za-z_][A-Za-z0-9_]*\s*\([^)]*\)\s*:\s*[^;]+;/g, '')
    .replace(/\b(?:export\s+)?abstract\s+class\b/g, 'class');

  // Convert constructor parameter properties: `constructor(public name: string)` -> `constructor(name) { this.name = name;`
  js = js.replace(/\bconstructor\s*\(([^)]*)\)\s*\{/g, (_m, params: string) => {
    const propAssigns: string[] = [];
    const cleaned = params
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => {
        const modMatch = p.match(/^(?:public|private|protected|readonly)\s+([A-Za-z_][A-Za-z0-9_]*)/);
        if (modMatch) propAssigns.push(`this.${modMatch[1]} = ${modMatch[1]};`);
        return p.replace(/^(?:public|private|protected|readonly)\s+/, '').replace(/\??\s*:\s*[^,)=]+$/, '');
      })
      .join(', ');
    return `constructor(${cleaned}) { ${propAssigns.join(' ')}`;
  });

  // Strip access modifiers & readonly in classes/constructors
  js = js.replace(/\b(?:public|private|protected|readonly)\s+/g, '');

  // Strip generic type parameters on functions/classes/calls like `<T>` or `<string>`
  js = js.replace(/(\bfunction\s+[A-Za-z_][A-Za-z0-9_]*)\s*<[^>()]+>/g, '$1');
  js = js.replace(/(\bclass\s+[A-Za-z_][A-Za-z0-9_]*)\s*<[^>{]+>/g, '$1');

  // Strip `implements ...` on classes
  js = js.replace(/\s+implements\s+[A-Za-z0-9_<>,\s]+(?=\{)/g, ' ');

  // Strip return type annotations on functions/methods/arrow functions: `): Type {` or `): Type =>`
  js = js.replace(/\)\s*:\s*[A-Za-z0-9_<>\[\]|&\s{},?]+(?=\s*(?:\{|=>))/g, ')');

  // Strip parameter type annotations inside function/constructor/arrow param lists only
  js = js.replace(/\(([^)]*)\)(?=\s*(?:\{|=>))/g, (_m, params: string) => {
    const cleaned = params.replace(/([A-Za-z_][A-Za-z0-9_]*)\s*\??\s*:\s*[^,)=]+/g, '$1');
    return `(${cleaned})`;
  });

  // Strip variable type annotations: `let x: number = 5` -> `let x = 5`
  js = js.replace(/\b(let|const|var)\s+([A-Za-z_][A-Za-z0-9_]*)\s*:\s*[^=;]+(?==|;)/g, '$1 $2 ');

  // Strip class field type annotations with initializers: `static count: number = 0;` -> `static count = 0;`
  js = js.replace(/^(\s*(?:static\s+)?[A-Za-z_][A-Za-z0-9_]*)\s*:\s*[^=;]+(?==(?!=|>))/gm, '$1 ');

  // Strip `as Type` assertions and non-null `!` on identifiers/properties before `.` or `;`
  js = js.replace(/\s+as\s+[A-Za-z_][A-Za-z0-9_<>\[\]|&\s]*/g, '');
  js = js.replace(/([A-Za-z_][A-Za-z0-9_]*)!\./g, '$1.');

  return js;
}

export async function executeBrowserTypeScript(
  code: string,
  assertions?: Array<{ id: string; code: string }>
): Promise<ExecutionResult> {
  if (!code || !code.trim()) {
    return { output: '', error: 'No TypeScript code provided.' };
  }
  try {
    const jsCode = transpileSimpleTsToJs(code);
    return await executeSandboxedJs(jsCode, assertions);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'TypeScript execution failed in browser.';
    return { output: '', error: msg };
  }
}
