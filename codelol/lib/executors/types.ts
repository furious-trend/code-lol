export type SupportedLanguage =
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'c'
  | 'cpp'
  | 'java'
  | 'rust'
  | 'sql';

export type ExecutionEngine = 'browser' | 'server';

export type ExecutionStatus = 'loading_engine' | 'running' | 'ready';

export interface SqlTableResult {
  columns: string[];
  values: (string | number | boolean | null)[][];
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  runtimeMs: number;
  engine: ExecutionEngine;
  timedOut?: boolean;
  sqlTables?: SqlTableResult[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
}

export interface TestCaseResult {
  index: number;
  passed: boolean;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  stderr: string;
  runtimeMs: number;
  timedOut?: boolean;
}
