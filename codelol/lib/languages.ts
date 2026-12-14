import type { ExecutionEngine, SupportedLanguage } from './executors/types';

export interface LanguageConfig {
  id: SupportedLanguage;
  label: string;
  monacoId: string;
  fileName: string;
  engine: ExecutionEngine;
  supportsDsa: boolean;
  defaultStarterCode: string;
}

export const LANGUAGES: Record<SupportedLanguage, LanguageConfig> = {
  python: {
    id: 'python',
    label: 'Python',
    monacoId: 'python',
    fileName: 'main.py',
    engine: 'browser',
    supportsDsa: true,
    defaultStarterCode: `import sys

def solve():
    data = sys.stdin.read().split()
    print("Hello, CodeLOL!")

if __name__ == "__main__":
    solve()
`,
  },
  javascript: {
    id: 'javascript',
    label: 'JavaScript',
    monacoId: 'javascript',
    fileName: 'main.js',
    engine: 'browser',
    supportsDsa: true,
    defaultStarterCode: `// \`input\` (string) and \`lines\` (string[]) are pre-injected from stdin
function solve() {
  console.log("Hello, CodeLOL!");
}

solve();
`,
  },
  typescript: {
    id: 'typescript',
    label: 'TypeScript',
    monacoId: 'typescript',
    fileName: 'main.ts',
    engine: 'browser',
    supportsDsa: true,
    defaultStarterCode: `declare const input: string;
declare const lines: string[];

function solve(): void {
  const greeting: string = "Hello, CodeLOL!";
  console.log(greeting);
}

solve();
`,
  },
  c: {
    id: 'c',
    label: 'C',
    monacoId: 'c',
    fileName: 'main.c',
    engine: 'server',
    supportsDsa: true,
    defaultStarterCode: `#include <stdio.h>

int main() {
    printf("Hello, CodeLOL!\\n");
    return 0;
}
`,
  },
  cpp: {
    id: 'cpp',
    label: 'C++',
    monacoId: 'cpp',
    fileName: 'main.cpp',
    engine: 'server',
    supportsDsa: true,
    defaultStarterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cout << "Hello, CodeLOL!\\n";
    return 0;
}
`,
  },
  java: {
    id: 'java',
    label: 'Java',
    monacoId: 'java',
    fileName: 'Main.java',
    engine: 'server',
    supportsDsa: true,
    defaultStarterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Hello, CodeLOL!");
    }
}
`,
  },
  rust: {
    id: 'rust',
    label: 'Rust',
    monacoId: 'rust',
    fileName: 'main.rs',
    engine: 'server',
    supportsDsa: true,
    defaultStarterCode: `use std::io::{self, Read};

fn main() {
    let mut input = String::new();
    let _ = io::stdin().read_to_string(&mut input);
    println!("Hello, CodeLOL!");
}
`,
  },
  sql: {
    id: 'sql',
    label: 'SQL',
    monacoId: 'sql',
    fileName: 'query.sql',
    engine: 'browser',
    supportsDsa: false,
    defaultStarterCode: `CREATE TABLE coders (id INT, name TEXT, xp INT);
INSERT INTO coders VALUES (1, 'Shafiq', 1200), (2, 'Aarav', 950);
SELECT name, xp FROM coders ORDER BY xp DESC;
`,
  },
};

export const LANGUAGE_LIST: LanguageConfig[] = Object.values(LANGUAGES);
export const DSA_LANGUAGE_LIST: LanguageConfig[] = LANGUAGE_LIST.filter((l) => l.supportsDsa);

export function normalizeSupportedLanguage(lang: string): SupportedLanguage {
  const norm = (lang || 'python').toLowerCase().trim();
  if (norm === 'js') return 'javascript';
  if (norm === 'ts') return 'typescript';
  if (norm === 'py' || norm === 'python3') return 'python';
  if (norm === 'c++') return 'cpp';
  if (norm === 'rs') return 'rust';
  if (norm === 'sqlite') return 'sql';
  if (norm in LANGUAGES) return norm as SupportedLanguage;
  return 'python';
}
