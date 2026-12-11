// agent-notes: { ctx: "In-browser Java runner for standard beginner/OOP Java syntax and problem harnesses via sandboxed JS", deps: ["./executor"], state: "active", last: "antigravity@2026-12-09" }
import { executeSandboxedJs, type ExecutionResult } from './executor';

/**
 * Translates standard beginner and OOP Java (classes, constructors, static/instance
 * methods, variables, arrays, loops, conditionals, System.out.print/println) into
 * isolated ES6 JavaScript classes and runs them inside the browser's sandboxed iframe.
 */
function transpileSimpleJavaToJs(javaCode: string): string {
  const classNames: string[] = [];
  const staticMethods: Array<{ cls: string; fn: string }> = [];

  let js = javaCode
    .replace(/^\s*package\s+[^;]+;\s*$/gm, '')
    .replace(/^\s*import\s+[^;]+;\s*$/gm, '');

  // Strip Java interface blocks, @Override annotations, and abstract method/class modifiers
  js = js
    .replace(/\b(?:public\s+)?interface\s+[A-Za-z_][A-Za-z0-9_]*\s*\{[^}]*\}/g, '')
    .replace(/@Override\s*/g, '')
    .replace(/\babstract\s+(?:int|long|double|float|boolean|char|void|String)\s+[A-Za-z_][A-Za-z0-9_]*\s*\([^)]*\)\s*;/g, '')
    .replace(/\b(?:public\s+)?abstract\s+class\b/g, 'class');

  js = js
    .replace(/System\.out\.println\s*\(/g, 'console.log(')
    .replace(/System\.out\.print\s*\(/g, 'console.log(');

  // Convert class declarations while recording class names (supports extends/implements)
  js = js.replace(
    /\b(?:public\s+)?class\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+extends\s+([A-Za-z_][A-Za-z0-9_]*))?(?:\s+implements\s+[A-Za-z0-9_,\s]+)?\s*\{/g,
    (_m, name: string, parent?: string) => {
      classNames.push(name);
      return parent ? `class ${name} extends ${parent} {` : `class ${name} {`;
    }
  );

  // Convert constructors: public ClassName(Type param) { -> constructor(param) {
  for (const cls of classNames) {
    const ctorRegex = new RegExp(`\\b(?:public|private|protected)?\\s*${cls}\\s*\\(([^)]*)\\)\\s*\\{`, 'g');
    js = js.replace(ctorRegex, (_m, params: string) => {
      const cleanParams = params
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => {
          const parts = p.split(/\s+/);
          return parts[parts.length - 1].replace(/\[\]$/, '');
        })
        .join(', ');
      return `constructor(${cleanParams}) {`;
    });
  }

  // Convert static and instance method signatures
  const mainClass = classNames.includes('Main') ? 'Main' : classNames[0] || 'Main';
  js = js.replace(
    /\b(?:public|private|protected)?\s*(static\s+)?(?:void|int|long|double|float|boolean|char|String(?:\[\])?)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*\{/g,
    (_match, isStatic: string | undefined, fnName: string, params: string) => {
      const cleanParams = params
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => {
          const parts = p.split(/\s+/);
          return parts[parts.length - 1].replace(/\[\]$/, '');
        })
        .join(', ');
      if (isStatic && fnName !== 'main') {
        staticMethods.push({ cls: mainClass, fn: fnName });
      }
      return `${isStatic ? 'static ' : ''}${fnName}(${cleanParams}) {`;
    }
  );

  // Qualify unqualified calls to static helper methods (e.g. addNumbers(5, 7) -> Main.addNumbers(5, 7))
  for (const { cls, fn } of staticMethods) {
    const callRegex = new RegExp(`(?<!static\\s)(?<!\\.)\\b${fn}\\s*\\(`, 'g');
    js = js.replace(callRegex, `${cls}.${fn}(`);
  }

  // Convert Java 2D array declarations: int[][] grid = { {1, 2}, {3, 4} }; -> let grid = [[1, 2], [3, 4]];
  js = js.replace(
    /\b(?:final\s+)?(?:int|long|double|float|boolean|char|String)\[\]\[\]\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*\{([\s\S]*?)\}\s*;/g,
    (_m, name: string, inner: string) => {
      const converted = inner.replace(/\{/g, '[').replace(/\}/g, ']');
      return `let ${name} = [${converted}];`;
    }
  );

  // Convert Java array declarations: int[] nums = {1, 2, 3}; -> let nums = [1, 2, 3];
  js = js.replace(
    /\b(?:final\s+)?(?:int|long|double|float|boolean|char|String)\[\]\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*\{([^}]*)\}\s*;/g,
    'let $1 = [$2];'
  );

  // Track local double variables so integer-valued doubles print with ".0" like real Java
  const doubleVars = new Set<string>();
  for (const m of js.matchAll(/\bdouble\s+([A-Za-z_][A-Za-z0-9_]*)\s*=/g)) {
    doubleVars.add(m[1]);
  }

  // Convert Java primitive/String and object variable declarations, avoiding `let` at class field depth
  const lines = js.split('\n');
  let braceDepth = 0;
  const classFields: string[] = [];
  const processedLines = lines.map((line) => {
    let transformed = line;
    const isClassField = braceDepth === 1 && !line.trim().startsWith('for') && !line.trim().startsWith('if');

    if (isClassField) {
      // Record class fields so unqualified references inside methods map to `this.field`
      const fieldMatch = transformed.match(/\b(?:final\s+)?(?:int|long|double|float|boolean|char|String)\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?:=|;)/);
      if (fieldMatch) {
        classFields.push(fieldMatch[1]);
      }
      // Class field: `String brand = "Tesla";` -> `brand = "Tesla";`, `String name;` -> `name;`
      transformed = transformed
        .replace(/\b(?:final\s+)?(?:int|long|double|float|boolean|char|String)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=/g, '$1 =')
        .replace(/\b(?:int|long|double|float|boolean|char|String)\s+([A-Za-z_][A-Za-z0-9_]*)\s*;/g, '$1;');
    } else {
      // Local variable inside method: primitive/String or ClassName varName = ...
      transformed = transformed
        .replace(/\b(?:final\s+)?(?:int|long|double|float|boolean|char|String)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=/g, 'let $1 =')
        .replace(/\b(?:int|long|double|float|boolean|char|String)\s+([A-Za-z_][A-Za-z0-9_]*)\s*;/g, 'let $1;');
      for (const cls of classNames) {
        const objVarRegex = new RegExp(`\\b${cls}\\s+([a-z_][A-Za-z0-9_]*)\\s*=`, 'g');
        transformed = transformed.replace(objVarRegex, 'let $1 =');
      }
      for (const field of classFields) {
        const fieldRefRegex = new RegExp(`(?<!\\.)\\b${field}\\b`, 'g');
        transformed = transformed.replace(fieldRefRegex, `this.${field}`);
      }
    }

    const opens = (line.match(/\{/g) || []).length;
    const closes = (line.match(/\}/g) || []).length;
    braceDepth = Math.max(0, braceDepth + opens - closes);
    return transformed;
  });
  js = processedLines.join('\n');

  // Convert Java type casts like (int) myDouble -> Math.trunc(myDouble), (double) x -> Number(x)
  js = js.replace(/\(\s*int\s*\)\s*([A-Za-z_][A-Za-z0-9_.]*)/g, 'Math.trunc($1)');
  js = js.replace(/\(\s*double\s*\)\s*([A-Za-z_][A-Za-z0-9_.]*)/g, 'Number($1)');

  // Convert catch (ExceptionType e) -> catch (e)
  js = js.replace(/\bcatch\s*\(\s*[A-Za-z_][A-Za-z0-9_]*\s+([A-Za-z_][A-Za-z0-9_]*)\s*\)/g, 'catch ($1)');

  // Convert .length() -> .length and .equals(x) -> === x
  js = js.replace(/\.length\(\)/g, '.length');
  js = js.replace(/\.equals\(([^)]+)\)/g, ' === ($1)');

  // Format Math.sqrt(...) and double variables inside console.log(...) to match Java's ".0" stdout
  js = js.replace(/\bMath\.sqrt\s*\(/g, '__javaSqrt(');
  for (const dv of doubleVars) {
    js = js.replace(
      new RegExp(`console\\.log\\(([^)]*?)\\b${dv}\\b([^)]*?)\\)`, 'g'),
      `console.log($1__javaDbl(${dv})$2)`
    );
  }
  const javaHelpers = `const __javaDbl = (v) => (typeof v === 'number' && Number.isInteger(v) ? v.toFixed(1) : v);\nconst __javaSqrt = (x) => __javaDbl(Math.sqrt(x));\n`;
  js = javaHelpers + js;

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
