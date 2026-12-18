import type { ExecutionResult, ExecutionStatus, SqlTableResult } from './types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cachedSqlFactory: any = null;

async function getSqlFactory(
  onStatusChange?: (status: ExecutionStatus) => void
) {
  if (cachedSqlFactory) return cachedSqlFactory;
  onStatusChange?.('loading_engine');
  const mod = await import('sql.js');
  const initSqlJs = typeof mod.default === 'function' ? mod.default : (mod as unknown as typeof mod.default);
  cachedSqlFactory = await initSqlJs({
    locateFile: () => '/sql-wasm.wasm',
  });
  onStatusChange?.('ready');
  return cachedSqlFactory;
}

function formatTableAsText(table: SqlTableResult): string {
  if (!table.values.length) return '';
  if (table.columns.length === 1) {
    return table.values.map((r) => String(r[0] ?? 'NULL')).join('\n');
  }
  return table.values
    .map((row) => row.map((cell) => String(cell ?? 'NULL')).join(' | '))
    .join('\n');
}

export async function executeSqlInBrowser(
  code: string,
  _stdin: string = '',
  onStatusChange?: (status: ExecutionStatus) => void
): Promise<ExecutionResult> {
  const t0 = performance.now();

  try {
    const SQL = await getSqlFactory(onStatusChange);
    onStatusChange?.('running');
    const db = new SQL.Database();
    try {
      const results = db.exec(code) as Array<{
        columns: string[];
        values: (string | number | boolean | null)[][];
      }>;
      const sqlTables: SqlTableResult[] = results.map((r) => ({
        columns: r.columns,
        values: r.values,
      }));
      const lastTable = sqlTables[sqlTables.length - 1];
      const stdout = lastTable
        ? formatTableAsText(lastTable)
        : 'Query executed successfully.';

      return {
        stdout,
        stderr: '',
        exitCode: 0,
        runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
        engine: 'browser',
        sqlTables,
      };
    } finally {
      db.close();
    }
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'SQLite execution failed.';
    return {
      stdout: '',
      stderr: message,
      exitCode: 1,
      runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
      engine: 'browser',
    };
  }
}
