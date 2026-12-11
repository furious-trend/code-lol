// agent-notes: { ctx: "In-browser Lua runner transpiling beginner/intermediate Lua syntax to sandboxed JS", deps: ["./executor"], state: active, last: "antigravity@2026-12-11" }
import { executeSandboxedJs, type ExecutionResult } from './executor';

export function transpileSimpleLuaToJs(luaCode: string): string {
  const lines = luaCode.split('\n');
  const out: string[] = [];

  for (let rawLine of lines) {
    // Strip `--` single-line comments (outside quotes)
    rawLine = rawLine.replace(/--.*$/, '');
    let line = rawLine.trim();
    if (!line) continue;

    // Replace Lua operators & keywords
    line = line
      .replace(/~=/g, '!==')
      .replace(/\band\b/g, '&&')
      .replace(/\bor\b/g, '||')
      .replace(/\bnot\s+/g, '!')
      .replace(/\bnil\b/g, 'null')
      .replace(/\.\./g, '+')
      .replace(/#([A-Za-z_][A-Za-z0-9_]*)/g, '$1.length')
      .replace(/\bprint\s*\(/g, 'console.log(');

    const singleIfMatch = line.match(/^if\s+(.+)\s+then\s+(.+)\s+end$/);
    if (singleIfMatch) {
      out.push(`if (${singleIfMatch[1]}) { ${singleIfMatch[2]} }`);
      continue;
    }
    if (/^end\b/.test(line)) {
      out.push('}');
      continue;
    }
    const retFnMatch = line.match(/^return\s+function\s*\(([^)]*)\)$/);
    if (retFnMatch) {
      out.push(`return function(${retFnMatch[1]}) {`);
      continue;
    }
    if (/^else\b/.test(line)) {
      out.push('} else {');
      continue;
    }
    const elseifMatch = line.match(/^elseif\s+(.+)\s+then$/);
    if (elseifMatch) {
      out.push(`} else if (${elseifMatch[1]}) {`);
      continue;
    }
    const ifMatch = line.match(/^if\s+(.+)\s+then$/);
    if (ifMatch) {
      out.push(`if (${ifMatch[1]}) {`);
      continue;
    }
    const forNumMatch = line.match(/^for\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([^,]+),\s*([^,]+)(?:,\s*(.+))?\s+do$/);
    if (forNumMatch) {
      const [, v, start, stop, step] = forNumMatch;
      const stepExpr = step ? `${v} += (${step})` : `${v}++`;
      out.push(`for (let ${v} = ${start}; ${v} <= ${stop}; ${stepExpr}) {`);
      continue;
    }
    const whileMatch = line.match(/^while\s+(.+)\s+do$/);
    if (whileMatch) {
      out.push(`while (${whileMatch[1]}) {`);
      continue;
    }
    const fnMatch = line.match(/^(?:local\s+)?function\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)$/);
    if (fnMatch) {
      out.push(`function ${fnMatch[1]}(${fnMatch[2]}) {`);
      continue;
    }

    // Convert `local x = ...` -> `let x = ...`
    line = line.replace(/^local\s+/, 'let ');
    // Convert simple Lua array table literals `{10, 20, 30}` -> `[10, 20, 30]`
    line = line.replace(/=\s*\{([^:=}]+)\}/g, '= [$1]');

    out.push(line);
  }

  return out.join('\n');
}

export async function executeBrowserLua(code: string): Promise<ExecutionResult> {
  if (!code || !code.trim()) {
    return { output: '', error: 'No Lua code provided.' };
  }
  try {
    const jsCode = transpileSimpleLuaToJs(code);
    return await executeSandboxedJs(jsCode);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Lua execution failed in browser.';
    return { output: '', error: msg };
  }
}
