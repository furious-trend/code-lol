// agent-notes: { ctx: "In-browser Rust runner transpiling beginner/intermediate Rust syntax to sandboxed JS", deps: ["./executor"], state: active, last: "antigravity@2026-12-11" }
import { executeSandboxedJs, type ExecutionResult } from './executor';

function transformImplBlocks(code: string): string {
  let result = code;
  const implRegex = /\bimpl\s+(?:<[^>]+>\s*)?([A-Za-z_][A-Za-z0-9_]*)\s*(?:for\s+([A-Za-z_][A-Za-z0-9_]*)\s*)?\{/g;
  let match: RegExpExecArray | null;
  while ((match = implRegex.exec(result)) !== null) {
    const typeName = match[2] || match[1];
    const startIdx = match.index;
    const openBraceIdx = match.index + match[0].length - 1;
    let depth = 1;
    let i = openBraceIdx + 1;
    while (i < result.length && depth > 0) {
      if (result[i] === '{') depth++;
      else if (result[i] === '}') depth--;
      i++;
    }
    if (depth !== 0) break;
    const body = result.slice(openBraceIdx + 1, i - 1);
    const transformedBody = body.replace(
      /\bfn\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?:<[^>]*>)?\s*\(([^)]*)\)(?:\s*->\s*[^{]+)?\s*\{/g,
      (_m, fnName: string, params: string) => {
        const paramList = params.split(',').map((p) => p.trim()).filter(Boolean);
        const hasSelf = paramList.length > 0 && /^(&\s*(?:mut\s+)?)?self$/.test(paramList[0]);
        const cleanParams = (hasSelf ? paramList.slice(1) : paramList)
          .map((p) => p.replace(/^mut\s+/, '').split(':')[0].trim())
          .join(', ');
        if (hasSelf) {
          return `${typeName}.prototype.${fnName} = function(${cleanParams}) { const self = this;`;
        }
        return `${typeName}.${fnName} = function(${cleanParams}) {`;
      }
    );
    result = result.slice(0, startIdx) + transformedBody + result.slice(i);
    implRegex.lastIndex = startIdx + transformedBody.length;
  }
  return result;
}

function transformMatchBlocks(code: string): string {
  let result = code;
  const matchRegex = /\bmatch\s+([^{]+?)\s*\{/g;
  let m: RegExpExecArray | null;
  while ((m = matchRegex.exec(result)) !== null) {
    const expr = m[1].trim();
    const startIdx = m.index;
    const openBraceIdx = m.index + m[0].length - 1;
    let depth = 1;
    let i = openBraceIdx + 1;
    while (i < result.length && depth > 0) {
      if (result[i] === '{') depth++;
      else if (result[i] === '}') depth--;
      i++;
    }
    if (depth !== 0) break;
    const body = result.slice(openBraceIdx + 1, i - 1).trim();
    const arms: string[] = [];
    let armStart = 0;
    let pDepth = 0;
    let bDepth = 0;
    let inStr = false;
    for (let j = 0; j < body.length; j++) {
      const ch = body[j];
      if (ch === '"' && body[j - 1] !== '\\') inStr = !inStr;
      if (inStr) continue;
      if (ch === '(') pDepth++;
      else if (ch === ')') pDepth--;
      else if (ch === '{') bDepth++;
      else if (ch === '}') bDepth--;
      if (ch === ',' && pDepth === 0 && bDepth === 0) {
        const piece = body.slice(armStart, j).trim();
        if (piece) arms.push(piece);
        armStart = j + 1;
      }
    }
    const lastPiece = body.slice(armStart).trim();
    if (lastPiece) arms.push(lastPiece);

    const tmp = '__mval';
    const branches = arms
      .map((arm, idx) => {
        const arrowIdx = arm.indexOf('=>');
        if (arrowIdx === -1) return '';
        const pat = arm.slice(0, arrowIdx).trim();
        let rhs = arm.slice(arrowIdx + 2).trim();
        if (!rhs.startsWith('{')) rhs = `{ ${rhs}; }`;
        const kw = idx === 0 ? 'if' : 'else if';
        if (pat === '_') return idx === 0 ? rhs : `else ${rhs}`;
        const enumBind = pat.match(/^(Some|Ok|Err)\(\s*([A-Za-z_][A-Za-z0-9_]*)\s*\)$/);
        if (enumBind) {
          const [, kind, bindVar] = enumBind;
          const field = kind === 'Err' ? 'error' : 'value';
          const inner = rhs.slice(1, -1);
          return `${kw} (${tmp} && ${tmp}.__kind === '${kind}') { var ${bindVar} = ${tmp}.${field}; ${inner} }`;
        }
        if (pat === 'None') {
          return `${kw} (${tmp} && ${tmp}.__kind === 'None') ${rhs}`;
        }
        return `${kw} (${tmp} === ${pat}) ${rhs}`;
      })
      .filter(Boolean)
      .join(' ');

    const replacement = `((${tmp}) => { ${branches} })(${expr});`;
    result = result.slice(0, startIdx) + replacement + result.slice(i);
    matchRegex.lastIndex = startIdx + replacement.length;
  }
  return result;
}

export function transpileSimpleRustToJs(rustCode: string): string {
  let js = rustCode;

  // Macros: println!(...) and format!(...) and vec![...]
  js = js.replace(/\bprintln!\s*\(/g, '__rustPrintln(');
  js = js.replace(/\bformat!\s*\(/g, '__rustFormat(');
  js = js.replace(/\bvec!\s*\[([^\]]*)\]/g, '[$1]');

  // String::from(...) & Box::new(...)
  js = js.replace(/\bString::from\s*\(/g, 'String(');
  js = js.replace(/\bBox::new\s*\(/g, '(');

  // Convert enum definitions: enum Name { A, B } -> const Name = { A: 'A', B: 'B' };
  js = js.replace(
    /\benum\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([^}]*)\}/g,
    (_m, name: string, body: string) => {
      const variants = body
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
        .map((v) => `${v}: '${name}::${v}'`)
        .join(', ');
      return `const ${name} = { ${variants} };`;
    }
  );

  // Convert trait definitions (remove simple trait signatures so JS doesn't choke)
  js = js.replace(/\btrait\s+[A-Za-z_][A-Za-z0-9_]*\s*\{[^}]*\}/g, '');

  // Convert struct definitions: struct Name { field: Type, ... }
  js = js.replace(
    /\bstruct\s+([A-Za-z_][A-Za-z0-9_]*)(?:<[^>]*>)?\s*\{([^}]*)\}/g,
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

  // Convert impl blocks before standalone fn/struct literal conversions
  js = transformImplBlocks(js);

  // Convert Enum::Variant or Type::assocFn -> Enum.Variant / Type.assocFn
  js = js.replace(/\b([A-Z][A-Za-z0-9_]*)::([A-Za-z_][A-Za-z0-9_]*)/g, '$1.$2');

  // Convert struct literals: Player { name: "Meera", level: 5 } -> new Player({ name: "Meera", level: 5 })
  js = js.replace(/\b([A-Z][A-Za-z0-9_]*)\s*\{([^}]*)\}/g, 'new $1({$2})');

  // Convert fn signatures: fn name<T>(a: i32, b: i32) -> i32 { -> function name(a, b) {
  js = js.replace(
    /\bfn\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*<[^>]*>)?\s*\(([^)]*)\)(?:\s*->\s*[A-Za-z0-9_<>&'\s,]+)?\s*\{/g,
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

  // Convert `match expr { ... }`
  js = transformMatchBlocks(js);

  // Convert `if let Some(x) = expr {` and `if let Ok(x) = expr {`
  js = js.replace(
    /\bif\s+let\s+(Some|Ok)\(\s*([A-Za-z_][A-Za-z0-9_]*)\s*\)\s*=\s*([^{]+)\{/g,
    (_m, kind: string, varName: string, expr: string) =>
      `if (${expr.trim()} && ${expr.trim()}.__kind === '${kind}') { var ${varName} = ${expr.trim()}.value;`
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

  // Tuple destructuring: `let (a, b, c) = expr;` -> `var [a, b, c] = expr;`
  js = js.replace(/\blet\s+(?:mut\s+)?\(([^)]+)\)\s*=/g, 'var [$1] =');
  // Tuple literals on RHS: `= (a, b, c);` -> `= [a, b, c];`
  js = js.replace(/=\s*\(([^()]+,[^()]+)\)\s*;/g, '= [$1];');
  // Tuple indexing: `tup.0` -> `tup[0]`
  js = js.replace(/\b([A-Za-z_][A-Za-z0-9_]*)\.(\d+)\b/g, '$1[$2]');

  // Convert `let mut x: i32 = 5;` and `let x = 5;` using `var` so Rust shadowing works cleanly
  js = js.replace(/\blet\s+mut\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=;]+)?\s*=/g, 'var $1 =');
  js = js.replace(/\blet\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=;]+)?\s*=/g, 'var $1 =');
  js = js.replace(/\bconst\s+([A-Za-z_][A-Za-z0-9_]*)\s*:\s*[^=]+=/g, 'const $1 =');

  // Closures: |x| expr or |a, b| expr -> (x) => expr
  js = js.replace(/\|([A-Za-z_][A-Za-z0-9_,\s]*)\|\s*/g, '($1) => ');

  // Iterators & String helpers
  js = js.replace(/\.iter\(\)/g, '');
  js = js.replace(/\.collect(?:::<[^>]+>)?\(\)/g, '');
  js = js.replace(/\.sum(?:::<[^>]+>)?\(\)/g, '.reduce((a, b) => a + b, 0)');
  js = js.replace(/\.to_string\(\)/g, '');
  js = js.replace(/\.to_owned\(\)/g, '');
  js = js.replace(/\.as_str\(\)/g, '');
  js = js.replace(/\.len\(\)/g, '.length');

  const helpers = `
const __rustFormat = (fmt, ...args) => {
  if (args.length === 0) return String(fmt);
  let i = 0;
  return String(fmt).replace(/\\{:?\\}/g, () => {
    const val = i < args.length ? args[i++] : '';
    return typeof val === 'object' ? JSON.stringify(val) : String(val);
  });
};
const __rustPrintln = (fmt, ...args) => {
  console.log(__rustFormat(fmt, ...args));
};
const Some = (value) => ({
  __kind: 'Some',
  value,
  unwrap() { return value; },
  unwrap_or() { return value; },
  is_some() { return true; },
  is_none() { return false; }
});
const None = {
  __kind: 'None',
  unwrap() { throw new Error('called Option::unwrap() on a None value'); },
  unwrap_or(d) { return d; },
  is_some() { return false; },
  is_none() { return true; }
};
const Ok = (value) => ({
  __kind: 'Ok',
  value,
  unwrap() { return value; },
  unwrap_or() { return value; },
  is_ok() { return true; },
  is_err() { return false; }
});
const Err = (error) => ({
  __kind: 'Err',
  error,
  unwrap() { throw new Error('called Result::unwrap() on an Err value: ' + error); },
  unwrap_or(d) { return d; },
  is_ok() { return false; },
  is_err() { return true; }
});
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
