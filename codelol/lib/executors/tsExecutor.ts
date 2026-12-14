import type { ExecutionResult } from './types';
import { executeJsInBrowser } from './jsExecutor';

export async function executeTsInBrowser(
  code: string,
  stdin: string = ''
): Promise<ExecutionResult> {
  const t0 = performance.now();
  const ts = await import('typescript');

  const transpiled = ts.transpileModule(code, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.None,
      strict: false,
    },
    reportDiagnostics: true,
  });

  const diagnostics = transpiled.diagnostics || [];
  const errors = diagnostics.filter(
    (d) => d.category === ts.DiagnosticCategory.Error
  );

  if (errors.length > 0) {
    const formatted = errors
      .map((d) => {
        const msg = ts.flattenDiagnosticMessageText(d.messageText, '\n');
        if (d.file && typeof d.start === 'number') {
          const pos = d.file.getLineAndCharacterOfPosition(d.start);
          return `${pos.line + 1}:${pos.character + 1} - ${msg}`;
        }
        return msg;
      })
      .join('\n');

    return {
      stdout: '',
      stderr: formatted,
      exitCode: 1,
      runtimeMs: Math.max(1, Math.round(performance.now() - t0)),
      engine: 'browser',
    };
  }

  return executeJsInBrowser(transpiled.outputText, stdin);
}
