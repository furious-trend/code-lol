// agent-notes: { ctx: "In-browser Rust runner transpiling beginner/intermediate Rust syntax to sandboxed JS", deps: ["./executor"], state: active, last: "antigravity@2026-12-11" }
import { executeSandboxedJs, type ExecutionResult } from './executor';

export function transpileSimpleRustToJs(rustCode: string): string {
  let js = rustCode;

  // println!("...", args...) -> __rustPrintln("...", args...)
  js = js.replace(/\bprintln!\s*\(/g, '__rustPrintln(');

  // vec![1, 2, 3] -> [1, 2, 3]
  js = js.replace(/\bvec!\s*\[([^\]]*)\]/g, '[$1]');

  // Convert struct definitions: struct Name { field: Type, ... }
  js = js.replace(
    /\bstruct\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([^}]*)\}/g,
    (_m, name: string, body: string) => {
      const fields = body
        .split(',')
        .map((f) => f.trim())
        .filter(Boolean)
        .map((f) => f.split(':')[0].trim());
      const assigns = fields.map((f) => `this.${f} = obj.${f};`).join(' ');
      return `function ${name}(obj = {}) { ${assigns} }`;
    }
  );

  // Convert struct literals: Player { name: "Meera", level: 5 } -> new Player({ name: "Meera", level: 5 })
  js = js.replace(/\b([A-Z][A-Za-z0-9_]*)\s*\{([^}]*)\}/g, 'new $1({$2})');

  // Convert fn signatures: fn name(a: i32, b: i32) -> i32 { -> function name(a, b) {
  js = js.replace(
    /\bfn\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)(?:\s*->\s*[A-Za-z0-9_<>&'\s]+)?\s*\{/g,
    (_m, fnName: string, params: string) => {
      const cleanParams = params
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => p.replace(/^mut\s+/, '').split(':')[0].trim())
        .join(', ');
      return `function ${fnName}(${cleanParams}) {`;
    }
  );

  // Convert `for x in a..=b {` and `for x in a..b {`
  js = js.replace(
    /\bfor\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([^\s.]+)\.\.=([^\s{]+)\s*\{/g,
    'for (let $1 = ($2); $1 <= ($3); $1++) {'
  );
  js = js.replace(
    /\bfor\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([^\s.]+)\.\.([^\s{]+)\s*\{/g,
    'for (let $1 = ($2); $1 < ($3); $1++) {'
  );

  // Convert `for x in collection.iter() {` or `for x in collection {`
  js = js.replace(
    /\bfor\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([A-Za-z_][A-Za-z0-9_]*)(?:\.iter\(\))?\s*\{/g,
    'for (let $1 of $2) {'
  );

  // Convert `while cond {` -> `while (cond) {`, `loop {` -> `while (true) {`
  js = js.replace(/\bwhile\s+([^{]+)\{/g, 'while ($1) {');
  js = js.replace(/\bloop\s*\{/g, 'while (true) {');

  // Convert `if cond {` and `else if cond {`
  js = js.replace(/\belse\s+if\s+([^{]+)\{/g, 'else if ($1) {');
  js = js.replace(/\bif\s+([^{]+)\{/g, 'if ($1) {');

  // Convert `let mut x: i32 = 5;` and `let x = 5;`
  js = js.replace(/\blet\s+mut\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=;]+)?\s*=/g, 'let $1 =');
  js = js.replace(/\blet\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=;]+)?\s*=/g, 'let $1 =');
  js = js.replace(/\bconst\s+([A-Za-z_][A-Za-z0-9_]*)\s*:\s*[^=]+=/g, 'const $1 =');

  // Strip `.to_string()`, `.len()`, `.push(...)`
  js = js.replace(/\.to_string\(\)/g, '');
  js = js.replace(/\.len\(\)/g, '.length');

  const helpers = `
const __rustPrintln = (fmt, ...args) => {
  if (args.length === 0) {
    console.log(fmt);
    return;
  }
  let i = 0;
  const msg = String(fmt).replace(/\\{:?\\}/g, () => {
    const val = i < args.length ? args[i++] : '';
    return typeof val === 'object' ? JSON.stringify(val) : String(val);
  });
  console.log(msg);
};
`;

  return `${helpers}\n${js}\nif (typeof main === 'function') { main(); }\n`;
}

export async function executeBrowserRust(code: string): Promise<ExecutionResult> {
  if (!code || !code.trim()) {
    return { output: '', error: 'No Rust code provided.' };
  }
  try {
    const jsCode = transpileSimpleRustToJs(code);
    return await executeSandboxedJs(jsCode);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Rust execution failed in browser.';
    return { output: '', error: msg };
  }
}
