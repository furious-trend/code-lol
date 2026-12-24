// agent-notes: { ctx: "Live Interactive Compiler component with Monaco runner, terminal console, and Bugsy reactions in graphite theme", deps: ["@monaco-editor/react", "@/lib/executor", "@/hooks/useMemeSound", "@/hooks/useRoast", "@/components/RoastCard", "@/components/Bugsy"], state: active, last: "sato@2026-12-20" }
'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

const Editor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[240px] items-center justify-center font-mono text-small text-muted">
      Loading editor…
    </div>
  ),
});
import { runCode, normalizeOutput } from '@/lib/runCode';
import { LANGUAGES, normalizeSupportedLanguage } from '@/lib/languages';
import type { ExecutionResult, ExecutionStatus } from '@/lib/executors/types';
import { defineCodeLolMonacoTheme } from '@/lib/monacoTheme';
import { useMemeSound } from '@/hooks/useMemeSound';
import { useRoast } from '@/hooks/useRoast';
import { RoastCard } from '@/components/RoastCard';
import { MemeVideoPool } from '@/components/MemeVideoPool';
import { AiRoastControls } from '@/components/AiRoastControls';
import { Bugsy } from '@/components/Bugsy';
import { Play, RotateCcw, Copy, Check, Terminal, CheckCircle2, Lightbulb, Eye, Loader2 } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';
import { translateBeginnerError } from '@/lib/beginnerErrors';
import type { HumorPreference } from '@/lib/python/types';

interface InteractiveCompilerProps {
  initialCode: string;
  practiceStarterCode?: string;
  solutionCode?: string;
  hints?: string[];
  examples?: Array<{ title?: string; explanation?: string; code: string }>;
  isTeachingMode?: boolean;
  language: string;
  expectedOutput?: string;
  humorPref?: HumorPreference;
  topicTitle?: string;
  onCodeRunSuccess?: () => void;
  className?: string;
}

const monacoLangMap: Record<string, string> = {
  python: 'python',
  javascript: 'javascript',
  typescript: 'typescript',
  c: 'c',
  cpp: 'cpp',
  java: 'java',
  rust: 'rust',
  sql: 'sql',
};

