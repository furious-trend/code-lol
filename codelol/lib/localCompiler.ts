// agent-notes: { ctx: "Self-hosted server-side compiler/runner for Python, C, C++, and Java using isolated temp directories", deps: ["node:child_process", "node:fs/promises", "node:os", "node:path"], state: "active", last: "antigravity@2026-12-09" }
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

export interface AssertionItem {
  id: string;
  code: string;
}

export interface LocalCompileResult {
  output: string;
  error: string;
  verificationResults?: Array<{ id: string; passed: boolean; error?: string }>;
  timedOut?: boolean;
}

const COMPILE_TIMEOUT_MS = 10_000;
const RUN_TIMEOUT_MS = 5_000;
const MAX_BUFFER_BYTES = 1024 * 1024; // 1MB

function execFileAsync(
  command: string,
  args: string[],
  options: { cwd: string; timeout: number; env?: NodeJS.ProcessEnv }
): Promise<{ stdout: string; stderr: string; code: number; killed?: boolean; notFound?: boolean }> {
  return new Promise((resolve) => {
    execFile(
      command,
      args,
      {
        cwd: options.cwd,
        timeout: options.timeout,
        maxBuffer: MAX_BUFFER_BYTES,
        windowsHide: true,
        env: options.env ?? process.env,
      },
      (err, stdout, stderr) => {
        if (!err) {
          resolve({ stdout: stdout ?? '', stderr: stderr ?? '', code: 0 });
          return;
        }
        const anyErr = err as NodeJS.ErrnoException & { killed?: boolean; signal?: string; code?: number | string };
        if (anyErr.code === 'ENOENT') {
          resolve({ stdout: stdout ?? '', stderr: stderr ?? '', code: 127, notFound: true });
          return;
        }
        if (anyErr.killed || anyErr.signal === 'SIGTERM') {
          resolve({ stdout: stdout ?? '', stderr: stderr ?? '', code: 124, killed: true });
          return;
        }
        const exitCode = typeof anyErr.code === 'number' ? anyErr.code : 1;
        resolve({
          stdout: stdout ?? '',
          stderr: stderr || anyErr.message || 'Execution failed',
          code: exitCode,
        });
      }
    );
  });
}

function normalizeLanguage(language: string): 'python' | 'c' | 'cpp' | 'java' | null {
  const norm = language.toLowerCase();
  if (norm === 'python' || norm === 'python-3.14' || norm === 'py') return 'python';
  if (norm === 'c' || norm === 'gcc-15') return 'c';
  if (norm === 'cpp' || norm === 'c++' || norm === 'g++-15') return 'cpp';
  if (norm === 'java' || norm === 'openjdk-25') return 'java';
  return null;
}

