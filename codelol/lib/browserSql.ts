// agent-notes: { ctx: "In-browser SQL executor powered by Pyodide SQLite3 with tabular output formatting", deps: ["./browserPython"], state: "active", last: "antigravity@2026-12-10" }
import { executeBrowserPython } from './browserPython';
import type { ExecutionResult } from './executor';

/**
 * Executes a SQL script 100% in-browser using Pyodide's built-in sqlite3 module.
 * Supports multi-statement DDL/DML (CREATE TABLE, INSERT, UPDATE, DELETE, WITH, etc.)
 * and formats SELECT / PRAGMA / EXPLAIN result sets as clean aligned tables.
 */
export async function executeBrowserSql(code: string): Promise<ExecutionResult> {
  const trimmed = (code || '').trim();
  if (!trimmed) {
    return { output: '', error: 'Please write at least one SQL statement before running.' };
  }

  const pyWrapper = `
import sqlite3

sql_script = ${JSON.stringify(trimmed)}

def format_table(headers, rows):
    widths = [len(str(h)) for h in headers]
    str_rows = []
    for row in rows:
        s_row = ["NULL" if v is None else str(v) for v in row]
        for idx, val in enumerate(s_row):
            if len(val) > widths[idx]:
                widths[idx] = len(val)
        str_rows.append(s_row)
    header_line = " | ".join(str(headers[i]).ljust(widths[i]) for i in range(len(headers)))
    sep_line = "-+-".join("-" * widths[i] for i in range(len(headers)))
    out = [header_line, sep_line]
    for s_row in str_rows:
        out.append(" | ".join(s_row[i].ljust(widths[i]) for i in range(len(headers))))
    return "\\n".join(out)

def split_sql_statements(script):
    statements = []
    buf = []
    in_single = False
    in_double = False
    in_line_comment = False
    in_block_comment = False
    i = 0
    n = len(script)
    while i < n:
        ch = script[i]
        nxt = script[i + 1] if i + 1 < n else ""
        if in_line_comment:
            buf.append(ch)
            if ch == "\\n":
                in_line_comment = False
            i += 1
            continue
        if in_block_comment:
            buf.append(ch)
            if ch == "*" and nxt == "/":
                buf.append(nxt)
                in_block_comment = False
                i += 2
                continue
            i += 1
            continue
        if not in_single and not in_double:
            if ch == "-" and nxt == "-":
                buf.append(ch)
                buf.append(nxt)
                in_line_comment = True
                i += 2
                continue
            if ch == "/" and nxt == "*":
                buf.append(ch)
                buf.append(nxt)
                in_block_comment = True
                i += 2
                continue
        if ch == "'" and not in_double:
            if in_single and nxt == "'":
                buf.append("''")
                i += 2
                continue
            in_single = not in_single
        elif ch == '"' and not in_single:
            in_double = not in_double
        if ch == ";" and not in_single and not in_double:
            buf.append(ch)
            candidate = "".join(buf)
            if sqlite3.complete_statement(candidate):
                stmt = candidate.strip()
                if stmt:
                    statements.append(stmt)
                buf = []
        else:
            buf.append(ch)
        i += 1
    tail = "".join(buf).strip()
    if tail:
        statements.append(tail)
    return statements

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
outputs = []
total_changes_before = 0

try:
    stmts = split_sql_statements(sql_script)
    for stmt in stmts:
        # Skip comment-only blocks
        stripped_lines = [ln.strip() for ln in stmt.splitlines() if ln.strip() and not ln.strip().startswith("--")]
        if not stripped_lines:
            continue
        cur.execute(stmt)
        if cur.description is not None:
            headers = [d[0] for d in cur.description]
            rows = cur.fetchall()
            if rows:
                outputs.append(format_table(headers, rows))
            else:
                outputs.append(" | ".join(headers) + "\\n(0 rows)")
    if not outputs:
        outputs.append(f"Query executed successfully ({conn.total_changes} row(s) affected).")
    print("\\n\\n".join(outputs))
finally:
    conn.close()
`;

  return executeBrowserPython(pyWrapper);
}