export function InteractiveCompiler({
  initialCode,
  practiceStarterCode,
  solutionCode,
  hints,
  examples,
  isTeachingMode = false,
  language,
  expectedOutput,
  humorPref = 'general',
  topicTitle,
  onCodeRunSuccess,
  className = '',
}: InteractiveCompilerProps) {
  const [code, setCode] = useState(initialCode);
  const [execResult, setExecResult] = useState<ExecutionResult | null>(null);
  const [execStatus, setExecStatus] = useState<ExecutionStatus>('ready');
  const [showingSolution, setShowingSolution] = useState(false);
  const [showingPractice, setShowingPractice] = useState(false);
  const [revealedHintCount, setRevealedHintCount] = useState(0);
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isCoolingDown, setIsCoolingDown] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [matchedExpected, setMatchedExpected] = useState<boolean | null>(null);
  const [activeHumorPref, setActiveHumorPref] = useState<HumorPreference>(humorPref);
  const [isOutputExpanded, setIsOutputExpanded] = useState(false);

  useEffect(() => {
    setActiveHumorPref(humorPref);
  }, [humorPref]);

  const { playMemeSound } = useMemeSound();
  const { isRoasting, roastStatus, roastData, roastError, runTrigger, notifyRunStart, handleRoast, clearRoast } = useRoast();

  useEffect(() => {
    setCode(initialCode);
    setOutput('');
    setError(null);
    setMatchedExpected(null);
    setExecResult(null);
    setExecStatus('ready');
    setShowingSolution(false);
    setShowingPractice(false);
    setRevealedHintCount(0);
    if (examples && examples.length > 0) {
      const matchIdx = examples.findIndex((ex) => ex.code.trim() === initialCode.trim());
      setActiveExampleIdx(matchIdx >= 0 ? matchIdx : 0);
    } else {
      setActiveExampleIdx(0);
    }
    clearRoast();
  }, [initialCode, language, examples, clearRoast]);

  const handleRun = async () => {
    setIsRunning(true);
    setError(null);
    setOutput('');
    setExecResult(null);
    setExecStatus('running');
    clearRoast();
    notifyRunStart?.();

    const normalizedLang = normalizeSupportedLanguage(language);

    try {
      const res = await runCode({
        language: normalizedLang,
        code,
        onStatusChange: (status) => setExecStatus(status),
      });
      setExecResult(res);

      if (res.exitCode !== 0 || res.timedOut) {
        const errText = res.stderr || res.stdout || 'Execution failed';
        setError(errText);
        setOutput(res.stdout || '');
        playMemeSound(false, activeHumorPref);
        void handleRoast(code, errText, false, '', activeHumorPref, language);
      } else {
        const out = res.stdout || '(Execution completed with no standard output)';
        setOutput(out);

        let matches = false;
        if (expectedOutput && expectedOutput.trim()) {
          const normOut = normalizeOutput(out);
          const normExp = normalizeOutput(expectedOutput);
          matches = normOut === normExp || normOut.includes(normExp) || normExp.includes(normOut);
          setMatchedExpected(matches);
        }

        playMemeSound(true, activeHumorPref);
        void handleRoast(code, out, true, '', activeHumorPref, language);
        onCodeRunSuccess?.();
      }
    } catch (err: any) {
      const msg = err?.message || 'Execution error';
      setError(msg);
      setExecStatus('ready');
      playMemeSound(false, activeHumorPref);
    } finally {
      setIsRunning(false);
      setIsCoolingDown(true);
      setTimeout(() => setIsCoolingDown(false), 2000);
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput('');
    setError(null);
    setMatchedExpected(null);
    setExecResult(null);
    setExecStatus('ready');
    setShowingSolution(false);
    setShowingPractice(false);
    clearRoast();
  };

  const handleTogglePractice = () => {
    if (!practiceStarterCode) return;
    if (showingPractice) {
      setCode(initialCode);
      setShowingPractice(false);
    } else {
      setCode(practiceStarterCode);
      setShowingPractice(true);
      setShowingSolution(false);
    }
  };

  const handleToggleSolution = () => {
    if (!solutionCode) return;
    if (showingSolution) {
      setCode(initialCode);
      setShowingSolution(false);
    } else {
      setCode(solutionCode);
      setShowingSolution(true);
      setShowingPractice(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {}
  };

  return (
    <div id="interactive-compiler-section" className={`my-8 overflow-hidden rounded-card border border-line bg-surface shadow-card ${className}`}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-background/60 px-3 py-3 sm:gap-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="truncate font-mono text-label font-medium text-muted">
            <span className="sm:hidden">{language.toUpperCase()}</span>
            <span className="hidden sm:inline">
              Interactive compiler ({LANGUAGES[normalizeSupportedLanguage(language)]?.label || language})
            </span>
          </span>
          {topicTitle && (
            <span className="hidden truncate text-small text-muted md:inline-block">— {topicTitle}</span>
          )}
        </div>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className={buttonClasses({ variant: 'secondary', size: 'sm' })}
            title="Copy code"
          >
            {isCopied ? (
              <Check size={14} className="text-success" aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isCopied ? 'Copied' : 'Copy'}</span>
          </button>

          {!isTeachingMode && hints && hints.length > 0 && (
            <button
              type="button"
              onClick={() => setRevealedHintCount((prev) => (prev < hints.length ? prev + 1 : 0))}
              className={buttonClasses({
                variant: 'secondary',
                size: 'sm',
                className: 'border-warning/40 text-warning hover:bg-warning/10',
              })}
              title="Reveal progressive hint"
            >
              <Lightbulb size={14} aria-hidden="true" />
              <span>
                {revealedHintCount === 0
                  ? 'Hint'
                  : revealedHintCount < hints.length
                    ? `Next hint (${revealedHintCount}/${hints.length})`
                    : 'Hide hints'}
              </span>
            </button>
          )}

          {!isTeachingMode && practiceStarterCode && practiceStarterCode.trim() !== initialCode.trim() && (
            <button
              type="button"
              onClick={handleTogglePractice}
              aria-pressed={showingPractice}
              className={buttonClasses({
                variant: 'secondary',
                size: 'sm',
                className: showingPractice ? 'border-accent-strong/60 bg-accent-soft text-accent-strong' : '',
              })}
              title={showingPractice ? 'Load working example' : 'Try practice TODO'}
            >
              <span className="hidden sm:inline">{showingPractice ? 'Load example' : 'Practice TODO'}</span>
            </button>
          )}

          {!isTeachingMode && solutionCode && solutionCode.trim() !== initialCode.trim() && (
            <button
              type="button"
              onClick={handleToggleSolution}
              aria-pressed={showingSolution}
              className={buttonClasses({
                variant: 'secondary',
                size: 'sm',
                className: showingSolution ? 'border-accent-strong/60 bg-accent-soft text-accent-strong' : '',
              })}
              title={showingSolution ? 'Back to starter code' : 'Reveal solution'}
            >
              <Eye size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{showingSolution ? 'Starter' : 'Reveal solution'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            className={buttonClasses({ variant: 'ghost', size: 'sm' })}
            title="Reset code"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning || isCoolingDown}
            aria-label="Run code"
            className={buttonClasses({ variant: 'primary', size: 'sm' })}
          >
            {isRunning ? (
              <>
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                <span>Executing...</span>
              </>
            ) : isCoolingDown ? (
              <span>Wait a moment…</span>
            ) : (
              <>
                <Play size={14} aria-hidden="true" />
                <span>Run</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Example Program Switcher */}
      {examples && examples.length > 1 && (
        <div className="custom-scrollbar flex items-center gap-2 overflow-x-auto border-b border-line bg-background/60 px-3 py-2.5 sm:px-5">
          <span className="mr-1 shrink-0 text-label font-medium text-muted">Examples</span>
          {examples.map((ex, idx) => {
            const isActive = idx === activeExampleIdx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveExampleIdx(idx);
                  setCode(ex.code);
                  setOutput('');
                  setError(null);
                  setMatchedExpected(null);
                  setExecResult(null);
                  clearRoast();
                }}
                className={`focus-ring min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-control border px-2.5 py-1 text-small font-medium transition-colors sm:min-h-9 ${
                  isActive
                    ? 'border-accent-strong/50 bg-accent-soft text-accent-strong'
                    : 'border-line bg-background text-muted hover:text-foreground'
                }`}
                title={ex.explanation || ex.title || `Example ${idx + 1}`}
              >
                {ex.title || `Example ${idx + 1}`}
              </button>
            );
          })}
        </div>
      )}

      {/* Progressive Hints Drawer */}
      {hints && hints.length > 0 && revealedHintCount > 0 && (
        <div className="space-y-1.5 border-b border-warning/30 bg-warning/10 px-5 py-3">
          {hints.slice(0, revealedHintCount).map((hint, idx) => (
            <div key={idx} className="flex items-start gap-2 text-small text-foreground">
              <span className="shrink-0 font-semibold text-warning">Hint {idx + 1}:</span>
              <span>{hint}</span>
            </div>
          ))}
        </div>
      )}

      {/* Monaco Surface */}
      <div className="relative h-[280px] bg-background sm:h-[320px]">
        <Editor
          height="100%"
          language={monacoLangMap[language.toLowerCase()] || LANGUAGES[normalizeSupportedLanguage(language)].monacoId}
          beforeMount={(monaco) => defineCodeLolMonacoTheme(monaco)}
          theme="codelol-dark"
          value={code}
          onChange={(val) => setCode(val || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: 'var(--font-jetbrains), ui-monospace, monospace',
            padding: { top: 16, bottom: 16 },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            lineNumbers: 'on',
            automaticLayout: true,
          }}
        />
      </div>

      {/* Terminal Output */}
      <div className="flex flex-col border-t border-line bg-background">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-2 font-mono text-label font-medium text-muted">
            <Terminal size={14} className="text-accent-strong" aria-hidden="true" />
            <span>Terminal output</span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {!isTeachingMode && matchedExpected !== null && (
              <div className="flex items-center gap-1.5 text-label font-medium">
                {matchedExpected ? (
                  <span className="flex items-center gap-1 text-success">
                    <CheckCircle2 size={13} aria-hidden="true" /> Output matches expected
                  </span>
                ) : (
                  <span className="text-warning">Custom output generated</span>
                )}
              </div>
            )}
            {execResult && (
              <span className="flex items-center gap-1.5 font-mono text-label text-muted">
                <span>{execResult.engine}</span>
                <span>{execResult.runtimeMs}ms</span>
              </span>
            )}
            {execStatus === 'loading_engine' && (
              <span className="font-mono text-label text-accent-strong">Warming runtime...</span>
            )}
            {(error || output) && (
              <button
                type="button"
                onClick={() => setIsOutputExpanded((prev) => !prev)}
                className="focus-ring min-h-9 rounded-control border border-line bg-surface px-2 py-0.5 font-mono text-label text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
              >
                {isOutputExpanded ? 'Minimize' : 'Expand'}
              </button>
            )}
          </div>
        </div>

        <div
          role="region"
          aria-live="polite"
          aria-label="Terminal output"
          className={`custom-scrollbar min-h-[96px] select-text overflow-y-auto p-4 text-small sm:text-sm ${
            isOutputExpanded ? 'max-h-[380px]' : 'max-h-[140px]'
          }`}
        >
          {error ? (
            <div className="space-y-3">
              {(() => {
                const tip = translateBeginnerError(error, language);
                if (!tip) return null;
                return (
                  <div className="flex items-start gap-2.5 rounded-control border border-warning/30 bg-warning/10 p-3 text-foreground">
                    <Lightbulb size={16} className="mt-0.5 shrink-0 text-warning" aria-hidden="true" />
                    <div className="text-small font-sans leading-relaxed">
                      <span className="font-semibold text-warning">Beginner tip ({tip.title}): </span>
                      {tip.hint}
                    </div>
                  </div>
                );
              })()}
              <pre className="whitespace-pre-wrap break-words font-mono leading-relaxed text-danger">
                {error}
              </pre>
            </div>
          ) : output ? (
            <div className="space-y-3">
              {execResult?.sqlTables && execResult.sqlTables.length > 0 && (
                <div className="overflow-x-auto rounded-control border border-line bg-surface p-2">
                  {execResult.sqlTables.map((table, idx) => (
                    <table key={idx} className="w-full border-collapse text-left text-small font-mono">
                      <thead>
                        <tr className="border-b border-line text-accent-strong">
                          {table.columns.map((col, cIdx) => (
                            <th key={cIdx} className="px-2 py-1 font-semibold">{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {table.values.map((row, rIdx) => (
                          <tr key={rIdx} className="border-b border-line/60 text-foreground">
                            {row.map((cell, cellIdx) => (
                              <td key={cellIdx} className="whitespace-nowrap px-2 py-1">
                                {cell === null ? <span className="italic text-muted">NULL</span> : String(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ))}
                </div>
              )}
              <pre className="whitespace-pre-wrap break-words font-mono leading-relaxed text-foreground">
                {output}
              </pre>
            </div>
          ) : (
            <p className="italic text-muted">
              Click &apos;Run&apos; to compile and see live terminal output.
            </p>
          )}
        </div>
      </div>

      {/* Bugsy Reaction Bubble */}
      <div className="border-t border-line bg-surface px-4 pt-3">
        <AiRoastControls
          humorPref={activeHumorPref}
          onHumorPrefChange={setActiveHumorPref}
          language={language}
          showAiMode={false}
        />
      </div>
      {(isRoasting || roastError || roastData) && (
        <div className="space-y-3 border-t border-line bg-surface p-4">
          {isRoasting && (
            <div className="flex items-center gap-3 text-small text-muted">
              <Bugsy size={24} mood="thinking" />
              <span>{roastStatus || 'Bugsy is evaluating your code...'}</span>
            </div>
          )}
          {roastError && (
            <div role="alert" className="text-small text-danger">
              Bugsy failed to roast: {roastError}
            </div>
          )}
          {roastData && (
            <div>
              <RoastCard
                roast={roastData.roast}
                fix={roastData.fix}
                hint={roastData.hint}
                mood={roastData.mood}
                gifUrl={roastData.gifUrl}
                output={output}
                language={language}
                source={roastData.source}
                hideMedia
                onDismiss={clearRoast}
              />
            </div>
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
        humorPref={activeHumorPref}
        runTrigger={runTrigger}
        onEnded={clearRoast}
      />
    </div>
  );
}