function extractJavaClassName(code: string): string {
  const match = code.match(/public\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  return match ? match[1] : 'Main';
}

export async function runLocalCompiler(
  language: string,
  code: string,
  assertions?: AssertionItem[]
): Promise<LocalCompileResult> {
  const lang = normalizeLanguage(language);
  if (!lang) {
    return { output: '', error: `Language '${language}' is not supported.` };
  }

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'codelol-run-'));
  const isWin = process.platform === 'win32';

  try {
    if (lang === 'python') {
      let finalCode = code;
      if (assertions && Array.isArray(assertions) && assertions.length > 0) {
        finalCode += `\n\nprint("___VERIFICATION_START___")\nimport json\n__vr = []\n`;
        for (const a of assertions) {
          finalCode += `try:\n    __vr.append({"id": ${JSON.stringify(a.id)}, "passed": bool(${a.code})})\nexcept Exception as e:\n    __vr.append({"id": ${JSON.stringify(a.id)}, "passed": False, "error": str(e)})\n`;
        }
        finalCode += `print(json.dumps(__vr))\nprint("___VERIFICATION_END___")\n`;
      }

      const scriptPath = path.join(tmpDir, 'main.py');
      await fs.writeFile(scriptPath, finalCode, 'utf8');

      const pyEnv = { ...process.env, PYTHONIOENCODING: 'utf-8' };
      let res = await execFileAsync('python', [scriptPath], {
        cwd: tmpDir,
        timeout: RUN_TIMEOUT_MS,
        env: pyEnv,
      });

      if (res.notFound) {
        res = await execFileAsync('python3', [scriptPath], {
          cwd: tmpDir,
          timeout: RUN_TIMEOUT_MS,
          env: pyEnv,
        });
      }

      if (res.notFound) {
        return { output: '', error: 'Python runtime is not installed on this server.' };
      }
      if (res.killed) {
        return { output: '', error: 'Compilation timed out. Try simpler code.', timedOut: true };
      }

      let output = res.stdout || '';
      let verificationResults: Array<{ id: string; passed: boolean; error?: string }> = [];

      if (output.includes('___VERIFICATION_START___') && output.includes('___VERIFICATION_END___')) {
        const parts = output.split('___VERIFICATION_START___');
        const rawCodeOutput = parts[0];
        const verifPart = parts[1].split('___VERIFICATION_END___')[0];
        try {
          verificationResults = JSON.parse(verifPart.trim());
        } catch {
          // Ignore malformed verification JSON
        }
        output = rawCodeOutput.replace(/\r?\n$/, '');
      }

      if (res.code !== 0) {
        return { output, error: res.stderr || 'Python execution failed.', verificationResults };
      }

      return { output, error: res.stderr || '', verificationResults };
    }

    if (lang === 'c' || lang === 'cpp') {
      const srcName = lang === 'c' ? 'main.c' : 'main.cpp';
      const compilerCmd = lang === 'c' ? 'gcc' : 'g++';
      const srcPath = path.join(tmpDir, srcName);
      const binPath = path.join(tmpDir, isWin ? 'main.exe' : 'main');

      await fs.writeFile(srcPath, code, 'utf8');

      const compileArgs = lang === 'cpp' ? [srcPath, '-std=c++17', '-o', binPath] : [srcPath, '-o', binPath];
      const compileRes = await execFileAsync(compilerCmd, compileArgs, {
        cwd: tmpDir,
        timeout: COMPILE_TIMEOUT_MS,
      });

      if (compileRes.notFound) {
        return { output: '', error: `${compilerCmd.toUpperCase()} compiler is not installed on this server.` };
      }
      if (compileRes.killed) {
        return { output: '', error: 'Compilation timed out. Try simpler code.', timedOut: true };
      }
      if (compileRes.code !== 0) {
        return { output: '', error: compileRes.stderr || compileRes.stdout || 'Compilation failed.' };
      }

      const runRes = await execFileAsync(binPath, [], {
        cwd: tmpDir,
        timeout: RUN_TIMEOUT_MS,
      });

      if (runRes.killed) {
        return { output: runRes.stdout || '', error: 'Execution timed out. Check for infinite loops.', timedOut: true };
      }
      if (runRes.code !== 0) {
        return { output: runRes.stdout || '', error: runRes.stderr || `Program exited with code ${runRes.code}` };
      }

      return { output: runRes.stdout || '', error: runRes.stderr || '' };
    }

    // Java
    const className = extractJavaClassName(code);
    const javaPath = path.join(tmpDir, `${className}.java`);
    await fs.writeFile(javaPath, code, 'utf8');

    const compileRes = await execFileAsync('javac', [javaPath], {
      cwd: tmpDir,
      timeout: COMPILE_TIMEOUT_MS,
    });

    if (compileRes.notFound) {
      return { output: '', error: 'Java compiler (javac) is not installed on this server.' };
    }
    if (compileRes.killed) {
      return { output: '', error: 'Compilation timed out. Try simpler code.', timedOut: true };
    }
    if (compileRes.code !== 0) {
      return { output: '', error: compileRes.stderr || compileRes.stdout || 'Java compilation failed.' };
    }

    const runRes = await execFileAsync('java', ['-cp', tmpDir, className], {
      cwd: tmpDir,
      timeout: RUN_TIMEOUT_MS,
    });

    if (runRes.notFound) {
      return { output: '', error: 'Java runtime (java) is not installed on this server.' };
    }
    if (runRes.killed) {
      return { output: runRes.stdout || '', error: 'Execution timed out. Check for infinite loops.', timedOut: true };
    }
    if (runRes.code !== 0) {
      return { output: runRes.stdout || '', error: runRes.stderr || `Program exited with code ${runRes.code}` };
    }

    return { output: runRes.stdout || '', error: runRes.stderr || '' };
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}
