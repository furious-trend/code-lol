// agent-notes: { ctx: "In-browser Java runner for standard beginner Java syntax and problem harnesses via sandboxed JS", deps: ["./executor"], state: "active", last: "antigravity@2026-12-09" }
import { executeSandboxedJs, type ExecutionResult } from './executor';

/**
 * Translates standard beginner Java (classes, static methods, variables, loops,
 * conditionals, System.out.print/println) into isolated ES6 JavaScript classes
 * and runs them inside the browser's sandboxed iframe.
 */
function transpileSimpleJavaToJs(javaCode: string): string {
  const classNames: string[] = [];

  let js = javaCode
    .replace(/^\s*package\s+[^;]+;\s*$/gm, '')
    .replace(/^\s*import\s+[^;]+;\s*$/gm, '');

  js = js
    .replace(/System\.out\.println\s*\(/g, 'console.log(')
    .replace(/System\.out\.print\s*\(/g, 'console.log(');

  // Convert class declarations while recording class names
  js = js.replace(/\b(?:public\s+)?class\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{/g, (_m, name: string) => {
    classNames.push(name);
    return `class ${name} {`;
  });

  // Convert static method signatures: public static <retType> <name>(<typedParams>) {
  js = js.replace(
    /\b(?:public|private|protected)?\s*static\s+(?:void|int|long|double|float|boolean|char|String(?:\[\])?)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*\{/g,
    (_match, fnName: string, params: string) => {
      const cleanParams = params
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => {
          const parts = p.split(/\s+/);
          return parts[parts.length - 1].replace(/\[\]$/, '');
        })
        .join(', ');
      return `static ${fnName}(${cleanParams}) {`;
    }
  );

  // Convert Java typed variable declarations: int x = 5; String s = "hi";
  js = js.replace(
    /\b(?:final\s+)?(?:int|long|double|float|boolean|char|String)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=/g,
    'let $1 ='
  );
  js = js.replace(
    /\b(?:int|long|double|float|boolean|char|String)\s+([A-Za-z_][A-Za-z0-9_]*)\s*;/g,
    'let $1;'
  );

  // Convert .length() -> .length and .equals(x) -> === x
  js = js.replace(/\.length\(\)/g, '.length');
  js = js.replace(/\.equals\(([^)]+)\)/g, ' === ($1)');

  // Invoke main([]) on Main or any class that defines static main
  if (classNames.includes('Main')) {
    js += `\nif (typeof Main !== 'undefined' && typeof Main.main === 'function') { Main.main([]); }\n`;
  } else {
    for (const cls of classNames) {
      js += `\nif (typeof ${cls} !== 'undefined' && typeof ${cls}.main === 'function') { ${cls}.main([]); }\n`;
    }
  }

  return js;
}

export async function executeBrowserJava(code: string): Promise<ExecutionResult> {
  if (!code || !code.trim()) {
    return { output: '', error: 'No Java code provided.' };
  }

  try {
    const jsCode = transpileSimpleJavaToJs(code);
    return await executeSandboxedJs(jsCode);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Java execution failed in browser.';
    return { output: '', error: msg };
  }
}
