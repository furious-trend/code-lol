// agent-notes: { ctx: "LeetCode/HackerRank-style DSA & SQL Practice Arena with concept teaching, templates, sample/hidden test cases, and no answer spoilers", deps: ["@/lib/practice/arenaProblems", "@/lib/executor"], state: "active", last: "sato@2026-12-20" }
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
import { useRoast } from '@/hooks/useRoast';
import { useMemeSound } from '@/hooks/useMemeSound';
import { RoastCard } from '@/components/RoastCard';
import { MemeVideoPool } from '@/components/MemeVideoPool';
import { AiRoastControls } from '@/components/AiRoastControls';
import { Spinner } from '@/components/ui/Spinner';
import { normalizeHumorPreference } from '@/lib/humorLanguages';
import type { HumorPreference } from '@/lib/python/types';
import { PageShell } from '@/components/ui/PageShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { buttonClasses } from '@/components/ui/Button';
import { cardClasses } from '@/components/ui/Card';
import { ModeSwitcher } from '@/components/practice/ModeSwitcher';
import {
  CheckCircle2,
  XCircle,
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
  const [humorPref, setHumorPref] = useState<HumorPreference>('general');
  const [lastRoastOutput, setLastRoastOutput] = useState<string>('');
  const { isRoasting, roastStatus, roastData, roastError, runTrigger, notifyRunStart, handleRoast, clearRoast } = useRoast();
  const { playMemeSound } = useMemeSound();

  useEffect(() => {
    try {
      const saved = localStorage.getItem('codelol_arena_solved');
      if (saved) {
        setSolvedIds(new Set(JSON.parse(saved)));
      }
      const storedHumor = localStorage.getItem('guest_humor');
      if (storedHumor) {
        setHumorPref(normalizeHumorPreference(storedHumor));
        if (storedHumor === 'tamil') {
          setExplanationLang('tamil');
        }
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
    clearRoast();
  }, [problem, lang, clearRoast]);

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

  const clearFilters = () => {
    setActiveCategory('All');
    setDifficultyFilter('All');
    setSearchQuery('');
    setPage(1);
  };

  const handleReset = () => {
    if (problem.category === 'Databases') {
      setCode(problem.starterSql || '');
    } else {
      setCode(problem.starterTemplates?.[lang] || '');
    }
    setCaseResults(null);
    setRuntimeError(null);
    clearRoast();
    notifyRunStart?.();
  };

  const extractMarkedJson = (rawOutput: string, marker: string) => {
    const idx = rawOutput.lastIndexOf(marker);
    if (idx !== -1) {
      return rawOutput.slice(idx + marker.length).trim();
    }
    const lines = rawOutput.trim().split('\n');
    return (lines[lines.length - 1] || '[]').trim();
  };

  const triggerPracticeRoast = (
    isSuccess: boolean,
    outputText: string,
    activeLang: string
  ) => {
    setLastRoastOutput(outputText);
    const playedSound = playMemeSound(isSuccess, humorPref);
    handleRoast(code, outputText, isSuccess, playedSound, humorPref, activeLang);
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
      void triggerPracticeRoast(false, res.error, 'sql');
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
      void triggerPracticeRoast(
        passed,
        passed ? JSON.stringify(actualRows) : `Expected: ${JSON.stringify(finalExpectedRows)}, Got: ${JSON.stringify(actualRows)}`,
        'sql'
      );
    } catch {
      const errOut = res.output || 'Could not parse SQL output.';
      setRuntimeError(errOut);
      void triggerPracticeRoast(false, errOut, 'sql');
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
print("===ARENA_RESULTS===")
print(json.dumps(_results))
`;
      const res = await executeCode('python', runner);
      if (res.error) {
        setRuntimeError(res.error);
        void triggerPracticeRoast(false, res.error, 'python');
        return;
      }
      const parsed: CaseResult[] = JSON.parse(extractMarkedJson(res.output || '', '===ARENA_RESULTS==='));
      setCaseResults(parsed);
      const allPassed = parsed.length > 0 && parsed.every((r) => r.passed);
      if (mode === 'submit' && allPassed) {
        markSolved(problem.id);
      }
      const firstFailed = parsed.find((r) => !r.passed);
      void triggerPracticeRoast(
        allPassed,
        allPassed
          ? `Passed ${parsed.length}/${parsed.length} test cases!`
          : `Failed ${firstFailed?.label || 'test'}: expected ${firstFailed?.expected}, got ${firstFailed?.actual}`,
        'python'
      );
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
console.log('===ARENA_RESULTS===');
console.log(JSON.stringify(_results));
`;
      const res = await executeCode('javascript', runner);
      if (res.error) {
        setRuntimeError(res.error);
        void triggerPracticeRoast(false, res.error, 'javascript');
        return;
      }
      const parsed: CaseResult[] = JSON.parse(extractMarkedJson(res.output || '', '===ARENA_RESULTS==='));
      setCaseResults(parsed);
      const allPassed = parsed.length > 0 && parsed.every((r) => r.passed);
      if (mode === 'submit' && allPassed) {
        markSolved(problem.id);
      }
      const firstFailed = parsed.find((r) => !r.passed);
      void triggerPracticeRoast(
        allPassed,
        allPassed
          ? `Passed ${parsed.length}/${parsed.length} test cases!`
          : `Failed ${firstFailed?.label || 'test'}: expected ${firstFailed?.expected}, got ${firstFailed?.actual}`,
        'javascript'
      );
      return;
    }

    // C / C++ / Java: run user's main() program and compare stdout against expected output
    const res = await executeCode(lang, code);
    if (res.error) {
      setRuntimeError(res.error);
      void triggerPracticeRoast(false, res.error, lang);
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
    void triggerPracticeRoast(
      passed,
      passed ? out : `Expected: ${expectedFirst}, Got: ${out || '(no output)'}`,
      lang
    );
  };

  const handleExecute = async (mode: 'sample' | 'submit') => {
    setIsRunning(true);
    setRunMode(mode);
    setCaseResults(null);
    setRuntimeError(null);
    clearRoast();
    notifyRunStart?.();
    try {
      if (problem.category === 'Databases') {
        await runSqlCases(mode);
      } else {
        await runDsaCases(mode);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Execution failed';
      setRuntimeError(msg);
      void triggerPracticeRoast(false, msg, problem.category === 'Databases' ? 'sql' : lang);
    } finally {
      setIsRunning(false);
    }
  };

  // ── List / Catalog View ───────────────────────────────────────────────────────
  if (viewMode === 'list') {
    return (
      <PageShell variant="default">
        <PageHeader
          meta="Problems"
          title="DSA & Database Problems"
          description="Learn the core concept first, then write your own solution using starter templates and real test cases—without spoilers or revealed answers."
          actions={<ModeSwitcher active="problems" />}
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-small text-muted">
            <Cpu size={15} className="text-accent-strong" aria-hidden="true" />
            LeetCode &amp; HackerRank style arena
          </p>
          <div className={cardClasses({ className: 'flex items-baseline gap-2 px-4 py-2' })}>
            <span className="text-label font-medium text-muted">Solved</span>
            <span className="font-display text-section font-semibold tabular-nums text-success">
              {solvedIds.size}
            </span>
            <span className="text-small text-muted">/ {ARENA_PROBLEMS.length}</span>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {/* Category Filter Tabs */}
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setPage(1);
                }}
                className={`focus-ring inline-flex min-h-11 items-center gap-2 rounded-control border px-3.5 py-2 text-small font-medium transition-colors sm:min-h-9 ${
                  activeCategory === cat
                    ? 'border-accent-strong/50 bg-accent-soft text-accent-strong'
                    : 'border-line bg-surface text-muted hover:bg-surface-raised hover:text-foreground'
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
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" size={15} />
              <input
                type="search"
                aria-label="Search problems"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={`Search ${ARENA_PROBLEMS.length} problems by title or topic`}
                className="focus-ring w-full rounded-control border border-line bg-surface py-2 pl-9 pr-4 text-small text-foreground placeholder:text-faint"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {DIFFICULTIES.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  aria-pressed={difficultyFilter === diff}
                  onClick={() => {
                    setDifficultyFilter(diff);
                    setPage(1);
                  }}
                  className={`focus-ring min-h-11 cursor-pointer rounded-control border px-3 py-1.5 text-small font-medium transition-colors sm:min-h-9 ${
                    difficultyFilter === diff
                      ? 'border-accent-strong/50 bg-accent-soft text-accent-strong'
                      : 'border-line bg-surface text-muted hover:text-foreground'
                  }`}
                >
                  {diff}
                </button>
              ))}
              <span className="pl-1 font-mono text-label text-muted">
                {filteredProblems.length} of {ARENA_PROBLEMS.length} problems
              </span>
            </div>
          </div>

          {/* Problem Table / Cards */}
          {filteredProblems.length === 0 ? (
            <EmptyState
              title="No problems match those filters"
              description="Try a different category, difficulty, or search term."
              icon={<Search size={28} strokeWidth={1.75} />}
              action={
                <button
                  type="button"
                  onClick={clearFilters}
                  className={buttonClasses({ variant: 'primary', size: 'sm' })}
                >
                  Clear filters
                </button>
              }
            />
          ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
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
                  ? 'border-danger/40 bg-danger/10 text-danger'
                  : diff === 'Medium'
                    ? 'border-warning/30 bg-warning/10 text-warning'
                    : 'border-success/30 bg-success/10 text-success';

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
                  className={`focus-ring flex flex-col justify-between gap-4 rounded-card border p-5 text-left transition-colors ${
                    !isUnlocked
                      ? 'cursor-not-allowed border-line/60 bg-surface/30 opacity-60'
                      : isSolved
                        ? 'cursor-pointer border-success/40 bg-success/10 hover:border-success'
                        : 'cursor-pointer border-line bg-surface hover:border-accent-strong/50 hover:bg-surface-raised'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-label text-muted">
                        #{p.number} {p.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-control border px-2 py-0.5 text-label font-medium ${diffBadge}`}>
                          {diff}
                        </span>
                        {isSolved ? (
                          <span className="inline-flex items-center gap-1 font-medium text-success">
                            <CheckCircle2 size={14} aria-hidden="true" /> Solved
                          </span>
                        ) : !isUnlocked ? (
                          <span className="inline-flex items-center gap-1 font-medium text-muted">
                            <Lock size={13} aria-hidden="true" /> Locked
                          </span>
                        ) : (
                          <span className="font-medium text-muted">Open</span>
                        )}
                      </div>
                    </div>
                    <h2 className="text-base font-semibold text-foreground">{p.title}</h2>
                    <p className="text-label font-medium text-accent-strong">{p.topic}</p>
                    <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                      {p.conceptLesson.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-line/70 pt-3 text-label font-medium">
                    <span className="text-muted">{p.category === 'Databases' ? 'SQLite query' : '5 languages'}</span>
                    {isUnlocked ? (
                      <span className="text-accent-strong">Solve challenge</span>
                    ) : (
                      <span className="text-faint">Solve #{trackInfo?.prevNumber ?? p.number - 1} to unlock</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 border-t border-line/80 text-xs">
              <span className="text-muted">
                Page {safePage} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </PageShell>
    );
  }

  // ── Split-Pane LeetCode / HackerRank Workspace ─────────────────────────────────
  const allPassed = caseResults && caseResults.length > 0 && caseResults.every((c) => c.passed);

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col bg-background text-foreground lg:flex-row">
      {/* LEFT SIDE: Concept Lesson + Problem + Test Cases & Results */}
      <div className="flex w-full flex-col border-b border-line lg:h-[calc(100dvh-4rem)] lg:w-1/2 lg:border-b-0 lg:border-r">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-2.5 sm:px-5">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 text-small font-medium text-muted hover:text-foreground sm:min-h-9"
          >
            <ChevronLeft size={16} aria-hidden="true" /> All problems
          </button>

          <div role="group" aria-label="Problem view" className="flex items-center gap-1">
            <button
              type="button"
              aria-pressed={leftTab === 'concept'}
              onClick={() => setLeftTab('concept')}
              className={`focus-ring min-h-11 rounded-control px-3 py-1 text-small font-medium transition-colors sm:min-h-9 ${
                leftTab === 'concept'
                  ? 'bg-accent-soft text-accent-strong'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              Concept &amp; problem
            </button>
            <button
              type="button"
              aria-pressed={leftTab === 'hints'}
              onClick={() => setLeftTab('hints')}
              className={`focus-ring min-h-11 rounded-control px-3 py-1 text-small font-medium transition-colors sm:min-h-9 ${
                leftTab === 'hints'
                  ? 'bg-accent-soft text-accent-strong'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              Hints ({revealedHints}/{problem.hints.length})
            </button>
          </div>
        </div>

        {/* Scrollable Concept + Statement */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-label text-muted">
              <span>#{problem.number}</span>
              <span>{problem.category}</span>
              <span>{problem.topic}</span>
              {solvedIds.has(problem.id) && (
                <span className="ml-auto inline-flex items-center gap-1 text-success">
                  <CheckCircle2 size={14} aria-hidden="true" /> Accepted
                </span>
              )}
            </div>
            <h1 className="font-display text-title font-bold text-foreground">{problem.title}</h1>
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
              <div className="p-4 rounded-card bg-accent-soft border border-accent-strong/40 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-small font-semibold text-accent-strong">
                    <BookOpen size={15} aria-hidden="true" /> Learn the Concept First
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-0.5 rounded-control border border-line bg-surface p-0.5 text-label">
                      <button
                        type="button"
                        aria-pressed={explanationLang === 'english'}
                        onClick={() => setExplanationLang('english')}
                        className={`focus-ring rounded-control px-2 py-1 font-medium ${
                          explanationLang === 'english' ? 'bg-surface-raised text-foreground' : 'text-muted hover:text-foreground'
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        aria-pressed={explanationLang === 'tamil'}
                        onClick={() => setExplanationLang('tamil')}
                        className={`focus-ring rounded-control px-2 py-1 font-medium ${
                          explanationLang === 'tamil' ? 'bg-accent-soft text-accent-strong' : 'text-muted hover:text-foreground'
                        }`}
                      >
                        Tamil
                      </button>
                    </div>
                    {explanationLang === 'tamil' && (
                      <div className="flex items-center gap-0.5 rounded-control border border-accent-strong/40 bg-surface p-0.5 text-label">
                        <button
                          type="button"
                          aria-pressed={tamilStyle === 'tamil'}
                          onClick={() => setTamilStyle('tamil')}
                          className={`focus-ring rounded-control px-2 py-1 font-medium ${
                            tamilStyle === 'tamil' ? 'bg-accent-soft text-accent-strong' : 'text-muted hover:text-foreground'
                          }`}
                        >
                          தமிழ்
                        </button>
                        <button
                          type="button"
                          aria-pressed={tamilStyle === 'tanglish'}
                          onClick={() => setTamilStyle('tanglish')}
                          className={`focus-ring rounded-control px-2 py-1 font-medium ${
                            tamilStyle === 'tanglish' ? 'bg-accent-soft text-accent-strong' : 'text-muted hover:text-foreground'
                          }`}
                        >
                          Tanglish
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-sm text-foreground leading-relaxed">{activeSummary}</p>
                <p className="text-xs text-accent-strong leading-relaxed">
                  <strong>{explanationLang === 'tamil' ? (tamilStyle === 'tanglish' ? 'Key Idea:' : 'முக்கிய யோசனை:') : 'Key Idea:'}</strong> {activeKeyIdea}
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 font-mono text-label text-muted">
                  <span>{problem.conceptLesson.complexity}</span>
                  <span className="text-warning">{explanationLang === 'tamil' ? (tamilStyle === 'tanglish' ? 'Watch out:' : 'கவனம்:') : 'Watch out:'} {activePitfall}</span>
                </div>
              </div>

              {/* Statement */}
              <div className="space-y-2">
                <h2 className="text-label font-medium text-muted">Problem statement</h2>
                <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">{problem.statement}</p>
              </div>

              {/* Examples */}
              <div className="space-y-2.5">
                <h2 className="text-label font-medium text-muted">Examples</h2>
                {problem.examples.map((ex, i) => (
                  <div key={i} className="p-3.5 rounded-card bg-surface border border-line font-mono text-xs space-y-1">
                    <div><span className="text-muted">Input:</span> <span className="text-accent-strong">{ex.input}</span></div>
                    <div><span className="text-muted">Output:</span> <span className="text-success">{ex.output}</span></div>
                    {ex.explanation && <div className="text-muted font-sans pt-0.5">{ex.explanation}</div>}
                  </div>
                ))}
              </div>

              {/* Constraints */}
              <div className="space-y-1.5">
                <h2 className="text-label font-medium text-muted">Constraints</h2>
                <ul className="list-disc list-inside text-xs font-mono text-muted space-y-1">
                  {problem.constraints.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </>
            );
          })() : (
            <div className="space-y-4">
              <div className="p-4 rounded-card bg-warning/10 border border-warning/30 text-xs text-foreground">
                No solution code is revealed here—use these step-by-step conceptual hints to guide your own solution.
              </div>
              {problem.hints.slice(0, revealedHints).map((h, i) => (
                <div key={i} className="p-4 rounded-card bg-surface border border-line text-sm text-foreground flex gap-3">
                  <Lightbulb size={16} className="text-warning shrink-0 mt-0.5" />
                  <span><strong>Hint {i + 1}:</strong> {h}</span>
                </div>
              ))}
              {revealedHints < problem.hints.length && (
                <button
                  type="button"
                  onClick={() => setRevealedHints((r) => r + 1)}
                  className={buttonClasses({ variant: 'primary', size: 'sm' })}
                >
                  Reveal next hint ({revealedHints + 1}/{problem.hints.length})
                </button>
              )}
            </div>
          )}
        </div>

        {/* LEFT BOTTOM: Test Cases & Results */}
        <div className="h-[42%] shrink-0 space-y-3 overflow-y-auto border-t border-line bg-background p-4 sm:p-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-label font-medium text-muted">
              Test cases {runMode ? `(${runMode === 'submit' ? 'full submit' : 'sample run'})` : ''}
            </h3>
            {allPassed && (
              <div role="status" className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-small font-medium text-success">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  {runMode === 'submit' ? 'Accepted — next level unlocked' : 'Sample cases passed'}
                </span>
                {runMode === 'submit' && (() => {
                  const idx = ARENA_PROBLEMS.findIndex((ap) => ap.id === problem.id);
                  const nextProb = idx >= 0 && idx + 1 < ARENA_PROBLEMS.length ? ARENA_PROBLEMS[idx + 1] : null;
                  if (!nextProb) return null;
                  return (
                    <button
                      type="button"
                      onClick={() => setSelectedId(nextProb.id)}
                      className={buttonClasses({ variant: 'primary', size: 'sm' })}
                    >
                      Next: #{nextProb.number}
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
              <div role="alert" className="space-y-2 rounded-card border border-danger/40 bg-danger/10 p-3.5 font-mono text-xs text-danger">
                {errorLineNum && (
                  <div className="inline-flex items-center gap-1.5 rounded-control border border-danger/40 bg-danger/15 px-2.5 py-0.5 font-medium text-danger">
                    <XCircle size={14} aria-hidden="true" />
                    <span>Error on line {errorLineNum}</span>
                  </div>
                )}
                <pre className="whitespace-pre-wrap">{runtimeError}</pre>
                {offendingLine !== null && (
                  <div className="p-2 rounded-control bg-background/80 border border-danger/30 text-foreground">
                    <span className="text-danger mr-2">Line {errorLineNum} |</span>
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
                  className={`p-3 rounded-card border text-xs font-mono space-y-1 ${
                    r.passed
                      ? 'bg-success/10 border-success/30 text-foreground'
                      : 'bg-danger/10 border-danger/40 text-danger'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-medium">
                    <span>{r.label}</span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        r.passed ? 'text-success' : 'text-danger'
                      }`}
                    >
                      {r.passed ? (
                        <CheckCircle2 size={14} aria-hidden="true" />
                      ) : (
                        <XCircle size={14} aria-hidden="true" />
                      )}
                      {r.passed ? 'Passed' : 'Failed'}
                    </span>
                  </div>
                  <div className="text-muted">Input: {r.input}</div>
                  <div>Expected: {r.expected}</div>
                  <div>Actual: {r.actual}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {problem.sampleCases.map((tc, i) => (
                <div key={i} className="p-3 rounded-card bg-surface border border-line text-xs font-mono space-y-1">
                  <div className="font-bold text-muted">{tc.label}</div>
                  <div className="text-muted">Input: {tc.inputDisplay}</div>
                  <div className="text-success">Expected: {tc.expectedDisplay}</div>
                </div>
              ))}
            </div>
          )}

          <AiRoastControls
            humorPref={humorPref}
            onHumorPrefChange={(val) => {
              setHumorPref(val);
              try {
                localStorage.setItem('guest_humor', val);
              } catch {}
            }}
            language={problem.category === 'Databases' ? 'sql' : lang}
          />

          {(isRoasting || roastError || roastData) && (
            <div className="pt-2">
              {isRoasting && (
                <div className="flex items-center justify-center py-3 text-accent-strong">
                  <Spinner label={roastStatus || 'Evaluating your code...'} />
                </div>
              )}
              {roastError && !isRoasting && (
                <div role="alert" className="rounded-control border border-danger/40 bg-danger/10 p-3 text-small text-danger">
                  {roastError}
                </div>
              )}
              {roastData && !isRoasting && (
                <RoastCard
                  roast={roastData.roast}
                  fix={roastData.fix}
                  hint={roastData.hint}
                  mood={roastData.mood}
                  gifUrl={roastData.gifUrl}
                  output={lastRoastOutput || undefined}
                  language={problem.category === 'Databases' ? 'sql' : lang}
                  source={roastData.source}
                  hideMedia
                  onDismiss={() => clearRoast()}
                />
              )}
            </div>
          )}
          <MemeVideoPool
            activeSlot={
              roastData && !isRoasting
                ? roastData.verdict === 'praise'
                  ? 'appreciate'
                  : 'roast'
                : null
            }
            humorPref={humorPref}
            runTrigger={runTrigger}
            onEnded={() => clearRoast()}
          />
        </div>
      </div>

      {/* RIGHT SIDE: Template Code Editor */}
      <div className="flex w-full flex-col bg-surface p-4 sm:p-6 lg:h-[calc(100dvh-4rem)] lg:w-1/2">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {problem.category === 'Databases' ? (
            <span className="rounded-control border border-line bg-background px-3 py-1.5 font-mono text-label font-medium text-accent-strong">
              SQLite (in-browser SQL)
            </span>
          ) : (
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as ArenaDsaLanguage)}
              aria-label="Select programming language"
              className="focus-ring rounded-control border border-line bg-background px-3 py-1.5 text-small font-medium text-foreground"
            >
              {DSA_LANGUAGES.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          )}

          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className={buttonClasses({ variant: 'ghost', size: 'sm' })}
            >
              <RotateCcw size={14} aria-hidden="true" /> Reset
            </button>
            <button
              type="button"
              onClick={() => handleExecute('sample')}
              disabled={isRunning}
              className={buttonClasses({ variant: 'secondary', size: 'sm' })}
            >
              <Play size={14} aria-hidden="true" /> {isRunning && runMode === 'sample' ? 'Running…' : 'Run Sample'}
            </button>
            <button
              type="button"
              onClick={() => handleExecute('submit')}
              disabled={isRunning}
              className={buttonClasses({ variant: 'primary', size: 'sm' })}
            >
              <Send size={14} aria-hidden="true" /> {isRunning && runMode === 'submit' ? 'Submitting…' : 'Submit Tests'}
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
          className="focus-ring min-h-[320px] w-full flex-1 resize-none rounded-card border border-line bg-background p-4 font-mono text-sm text-foreground"
        />
        <p className="mt-2 hidden font-mono text-label text-muted sm:block">Ctrl/Cmd + Enter runs your code</p>
      </div>
    </div>
  );
}
