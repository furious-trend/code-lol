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

  // Convert const (...) blocks with optional iota
  js = js.replace(/\bconst\s*\(([\s\S]*?)\)/g, (_m, body: string) => {
    let iota = 0;
    const lines = body
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('//'));
    let prevExpr = 'iota';
    return lines
      .map((line) => {
        const eqIdx = line.indexOf('=');
        if (eqIdx === -1) {
          const name = line.split(/\s+/)[0];
          const expr = prevExpr.replace(/\biota\b/g, String(iota));
          iota++;
          return `const ${name} = ${expr};`;
        }
        const lhs = line.slice(0, eqIdx).trim().split(/\s+/)[0];
        const rhs = line.slice(eqIdx + 1).trim();
        prevExpr = rhs;
        const expr = rhs.replace(/\biota\b/g, String(iota));
        iota++;
        return `const ${lhs} = ${expr};`;
      })
      .join('\n');
  });
  js = js.replace(/\bconst\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+[A-Za-z0-9_\[\]]+)?\s*=\s*/g, 'const $1 = ');

  // Convert struct definitions: type Name struct { field Type ... } -> function Name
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

  // Convert map literals: map[string]int{"a": 1} -> ({"a": 1})
  js = js.replace(/\bmap\[[^\]]+\][A-Za-z0-9_\[\]*]+\s*\{([^}]*)\}/g, '({$1})');

  // Convert struct literals: Person{Name: "Asha", Age: 22} -> new Person({Name: "Asha", Age: 22})
  js = js.replace(/\b([A-Z][A-Za-z0-9_]*)\s*\{([^}]*)\}/g, 'new $1({$2})');

  // Convert slice & array literals: []int{1, 2, 3} or [3]int{1, 2, 3} -> [1, 2, 3]
  js = js.replace(/\[\d*\]\s*[A-Za-z_][A-Za-z0-9_]*\s*\{([^}]*)\}/g, '[$1]');

  // Convert receiver methods: func (r Rect) Area() int { -> Rect.prototype.Area = function() { const r = this;
  js = js.replace(
    /\bfunc\s+\(\s*([A-Za-z_][A-Za-z0-9_]*)\s+\*?([A-Za-z_][A-Za-z0-9_]*)\s*\)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)(?:\s*(?:\([^)]*\)|[A-Za-z0-9_\[\]*]+))?\s*\{/g,
    (_m, recv: string, typeName: string, methodName: string, params: string) => {
      const cleanParams = params
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => (p.includes('...') ? `...${p.split(/\s+/)[0]}` : p.split(/\s+/)[0]))
        .join(', ');
      return `${typeName}.prototype.${methodName} = function(${cleanParams}) { const ${recv} = this;`;
    }
  );

  // Convert func signatures: func name(a int, b int) int { -> function name(a, b) {
  js = js.replace(
    /\bfunc\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)(?:\s*(?:\([^)]*\)|[A-Za-z0-9_\[\]*]+))?\s*\{/g,
    (_m, fnName: string, params: string) => {
      const cleanParams = params
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => (p.includes('...') ? `...${p.split(/\s+/)[0]}` : p.split(/\s+/)[0]))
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

  // Convert Go `switch cond {` -> `switch (cond) {` and add break between cases
  js = js.replace(/\bswitch\s+([^{]+)\{/g, 'switch ($1) {');
  js = js.replace(
    /switch\s*\([^)]*\)\s*\{([\s\S]*?)\n\s*\}/g,
    (full, inner: string) => {
      let seenCase = false;
      const updated = inner.replace(/^(\s*)(case\s+[^:]+:|default\s*:)/gm, (m, indent: string, label: string) => {
        if (!seenCase) {
          seenCase = true;
          return `${indent}${label}`;
        }
        return `${indent}break;\n${indent}${label}`;
      });
      return full.replace(inner, updated);
    }
  );

  // Convert Go `if cond {` -> `if (cond) {` and `} else if cond {`
  js = js.replace(/\belse\s+if\s+([^{]+)\{/g, 'else if ($1) {');
  js = js.replace(/\bif\s+([^{]+)\{/g, 'if ($1) {');

  // Convert map lookup `val, ok := m[key]`
  js = js.replace(
    /\b([A-Za-z_][A-Za-z0-9_]*)\s*,\s*([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*([A-Za-z_][A-Za-z0-9_]*)\[([^\]]+)\]/g,
    'let $1 = $3[$4]; let $2 = ($4 in $3);'
  );

  // Convert multi-variable short declarations `a, b := expr` -> `let [a, b] = expr`
  js = js.replace(
    /\b([A-Za-z_][A-Za-z0-9_]*)\s*,\s*([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*/g,
    'let [$1, $2] = '
  );

  // Convert multi-value returns `return a, b` -> `return [a, b]`
  js = js.replace(/^\s*return\s+([^,\n;]+),\s*([^\n;]+);?\s*$/gm, '  return [$1, $2];');

  // Convert short variable declarations `x := expr` -> `let x = expr`
  js = js.replace(/\b([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*/g, 'let $1 = ');

  // Convert `var x Type = expr` -> `let x = expr` and `var x Type` -> zero value
  js = js.replace(/\bvar\s+([A-Za-z_][A-Za-z0-9_]*)\s+[A-Za-z0-9_\[\]]+\s*=/g, 'let $1 =');
  js = js.replace(/\bvar\s+([A-Za-z_][A-Za-z0-9_]*)\s+(int|float64|float32)\b/g, 'let $1 = 0');
  js = js.replace(/\bvar\s+([A-Za-z_][A-Za-z0-9_]*)\s+string\b/g, 'let $1 = ""');
  js = js.replace(/\bvar\s+([A-Za-z_][A-Za-z0-9_]*)\s+bool\b/g, 'let $1 = false');
  js = js.replace(/\bvar\s+([A-Za-z_][A-Za-z0-9_]*)\s+[A-Za-z0-9_\[\]]+/g, 'let $1');

  // Convert len(x), append(arr, val), delete(m, k), and nil
  js = js.replace(/\blen\s*\(([^)]+)\)/g, '($1).length');
  js = js.replace(/\bappend\s*\(([^,]+),\s*([^)]+)\)/g, '[...($1), $2]');
  js = js.replace(/\bdelete\s*\(([^,]+),\s*([^)]+)\)/g, 'delete ($1)[$2]');
  js = js.replace(/\bnil\b/g, 'null');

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
