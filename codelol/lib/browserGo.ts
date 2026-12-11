// agent-notes: { ctx: "In-browser Go runner transpiling beginner/intermediate Go syntax to sandboxed JS", deps: ["./executor"], state: active, last: "antigravity@2026-12-11" }
import { executeSandboxedJs, type ExecutionResult } from './executor';

export function transpileSimpleGoToJs(goCode: string): string {
  let js = goCode
    .replace(/^\s*package\s+[A-Za-z_][A-Za-z0-9_]*\s*$/gm, '')
    .replace(/^\s*import\s+\([\s\S]*?\)\s*$/gm, '')
    .replace(/^\s*import\s+"[^"]+"\s*$/gm, '');

  // fmt.Println(...) -> console.log(...)
  js = js.replace(/\bfmt\.Println\s*\(/g, 'console.log(');
  js = js.replace(/\bfmt\.Print\s*\(/g, 'console.log(');
  js = js.replace(/\bfmt\.Printf\s*\(/g, '__goPrintf(');

  // Convert struct definitions: type Name struct { field Type ... } -> class Name
  js = js.replace(
    /\btype\s+([A-Za-z_][A-Za-z0-9_]*)\s+struct\s*\{([^}]*)\}/g,
    (_m, name: string, body: string) => {
      const fields = body
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => l.split(/\s+/)[0]);
      const assigns = fields.map((f) => `this.${f} = obj.${f};`).join(' ');
      return `function ${name}(obj = {}) { ${assigns} }`;
    }
  );

  // Convert struct literals: Person{Name: "Asha", Age: 22} -> new Person({Name: "Asha", Age: 22})
  js = js.replace(/\b([A-Z][A-Za-z0-9_]*)\s*\{([^}]*)\}/g, 'new $1({$2})');

  // Convert slice literals: []int{1, 2, 3} -> [1, 2, 3]
  js = js.replace(/\[\]\s*[A-Za-z_][A-Za-z0-9_]*\s*\{([^}]*)\}/g, '[$1]');

  // Convert func signatures: func name(a int, b int) int { -> function name(a, b) {
  js = js.replace(
    /\bfunc\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)(?:\s*(?:\([^)]*\)|[A-Za-z0-9_\[\]*]+))?\s*\{/g,
    (_m, fnName: string, params: string) => {
      const cleanParams = params
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => p.split(/\s+/)[0])
        .join(', ');
      return `function ${fnName}(${cleanParams}) {`;
    }
  );

  // Convert for-range loops: for idx, val := range arr { -> for (let [idx, val] of arr.entries()) {
  js = js.replace(
    /\bfor\s+([A-Za-z_][A-Za-z0-9_]*)\s*,\s*([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*range\s+([^\s{]+)\s*\{/g,
    'for (let [$1, $2] of ($3).entries()) {'
  );

  // Convert C-style Go for loops: for i := 0; i < 5; i++ { -> for (let i = 0; i < 5; i++) {
  js = js.replace(
    /\bfor\s+([A-Za-z_][A-Za-z0-9_]*\s*:=\s*[^;]+;\s*[^;]+;\s*[^{]+)\{/g,
    (_m, header: string) => `for (let ${header.replace(':=', '=')}) {`
  );

  // Convert while-style Go for loops: for x < 5 { -> while (x < 5) {
  js = js.replace(/\bfor\s+(?!\()[^{;\n]+\{/g, (m) => `while (${m.replace(/^for\s+/, '').replace(/\{$/, '').trim()}) {`);
  js = js.replace(/\bwhile\s*\(\s*\)\s*\{/g, 'while (true) {');

  // Convert Go `if cond {` -> `if (cond) {` and `} else if cond {`
  js = js.replace(/\belse\s+if\s+([^{]+)\{/g, 'else if ($1) {');
  js = js.replace(/\bif\s+([^{]+)\{/g, 'if ($1) {');

  // Convert short variable declarations `x := expr` -> `let x = expr`
  js = js.replace(/\b([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*/g, 'let $1 = ');

  // Convert `var x Type = expr` -> `let x = expr` and `var x Type` -> `let x`
  js = js.replace(/\bvar\s+([A-Za-z_][A-Za-z0-9_]*)\s+[A-Za-z0-9_\[\]]+\s*=/g, 'let $1 =');
  js = js.replace(/\bvar\s+([A-Za-z_][A-Za-z0-9_]*)\s+[A-Za-z0-9_\[\]]+/g, 'let $1');

  // Convert len(x) and append(arr, val)
  js = js.replace(/\blen\s*\(([^)]+)\)/g, '($1).length');
  js = js.replace(/\bappend\s*\(([^,]+),\s*([^)]+)\)/g, '[...($1), $2]');

  const helpers = `
const __goPrintf = (fmt, ...args) => {
  let i = 0;
  const msg = String(fmt).replace(/%[vdsf]/g, () => (i < args.length ? String(args[i++]) : ''));
  console.log(msg.replace(/\\n$/, ''));
};
`;

  return `${helpers}\n${js}\nif (typeof main === 'function') { main(); }\n`;
}

export async function executeBrowserGo(code: string): Promise<ExecutionResult> {
  if (!code || !code.trim()) {
    return { output: '', error: 'No Go code provided.' };
  }
  try {
    const jsCode = transpileSimpleGoToJs(code);
    return await executeSandboxedJs(jsCode);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Go execution failed in browser.';
    return { output: '', error: msg };
  }
}
