// agent-notes: { ctx: "In-browser Rust runner transpiling beginner/intermediate Rust syntax to sandboxed JS", deps: ["./executor"], state: active, last: "antigravity@2026-12-11" }
import { executeSandboxedJs, type ExecutionResult } from './executor';

function transformModBlocks(code: string): string {
  let result = code;
  const modRegex = /\bmod\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{/g;
  let m: RegExpExecArray | null;
  while ((m = modRegex.exec(result)) !== null) {
    const modName = m[1];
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
    const body = result.slice(openBraceIdx + 1, i - 1);
    const fnNames: string[] = [];
    const fnMatches = body.matchAll(/\bfn\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(/g);
    for (const fm of fnMatches) {
      fnNames.push(fm[1]);
    }
    const replacement = `const ${modName} = (() => {\n${body}\nreturn { ${fnNames.join(', ')} };\n})();`;
    result = result.slice(0, startIdx) + replacement + result.slice(i);
    modRegex.lastIndex = startIdx + replacement.length;
  }
  return result;
}

function transformImplBlocks(code: string): string {
  let result = code;
  const implRegex = /\bimpl(?:\s*<[^>]+>)?\s+([A-Za-z_][A-Za-z0-9_]*)(?:<[^>]+>)?\s*(?:for\s+([A-Za-z_][A-Za-z0-9_]*)(?:<[^>]+>)?\s*)?\{/g;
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

  // Strip Rust attributes (#[derive(...)], #[test], etc.), `use ...;`, and doc comments
  js = js.replace(/^\s*#\[[^\]]+\]\s*$/gm, '');
  js = js.replace(/^\s*use\s+[^;]+;\s*$/gm, '');
  js = js.replace(/\/\/\/.*$/gm, '');

  // Strip `pub ` visibility modifiers
  js = js.replace(/\bpub\s+/g, '');

  // Strip `unsafe {` -> `{`
  js = js.replace(/\bunsafe\s*\{/g, '{');

  // Strip `macro_rules! name { ... }` blocks (simple 1-level or 2-level braces)
  js = js.replace(/\bmacro_rules!\s+[A-Za-z_][A-Za-z0-9_]*\s*\{[\s\S]*?\n\}/g, '');

  // Convert `mod name { ... }` before other transforms
  js = transformModBlocks(js);

  // Macros: println!(...), format!(...), panic!(...), assert_eq!(...), assert!(...), vec![...]
  js = js.replace(/\bprintln!\s*\(/g, '__rustPrintln(');
  js = js.replace(/\bformat!\s*\(/g, '__rustFormat(');
  js = js.replace(/\bpanic!\s*\(/g, '__rustPanic(');
  js = js.replace(/\bassert_eq!\s*\(/g, '__rustAssertEq(');
  js = js.replace(/\bassert!\s*\(/g, '__rustAssert(');
  js = js.replace(/\bvec!\s*\[([^\]]*)\]/g, '[$1]');

  // String::from(...), String::new(), Box::new(...), Rc::new(...), RefCell::new(...), Arc::new(...), Mutex::new(...)
  js = js.replace(/\bString::from\s*\(/g, 'String(');
  js = js.replace(/\bString::new\s*\(\s*\)/g, '""');
  js = js.replace(/\bVec::new\s*\(\s*\)/g, '[]');
  js = js.replace(/\bHashMap::new\s*\(\s*\)/g, 'new __RustMap()');
  js = js.replace(/\bHashSet::new\s*\(\s*\)/g, 'new __RustSet()');
  js = js.replace(/\bBox::new\s*\(/g, '(');
  js = js.replace(/\bRc::new\s*\(/g, '__rustRc(');
  js = js.replace(/\bRefCell::new\s*\(/g, '__rustCell(');
  js = js.replace(/\bArc::new\s*\(/g, '__rustArc(');
  js = js.replace(/\bMutex::new\s*\(/g, '__rustMutex(');
  js = js.replace(/\b(?:std::)?thread::spawn\s*\(/g, '__rustSpawn(');
  js = js.replace(/\b(?:std::sync::)?mpsc::channel\s*\(\s*\)/g, '__rustChannel()');

  // Strip lifetimes like <'a>, &'a str -> &str
  js = js.replace(/<'[a-z_]+>/g, '');
  js = js.replace(/&'[a-z_]+\s+/g, '&');

  // Convert enum definitions: enum Name { A, B } -> const Name = { A: 'Name::A', B: 'Name::B' };
  js = js.replace(
    /\benum\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([^}]*)\}/g,
    (_m, name: string, body: string) => {
      const variants = body
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
        .map((v) => {
          const vName = v.split('(')[0].split('{')[0].trim();
          return `${vName}: '${name}::${vName}'`;
        })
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
  // Convert lowercase mod::fn -> mod.fn
  js = js.replace(/\b([a-z_][A-Za-z0-9_]*)::([A-Za-z_][A-Za-z0-9_]*)/g, '$1.$2');

  // Convert fn signatures BEFORE struct literals so `-> String {` is not mistaken for `String { ... }`
  // Also strip nested `fn(...)` type annotations inside parameters before splitting on `,`
  js = js.replace(
    /\b(async\s+)?fn\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*<[^>]*>)?\s*\(((?:[^)(]+|\([^)(]*\))*)\)(?:\s*->\s*[^{]+)?\s*\{/g,
    (_m, asyncKw: string | undefined, fnName: string, params: string) => {
      const cleanedParamTypes = params.replace(/:\s*fn\([^)]*\)(?:\s*->\s*[^,]+)?/g, '');
      const cleanParams = cleanedParamTypes
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => p.replace(/^mut\s+/, '').split(':')[0].trim())
        .join(', ');
      return `${asyncKw ? 'async ' : ''}function ${fnName}(${cleanParams}) {`;
    }
  );

  // Convert struct literals: Player { name: "Meera", level: 5 } -> new Player({ name: "Meera", level: 5 })
  // Require at least one `field: value` inside `{}` so `"Edition {}"` inside strings is never matched
  js = js.replace(/\b([A-Z][A-Za-z0-9_]*)\s*\{([^{}]*:[^{}]*)\}/g, 'new $1({$2})');

  // Convert `match expr { ... }`
  js = transformMatchBlocks(js);

  // Convert `if let Some(x) = expr {` and `if let Ok(x) = expr {`
  js = js.replace(
    /\bif\s+let\s+(Some|Ok)\(\s*([A-Za-z_][A-Za-z0-9_]*)\s*\)\s*=\s*([^{]+)\{/g,
    (_m, kind: string, varName: string, expr: string) =>
      `if (${expr.trim()} && ${expr.trim()}.__kind === '${kind}') { var ${varName} = ${expr.trim()}.value;`
  );

  // Convert `let x = if cond { a } else { b };`
  js = js.replace(
    /\blet\s+(?:mut\s+)?([A-Za-z_][A-Za-z0-9_]*)(?:\s*:\s*[^=]+)?\s*=\s*if\s+([^{]+)\{\s*([^}]+?)\s*\}\s*else\s*\{\s*([^}]+?)\s*\}\s*;/g,
    'var $1 = ($2) ? ($3) : ($4);'
  );

  // Convert `for (k, v) in map {`
  js = js.replace(
    /\bfor\s+\(\s*([A-Za-z_][A-Za-z0-9_]*)\s*,\s*([A-Za-z_][A-Za-z0-9_]*)\s*\)\s+in\s+([^{]+)\{/g,
    'for (let [$1, $2] of $3) {'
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
    /\bfor\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([A-Za-z0-9_.()]+)(?:\.iter\(\))?\s*\{/g,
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

  // Word frequency idiom: `*map.entry(k).or_insert(0) += 1;`
  js = js.replace(
    /\*([A-Za-z_][A-Za-z0-9_]*)\.entry\(([^)]+)\)\.or_insert\(([^)]+)\)\s*\+=\s*([^;]+);/g,
    '$1.__entryAdd($2, $3, $4);'
  );

  // `s.push_str(x);` -> `s += x;`
  js = js.replace(/\b([A-Za-z_][A-Za-z0-9_]*)\.push_str\(([^)]+)\);/g, '$1 += $2;');

  // Array/String slicing: `&nums[1..3]` -> `nums.slice(1, 3)`
  js = js.replace(/&?([A-Za-z_][A-Za-z0-9_]*)\[([^.\]]+)\.\.([^\]]+)\]/g, '$1.slice($2, $3)');

  // Type casting BEFORE raw pointer `*ptr` deref so `as *const i32` is not mangled into `as const i32`
  js = js.replace(/\s+as\s+\*(?:const|mut)\s+[A-Za-z0-9_]+/g, '');
  js = js.replace(/\s+as\s+(?:i8|i16|i32|i64|i128|isize|u8|u16|u32|u64|u128|usize|f32|f64|bool|char)\b/g, '');

  // Strip `&mut ` and `&` borrow prefixes before identifiers (not `&&`)
  js = js.replace(/&mut\s+/g, '');
  js = js.replace(/(^|[^&])&([A-Za-z_])/g, '$1$2');

  // Strip raw pointer deref `*ptr` when preceded by space/paren/comma
  js = js.replace(/([,(=\s])\*([A-Za-z_][A-Za-z0-9_]*)/g, '$1$2');

  // Convert `let mut x: i32 = 5;` and `let x = 5;` using `var` so Rust shadowing works cleanly (support `[T; N]` array annotations)
  js = js.replace(/\blet\s+mut\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*:\s*(?:\[[^\]]+\]|[^=;]+))?\s*=/g, 'var $1 =');
  js = js.replace(/\blet\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*:\s*(?:\[[^\]]+\]|[^=;]+))?\s*=/g, 'var $1 =');
  js = js.replace(/\bconst\s+([A-Za-z_][A-Za-z0-9_]*)\s*:\s*[^=]+=/g, 'const $1 =');

  // Closures: `|| expr` and `|x| expr` -> `() => expr` / `(x) => expr`
  js = js.replace(/\|\|\s*/g, '() => ');
  js = js.replace(/\|([A-Za-z_][A-Za-z0-9_,\s]*)\|\s*/g, '($1) => ');

  // Collection & String helpers
  js = js.replace(/([A-Za-z_][A-Za-z0-9_]*)\.get\(([^)]+)\)/g, '__rustGet($1, $2)');
  js = js.replace(/\.iter\(\)/g, '');
  js = js.replace(/\.enumerate\(\)/g, '.map((v, i) => [i, v])');
  js = js.replace(/\.zip\(([^)]+)\)/g, '.map((v, i) => [v, $1[i]])');
  js = js.replace(/\.fold\(\s*([^,]+)\s*,\s*(\([^)]*\)\s*=>\s*[^)]+)\)/g, '.reduce($2, $1)');
  js = js.replace(/\.chars\(\)/g, '.split("")');
  js = js.replace(/\.bytes\(\)/g, '.split("").map((c) => c.charCodeAt(0))');
  js = js.replace(/\.collect(?:::<[^>]+>)?\(\)/g, '');
  js = js.replace(/\.sum(?:::<[^>]+>)?\(\)/g, '.reduce((a, b) => a + b, 0)');
  js = js.replace(/\.count\(\)/g, '.length');
  js = js.replace(/\.contains\(/g, '.includes(');
  js = js.replace(/\.is_empty\(\)/g, '.length === 0');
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
    if (val && typeof val === 'object' && '__val' in val) return String(val.__val);
    return typeof val === 'object' ? JSON.stringify(val) : String(val);
  });
};
const __rustPrintln = (fmt, ...args) => {
  console.log(__rustFormat(fmt, ...args));
};
const __rustPanic = (msg) => {
  throw new Error('panic: ' + msg);
};
const __rustAssert = (cond) => {
  if (!cond) throw new Error('assertion failed');
};
const __rustAssertEq = (a, b) => {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error('assertion failed: ' + JSON.stringify(a) + ' != ' + JSON.stringify(b));
  }
};
const Some = (value) => ({
  __kind: 'Some',
  value,
  unwrap() { return value; },
  expect() { return value; },
  unwrap_or() { return value; },
  is_some() { return true; },
  is_none() { return false; }
});
const None = {
  __kind: 'None',
  unwrap() { throw new Error('called Option::unwrap() on a None value'); },
  expect(msg) { throw new Error(msg); },
  unwrap_or(d) { return d; },
  is_some() { return false; },
  is_none() { return true; }
};
const Ok = (value) => ({
  __kind: 'Ok',
  value,
  unwrap() { return value; },
  expect() { return value; },
  unwrap_or() { return value; },
  is_ok() { return true; },
  is_err() { return false; }
});
const Err = (error) => ({
  __kind: 'Err',
  error,
  unwrap() { throw new Error('called Result::unwrap() on an Err value: ' + error); },
  expect(msg) { throw new Error(msg + ': ' + error); },
  unwrap_or(d) { return d; },
  is_ok() { return false; },
  is_err() { return true; }
});
const __rustGet = (col, key) => {
  if (col instanceof __RustMap) return col.get(key);
  if (Array.isArray(col)) return key >= 0 && key < col.length ? Some(col[key]) : None;
  return None;
};
class __RustMap {
  constructor() { this._m = new Map(); }
  insert(k, v) { this._m.set(k, v); }
  get(k) { return this._m.has(k) ? Some(this._m.get(k)) : None; }
  contains_key(k) { return this._m.has(k); }
  entry(k) {
    return {
      or_insert: (def) => {
        if (!this._m.has(k)) this._m.set(k, def);
        return this._m.get(k);
      }
    };
  }
  __entryAdd(k, def, delta) {
    if (!this._m.has(k)) this._m.set(k, def);
    this._m.set(k, this._m.get(k) + delta);
  }
  get length() { return this._m.size; }
  [Symbol.iterator]() { return this._m.entries(); }
}
class __RustSet {
  constructor() { this._s = new Set(); }
  insert(v) { const had = this._s.has(v); this._s.add(v); return !had; }
  includes(v) { return this._s.has(v); }
  remove(v) { return this._s.delete(v); }
  get length() { return this._s.size; }
  [Symbol.iterator]() { return this._s.values(); }
}
const __rustRc = (val) => ({
  __val: val,
  clone() { return this; }
});
const __rustCell = (val) => ({
  __val: val,
  borrow() { return this.__val; },
  borrow_mut() { return this.__val; }
});
const __rustArc = (val) => ({
  __val: val,
  clone() { return this; },
  lock() { return typeof val?.lock === 'function' ? val.lock() : Ok(this.__val); }
});
const __rustMutex = (val) => ({
  __val: val,
  lock() { return Ok(this.__val); }
});
const __rustSpawn = (fn) => ({
  join() { fn(); return Ok(undefined); }
});
const __rustChannel = () => {
  const q = [];
  return [
    { send(v) { q.push(v); return Ok(undefined); } },
    { recv() { return q.length ? Ok(q.shift()) : Err('empty'); } }
  ];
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
