// agent-notes: { ctx: "LeetCode/HackerRank-style DSA & SQL Practice Arena with concept teaching, templates, sample/hidden test cases, and no answer spoilers", deps: ["@/lib/practice/arenaProblems", "@/lib/executor"], state: "active", last: "antigravity@2026-12-10" }
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  ARENA_PROBLEMS,
  ArenaCategory,
  ArenaDsaLanguage,
  ArenaProblem,
  ArenaTestCase,
} from '@/lib/practice/arenaProblems';
import { executeCode } from '@/lib/executor';
import { recordDailyWorkoutStreak } from '@/lib/progress';
import {
  CheckCircle2,
  Play,
  Send,
  RotateCcw,
  Lightbulb,
  BookOpen,
  Database,
  Cpu,
  Layers,
  ChevronLeft,
  Lock,
  Bug,
  Briefcase,
  Calculator,
  Puzzle,
  Search,
} from 'lucide-react';

interface CaseResult {
  label: string;
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
}

const CATEGORIES: Array<'All' | ArenaCategory> = [
  'All',
  'Data Structures',
  'Algorithms',
  'Debugging',
  'Interview Prep',
  'Math & Number Theory',
  'Logic & Puzzles',
  'Databases',
];
const DIFFICULTIES: Array<'All' | 'Easy' | 'Medium' | 'Hard'> = ['All', 'Easy', 'Medium', 'Hard'];
const PAGE_SIZE = 24;
const DSA_LANGUAGES: Array<{ id: ArenaDsaLanguage; label: string }> = [
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'c', label: 'C' },
  { id: 'cpp', label: 'C++' },
  { id: 'java', label: 'Java' },
];

export default function PracticeArenaClient() {
  const [activeCategory, setActiveCategory] = useState<'All' | ArenaCategory>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [selectedId, setSelectedId] = useState<string>(ARENA_PROBLEMS[0].id);
  const [viewMode, setViewMode] = useState<'list' | 'workspace'>('list');
  const [lang, setLang] = useState<ArenaDsaLanguage>('python');
  const [code, setCode] = useState<string>('');
  const [leftTab, setLeftTab] = useState<'concept' | 'hints'>('concept');
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);
  const [runMode, setRunMode] = useState<'sample' | 'submit' | null>(null);
  const [caseResults, setCaseResults] = useState<CaseResult[] | null>(null);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [solvedIds, setSolvedIds] = useState<Set<string>>(new Set());
  const [explanationLang, setExplanationLang] = useState<'english' | 'tamil'>('english');
  const [tamilStyle, setTamilStyle] = useState<'tamil' | 'tanglish'>('tamil');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('codelol_arena_solved');
      if (saved) {
        setSolvedIds(new Set(JSON.parse(saved)));
      }
      const storedHumor = localStorage.getItem('guest_humor');
      if (storedHumor === 'tamil') {
        setExplanationLang('tamil');
      }
    } catch {}
  }, []);

  const problem = useMemo<ArenaProblem>(
    () => ARENA_PROBLEMS.find((p) => p.id === selectedId) || ARENA_PROBLEMS[0],
    [selectedId]
  );

  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARENA_PROBLEMS.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (difficultyFilter !== 'All' && (p.difficulty || 'Easy') !== difficultyFilter) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.topic.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [activeCategory, difficultyFilter, searchQuery]);

  const trackIndexMap = useMemo(() => {
    const map = new Map<string, { trackIdx: number; prevId: string | null; prevNumber: number | null }>();
    const lastByTrack = new Map<string, { idx: number; id: string; number: number }>();
    for (const p of ARENA_PROBLEMS) {
      const prev = lastByTrack.get(p.category);
      const trackIdx = prev ? prev.idx + 1 : 0;
      map.set(p.id, {
        trackIdx,
        prevId: prev ? prev.id : null,
        prevNumber: prev ? prev.number : null,
      });
      lastByTrack.set(p.category, { idx: trackIdx, id: p.id, number: p.number });
    }
    return map;
  }, []);

  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedProblems = useMemo(
    () => filteredProblems.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredProblems, safePage]
  );

  // Load template when problem or language changes
  useEffect(() => {
    if (problem.category === 'Databases') {
      setCode(problem.starterSql || '');
    } else {
      setCode(problem.starterTemplates?.[lang] || '');
    }
    setCaseResults(null);
    setRuntimeError(null);
    setRunMode(null);
    setRevealedHints(0);
    setLeftTab('concept');
  }, [problem, lang]);

  const markSolved = (id: string) => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem('codelol_arena_solved', JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
    void recordDailyWorkoutStreak('program');
  };

  const handleReset = () => {
    if (problem.category === 'Databases') {
      setCode(problem.starterSql || '');
    } else {
      setCode(problem.starterTemplates?.[lang] || '');
    }
    setCaseResults(null);
    setRuntimeError(null);
  };

  const runSqlCases = async (mode: 'sample' | 'submit') => {
    const schema = mode === 'submit' && problem.hiddenSchemaSql ? problem.hiddenSchemaSql : problem.schemaSql || '';
    const expectedRows =
      mode === 'submit' && problem.expectedHiddenSqlRows ? problem.expectedHiddenSqlRows : problem.expectedSqlRows || [];
    const expectedSqlQuery = problem.expectedSqlQuery || '';
    const label = mode === 'submit' ? problem.hiddenCases[0]?.label || 'Full Test' : problem.sampleCases[0]?.label || 'Sample Table';

    const pyDriver = `
import sqlite3, json

def split_stmts(script):
    stmts, buf = [], []
    in_s = in_d = in_lc = in_bc = False
    i, n = 0, len(script)
    while i < n:
        ch = script[i]
        nxt = script[i + 1] if i + 1 < n else ""
        if in_lc:
            buf.append(ch)
            if ch == "\\n": in_lc = False
            i += 1; continue
        if in_bc:
            buf.append(ch)
            if ch == "*" and nxt == "/":
                buf.append(nxt); in_bc = False; i += 2; continue
            i += 1; continue
        if not in_s and not in_d:
            if ch == "-" and nxt == "-":
                buf.extend([ch, nxt]); in_lc = True; i += 2; continue
            if ch == "/" and nxt == "*":
                buf.extend([ch, nxt]); in_bc = True; i += 2; continue
        if ch == "'" and not in_d:
            if in_s and nxt == "'":
                buf.append("''"); i += 2; continue
            in_s = not in_s
        elif ch == '"' and not in_s:
            in_d = not in_d
        if ch == ";" and not in_s and not in_d:
            buf.append(ch)
            cand = "".join(buf)
            if sqlite3.complete_statement(cand):
                s = cand.strip()
                if s: stmts.append(s)
                buf = []
        else:
            buf.append(ch)
        i += 1
    tail = "".join(buf).strip()
    if tail: stmts.append(tail)
    return stmts

def run_script(schema_sql, user_sql):
    conn = sqlite3.connect(":memory:")
    cur = conn.cursor()
    cur.executescript(schema_sql)
    last_rows = []
    for st in split_stmts(user_sql):
        lines = [ln.strip() for ln in st.splitlines() if ln.strip() and not ln.strip().startswith("--")]
        if not lines:
            continue
        cur.execute(st)
        if cur.description is not None:
            last_rows = [list(r) for r in cur.fetchall()]
    conn.close()
    return last_rows

actual_rows = run_script(${JSON.stringify(schema)}, ${JSON.stringify(code)})
ref_query = ${JSON.stringify(expectedSqlQuery)}
if ref_query:
    expected_rows = run_script(${JSON.stringify(schema)}, ref_query)
else:
    expected_rows = ${JSON.stringify(expectedRows)}

print(json.dumps({"actual": actual_rows, "expected": expected_rows}))
`;
    const res = await executeCode('python', pyDriver);
    if (res.error) {
      setRuntimeError(res.error);
      return;
    }
    try {
      const parsed = JSON.parse((res.output || '{}').trim()) as { actual?: unknown[][]; expected?: unknown[][] };
      const actualRows = parsed.actual || [];
      const finalExpectedRows = parsed.expected || expectedRows;
      const passed = JSON.stringify(actualRows) === JSON.stringify(finalExpectedRows);
      setCaseResults([
        {
          label,
          passed,
          input: mode === 'submit' ? 'Full Database Dataset' : 'Sample Database Dataset',
          expected: JSON.stringify(finalExpectedRows),
          actual: JSON.stringify(actualRows),
        },
      ]);
      if (passed && mode === 'submit') {
        markSolved(problem.id);
      }
    } catch {
      setRuntimeError(res.output || 'Could not parse SQL output.');
    }
  };

  const runDsaCases = async (mode: 'sample' | 'submit') => {
    const cases: ArenaTestCase[] =
      mode === 'sample' ? problem.sampleCases : [...problem.sampleCases, ...problem.hiddenCases];

    if (lang === 'python') {
      const runner = `${code}

import json
_results = []
_cases = ${JSON.stringify(
        cases.map((c) => ({
          label: c.label,
          inputDisplay: c.inputDisplay,
          expectedDisplay: c.expectedDisplay,
          call: c.pyCall,
          expected: c.expectedJson,
        }))
      )}
for tc in _cases:
    try:
        actual = eval(tc["call"])
        passed = actual == tc["expected"]
        _results.append({
            "label": tc["label"],
            "passed": passed,
            "input": tc["inputDisplay"],
            "expected": json.dumps(tc["expected"]),
            "actual": json.dumps(actual),
        })
    except Exception as e:
        _results.append({
            "label": tc["label"],
            "passed": False,
            "input": tc["inputDisplay"],
            "expected": json.dumps(tc["expected"]),
            "actual": "Error: " + str(e),
        })
print(json.dumps(_results))
`;
      const res = await executeCode('python', runner);
      if (res.error) {
        setRuntimeError(res.error);
        return;
      }
      const parsed: CaseResult[] = JSON.parse((res.output || '[]').trim());
      setCaseResults(parsed);
      if (mode === 'submit' && parsed.length > 0 && parsed.every((r) => r.passed)) {
        markSolved(problem.id);
      }
      return;
    }

    if (lang === 'javascript') {
      const runner = `${code}

const _cases = ${JSON.stringify(
        cases.map((c) => ({
          label: c.label,
          inputDisplay: c.inputDisplay,
          expectedDisplay: c.expectedDisplay,
          call: c.jsCall,
          expected: c.expectedJson,
        }))
      )};
const _results = _cases.map(tc => {
  try {
    const actual = eval(tc.call);
    const passed = JSON.stringify(actual) === JSON.stringify(tc.expected);
    return {
      label: tc.label,
      passed,
      input: tc.inputDisplay,
      expected: JSON.stringify(tc.expected),
      actual: actual === undefined ? 'undefined' : JSON.stringify(actual),
    };
  } catch (e) {
    return {
      label: tc.label,
      passed: false,
      input: tc.inputDisplay,
      expected: JSON.stringify(tc.expected),
      actual: 'Error: ' + (e && e.message ? e.message : String(e)),
    };
  }
});
console.log(JSON.stringify(_results));
`;
      const res = await executeCode('javascript', runner);
      if (res.error) {
        setRuntimeError(res.error);
        return;
      }
      const parsed: CaseResult[] = JSON.parse((res.output || '[]').trim());
      setCaseResults(parsed);
      if (mode === 'submit' && parsed.length > 0 && parsed.every((r) => r.passed)) {
        markSolved(problem.id);
      }
      return;
    }

    // C / C++ / Java: run user's main() program and compare stdout against expected output
    const res = await executeCode(lang, code);
    if (res.error) {
      setRuntimeError(res.error);
      return;
    }
    const out = (res.output || '').trim();
    const expectedFirst = (cases[0]?.expectedDisplay || '').trim();
    const normOut = out.replace(/[\[\],\s]/g, '').toLowerCase();
    const normExp = expectedFirst.replace(/[\[\],\s]/g, '').toLowerCase();
    const passed = out.length > 0 && normExp.length > 0 && (out === expectedFirst || normOut === normExp);
    setCaseResults([
      {
        label: cases[0]?.label || 'Program Output',
        passed,
        input: cases[0]?.inputDisplay || 'main()',
        expected: expectedFirst || 'Non-empty output',
        actual: out || '(no output)',
      },
    ]);
    if (mode === 'submit' && passed) {
      markSolved(problem.id);
    }
  };

  const handleExecute = async (mode: 'sample' | 'submit') => {
    setIsRunning(true);
    setRunMode(mode);
    setCaseResults(null);
    setRuntimeError(null);
    try {
      if (problem.category === 'Databases') {
        await runSqlCases(mode);
      } else {
        await runDsaCases(mode);
      }
    } catch (err: unknown) {
      setRuntimeError(err instanceof Error ? err.message : 'Execution failed');
    } finally {
      setIsRunning(false);
    }
  };

  // ── List / Catalog View ───────────────────────────────────────────────────────
  if (viewMode === 'list') {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-50 px-4 sm:px-8 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-violet-500/10 text-violet-300 border border-violet-500/30 mb-3">
                <Cpu size={13} /> LeetCode &amp; HackerRank Style Arena
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                DSA &amp; Database Problems
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl">
                Learn the core concept first, then write your own solution using starter templates and real test cases—without spoilers or revealed answers.
              </p>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-right shrink-0">
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">Solved</div>
              <div className="text-2xl font-black text-emerald-400">
                {solvedIds.size} <span className="text-sm text-zinc-500 font-medium">/ {ARENA_PROBLEMS.length}</span>
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setPage(1);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/30'
                    : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                }`}
              >
                {cat === 'Data Structures' && <Layers size={14} />}
                {cat === 'Algorithms' && <Cpu size={14} />}
                {cat === 'Debugging' && <Bug size={14} />}
                {cat === 'Interview Prep' && <Briefcase size={14} />}
                {cat === 'Math & Number Theory' && <Calculator size={14} />}
                {cat === 'Logic & Puzzles' && <Puzzle size={14} />}
                {cat === 'Databases' && <Database size={14} />}
                <span>{cat}</span>
              </button>
            ))}
          </div>

          {/* Search & Difficulty Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={15} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search 700+ problems by title or topic..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {DIFFICULTIES.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => {
                    setDifficultyFilter(diff);
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    difficultyFilter === diff
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  {diff}
                </button>
              ))}
              <span className="text-xs text-zinc-500 font-mono pl-2">
                {filteredProblems.length} problems
              </span>
            </div>
          </div>

          {/* Problem Table / Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pagedProblems.map((p) => {
              const trackInfo = trackIndexMap.get(p.id);
              const isSolved = solvedIds.has(p.id);
              const isUnlocked =
                !trackInfo ||
                trackInfo.trackIdx === 0 ||
                isSolved ||
                (trackInfo.prevId ? solvedIds.has(trackInfo.prevId) : false);
              const diff = p.difficulty || 'Easy';
              const diffBadge =
                diff === 'Hard'
                  ? 'text-rose-400 bg-rose-500/10 border-rose-500/30'
                  : diff === 'Medium'
                  ? 'text-amber-300 bg-amber-500/10 border-amber-500/30'
                  : 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30';

              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => {
                    if (!isUnlocked) return;
                    setSelectedId(p.id);
                    setViewMode('workspace');
                  }}
                  className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                    !isUnlocked
                      ? 'bg-zinc-900/30 border-zinc-800/60 opacity-60 cursor-not-allowed'
                      : isSolved
                      ? 'bg-emerald-950/20 border-emerald-500/40 hover:border-emerald-400 cursor-pointer'
                      : 'bg-zinc-900/60 border-zinc-800 hover:border-violet-500/50 hover:bg-zinc-900 cursor-pointer'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-zinc-400">#{p.number} · {p.category}</span>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${diffBadge}`}>
                          {diff}
                        </span>
                        {isSolved ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
                            <CheckCircle2 size={14} /> Solved
                          </span>
                        ) : !isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-zinc-400 font-bold">
                            <Lock size={13} /> Locked
                          </span>
                        ) : (
                          <span className="text-cyan-400 font-bold">Unlocked</span>
                        )}
                      </div>
                    </div>
                    <h2 className="text-lg font-bold text-zinc-100">{p.title}</h2>
                    <p className="text-xs font-semibold text-violet-400">{p.topic}</p>
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {p.conceptLesson.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-zinc-800/70 flex items-center justify-between text-xs font-bold">
                    <span className="text-zinc-400">{p.category === 'Databases' ? 'SQLite Query' : '5 Languages'}</span>
                    {isUnlocked ? (
                      <span className="text-cyan-400">Solve Challenge →</span>
                    ) : (
                      <span className="text-zinc-500">Solve #{trackInfo?.prevNumber ?? p.number - 1} to unlock</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80 text-xs">
              <span className="text-zinc-400">
                Page {safePage} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Split-Pane LeetCode / HackerRank Workspace ─────────────────────────────────
  const allPassed = caseResults && caseResults.length > 0 && caseResults.every((c) => c.passed);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-950 text-zinc-50 flex flex-col lg:flex-row">
      {/* LEFT SIDE: Concept Lesson + Problem + Test Cases & Results */}
      <div className="w-full lg:w-1/2 lg:h-[calc(100vh-4rem)] flex flex-col border-b lg:border-b-0 lg:border-r border-zinc-800">
        {/* Top Bar */}
        <div className="px-5 py-3 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-300 hover:text-white cursor-pointer"
          >
            <ChevronLeft size={16} /> All Arena Problems
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLeftTab('concept')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                leftTab === 'concept' ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Concept &amp; Problem
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('hints')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                leftTab === 'hints' ? 'bg-amber-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Hints ({revealedHints}/{problem.hints.length})
            </button>
          </div>
        </div>

        {/* Scrollable Concept + Statement */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs text-violet-400 font-bold uppercase tracking-wider mb-1">
              <span>#{problem.number} · {problem.category}</span>
              <span>·</span>
              <span>{problem.topic}</span>
              {solvedIds.has(problem.id) && (
                <span className="ml-auto inline-flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 size={14} /> Accepted
                </span>
              )}
            </div>
            <h1 className="text-2xl font-black text-white">{problem.title}</h1>
          </div>

          {leftTab === 'concept' ? (() => {
            const activeSummary =
              explanationLang === 'tamil'
                ? tamilStyle === 'tanglish'
                  ? problem.conceptLesson.summaryTanglish || problem.conceptLesson.summary
                  : problem.conceptLesson.summaryTamil || problem.conceptLesson.summary
                : problem.conceptLesson.summary;
            const activeKeyIdea =
              explanationLang === 'tamil'
                ? tamilStyle === 'tanglish'
                  ? problem.conceptLesson.keyIdeaTanglish || problem.conceptLesson.keyIdea
                  : problem.conceptLesson.keyIdeaTamil || problem.conceptLesson.keyIdea
                : problem.conceptLesson.keyIdea;
            const activePitfall =
              explanationLang === 'tamil'
                ? tamilStyle === 'tanglish'
                  ? problem.conceptLesson.pitfallTanglish || problem.conceptLesson.pitfall
                  : problem.conceptLesson.pitfallTamil || problem.conceptLesson.pitfall
                : problem.conceptLesson.pitfall;

            return (
            <>
              {/* Concept Teaching Card (NO Answer Revealed) */}
              <div className="p-4 rounded-2xl bg-violet-950/30 border border-violet-500/30 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-300">
                    <BookOpen size={14} /> Learn the Concept First
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 flex items-center text-[11px]">
                      <button
                        type="button"
                        onClick={() => setExplanationLang('english')}
                        className={`px-2 py-0.5 rounded-md font-bold cursor-pointer ${
                          explanationLang === 'english' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => setExplanationLang('tamil')}
                        className={`px-2 py-0.5 rounded-md font-bold cursor-pointer ${
                          explanationLang === 'tamil' ? 'bg-pink-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        Tamil 🌶️
                      </button>
                    </div>
                    {explanationLang === 'tamil' && (
                      <div className="bg-zinc-900 border border-pink-500/40 rounded-lg p-0.5 flex items-center text-[11px]">
                        <button
                          type="button"
                          onClick={() => setTamilStyle('tamil')}
                          className={`px-2 py-0.5 rounded-md font-bold cursor-pointer ${
                            tamilStyle === 'tamil' ? 'bg-pink-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          தமிழ்
                        </button>
                        <button
                          type="button"
                          onClick={() => setTamilStyle('tanglish')}
                          className={`px-2 py-0.5 rounded-md font-bold cursor-pointer ${
                            tamilStyle === 'tanglish' ? 'bg-pink-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          Tanglish
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-sm text-zinc-200 leading-relaxed">{activeSummary}</p>
                <p className="text-xs text-cyan-300 leading-relaxed">
                  <strong>{explanationLang === 'tamil' ? (tamilStyle === 'tanglish' ? 'Key Idea:' : 'முக்கிய யோசனை:') : 'Key Idea:'}</strong> {activeKeyIdea}
                </p>
                <div className="flex flex-wrap gap-3 pt-1 text-[11px] font-mono text-zinc-400">
                  <span>{problem.conceptLesson.complexity}</span>
                  <span>·</span>
                  <span className="text-amber-300">{explanationLang === 'tamil' ? (tamilStyle === 'tanglish' ? 'Watch out:' : 'கவனம்:') : 'Watch out:'} {activePitfall}</span>
                </div>
              </div>

              {/* Statement */}
              <div className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Problem Statement</h2>
                <p className="text-sm text-zinc-200 whitespace-pre-line leading-relaxed">{problem.statement}</p>
              </div>

              {/* Examples */}
              <div className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Examples</h2>
                {problem.examples.map((ex, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 font-mono text-xs space-y-1">
                    <div><span className="text-zinc-400">Input:</span> <span className="text-cyan-300">{ex.input}</span></div>
                    <div><span className="text-zinc-400">Output:</span> <span className="text-emerald-300">{ex.output}</span></div>
                    {ex.explanation && <div className="text-zinc-400 font-sans pt-0.5">{ex.explanation}</div>}
                  </div>
                ))}
              </div>

              {/* Constraints */}
              <div className="space-y-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Constraints</h2>
                <ul className="list-disc list-inside text-xs font-mono text-zinc-400 space-y-1">
                  {problem.constraints.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </>
            );
          })() : (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                No solution code is revealed here—use these step-by-step conceptual hints to guide your own solution.
              </div>
              {problem.hints.slice(0, revealedHints).map((h, i) => (
                <div key={i} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-200 flex gap-3">
                  <Lightbulb size={16} className="text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Hint {i + 1}:</strong> {h}</span>
                </div>
              ))}
              {revealedHints < problem.hints.length && (
                <button
                  type="button"
                  onClick={() => setRevealedHints((r) => r + 1)}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold cursor-pointer"
                >
                  Reveal Next Hint ({revealedHints + 1}/{problem.hints.length})
                </button>
              )}
            </div>
          )}
        </div>

        {/* LEFT BOTTOM: Test Cases & Results */}
        <div className="h-[42%] shrink-0 border-t border-zinc-800 bg-zinc-950 p-5 overflow-y-auto space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Test Cases {runMode ? `(${runMode === 'submit' ? 'Full Submit' : 'Sample Run'})` : ''}
            </h3>
            {allPassed && (
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-emerald-400">
                  {runMode === 'submit' ? 'Accepted ✓ Next level unlocked!' : 'Sample Cases Passed ✓'}
                </span>
                {runMode === 'submit' && (() => {
                  const idx = ARENA_PROBLEMS.findIndex((ap) => ap.id === problem.id);
                  const nextProb = idx >= 0 && idx + 1 < ARENA_PROBLEMS.length ? ARENA_PROBLEMS[idx + 1] : null;
                  if (!nextProb) return null;
                  return (
                    <button
                      type="button"
                      onClick={() => setSelectedId(nextProb.id)}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                    >
                      Next: #{nextProb.number} →
                    </button>
                  );
                })()}
              </div>
            )}
          </div>

          {runtimeError ? (() => {
            const lineMatch = runtimeError.match(/Line\s+(\d+)/i);
            const errorLineNum = lineMatch ? parseInt(lineMatch[1], 10) : null;
            const codeLines = code.split('\n');
            const offendingLine =
              errorLineNum && errorLineNum >= 1 && errorLineNum <= codeLines.length
                ? codeLines[errorLineNum - 1]
                : null;
            return (
              <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/30 text-xs font-mono text-rose-300 space-y-2">
                {errorLineNum && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-rose-500/20 border border-rose-500/40 text-rose-200 font-bold">
                    <span>📍 Error on Line {errorLineNum}</span>
                  </div>
                )}
                <pre className="whitespace-pre-wrap">{runtimeError}</pre>
                {offendingLine !== null && (
                  <div className="p-2 rounded-lg bg-zinc-950/80 border border-rose-500/20 text-zinc-200">
                    <span className="text-rose-400 mr-2">Line {errorLineNum} |</span>
                    <span>{offendingLine || '(empty line)'}</span>
                  </div>
                )}
              </div>
            );
          })() : caseResults ? (
            <div className="space-y-2.5">
              {caseResults.map((r, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl border text-xs font-mono space-y-1 ${
                    r.passed
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                      : 'bg-rose-950/20 border-rose-500/30 text-rose-200'
                  }`}
                >
                  <div className="font-bold flex items-center justify-between">
                    <span>{r.label}</span>
                    <span>{r.passed ? 'PASS ✓' : 'FAIL ✗'}</span>
                  </div>
                  <div className="text-zinc-400">Input: {r.input}</div>
                  <div>Expected: {r.expected}</div>
                  <div>Actual: {r.actual}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {problem.sampleCases.map((tc, i) => (
                <div key={i} className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono space-y-1">
                  <div className="font-bold text-zinc-300">{tc.label}</div>
                  <div className="text-zinc-400">Input: {tc.inputDisplay}</div>
                  <div className="text-emerald-400">Expected: {tc.expectedDisplay}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE: Template Code Editor */}
      <div className="w-full lg:w-1/2 lg:h-[calc(100vh-4rem)] flex flex-col bg-zinc-900 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          {problem.category === 'Databases' ? (
            <span className="px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono font-bold text-cyan-400">
              SQLite (In-Browser SQL)
            </span>
          ) : (
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as ArenaDsaLanguage)}
              aria-label="Select programming language"
              className="px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-bold text-zinc-100"
            >
              {DSA_LANGUAGES.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          )}

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 cursor-pointer"
            >
              <RotateCcw size={13} /> Reset
            </button>
            <button
              type="button"
              onClick={() => handleExecute('sample')}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-bold text-cyan-300 disabled:opacity-50 cursor-pointer"
            >
              <Play size={13} /> {isRunning && runMode === 'sample' ? 'Running...' : 'Run Sample'}
            </button>
            <button
              type="button"
              onClick={() => handleExecute('submit')}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-900/30 disabled:opacity-50 cursor-pointer"
            >
              <Send size={13} /> {isRunning && runMode === 'submit' ? 'Submitting...' : 'Submit Tests'}
            </button>
          </div>
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              void handleExecute('sample');
            }
          }}
          spellCheck={false}
          aria-label="Arena code editor"
          className="flex-1 w-full bg-zinc-950 text-zinc-100 font-mono text-sm p-4 rounded-2xl border border-zinc-800 focus:outline-none focus:border-violet-500 resize-none"
        />
      </div>
    </div>
  );
}
