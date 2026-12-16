// agent-notes: { ctx: "Live Interactive Compiler component with Monaco runner, terminal console, and Bugsy reactions in hyper-violet theme", deps: ["@monaco-editor/react", "@/lib/executor", "@/hooks/useMemeSound", "@/hooks/useRoast", "@/components/RoastCard", "@/components/Bugsy"], state: active, last: "sato@2026-10-13" }
'use client';

import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { runCode, normalizeOutput } from '@/lib/runCode';
import { LANGUAGES, normalizeSupportedLanguage } from '@/lib/languages';
import type { ExecutionResult, ExecutionStatus } from '@/lib/executors/types';
import { defineCodeLolMonacoTheme } from '@/lib/monacoTheme';
import { useMemeSound } from '@/hooks/useMemeSound';
import { useRoast } from '@/hooks/useRoast';
import { RoastCard } from '@/components/RoastCard';
import { AiRoastControls } from '@/components/AiRoastControls';
import { Bugsy } from '@/components/Bugsy';
import { Play, RotateCcw, Copy, Check, Terminal, CheckCircle2, Lightbulb, Eye } from 'lucide-react';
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
  const { isRoasting, roastStatus, roastData, roastError, handleRoast, clearRoast } = useRoast();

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
    <div id="interactive-compiler-section" className={`my-8 rounded-3xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl ${className}`}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-3 sm:px-5 py-3 bg-zinc-900 border-b border-zinc-800/80 gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-cyan-500/80"></span>
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-violet-400 sm:pl-2 truncate">
            <span className="sm:hidden">{language.toUpperCase()}</span>
            <span className="hidden sm:inline">Interactive Compiler // {language.toUpperCase()}</span>
          </span>
          {topicTitle && (
            <span className="text-xs text-zinc-500 truncate hidden md:inline-block">
              — {topicTitle}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 bg-zinc-800/80 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
            title="Copy Code"
          >
            {isCopied ? <Check size={13} className="text-cyan-400" /> : <Copy size={13} />}
            <span className="hidden sm:inline">{isCopied ? 'Copied' : 'Copy'}</span>
          </button>

          {!isTeachingMode && hints && hints.length > 0 && (
            <button
              type="button"
              onClick={() => setRevealedHintCount((prev) => (prev < hints.length ? prev + 1 : 0))}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30"
              title="Reveal progressive hint"
            >
              <Lightbulb size={13} />
              <span>
                {revealedHintCount === 0
                  ? 'Hint'
                  : revealedHintCount < hints.length
                    ? `Next Hint (${revealedHintCount}/${hints.length})`
                    : 'Hide Hints'}
              </span>
            </button>
          )}

          {!isTeachingMode && practiceStarterCode && practiceStarterCode.trim() !== initialCode.trim() && (
            <button
              type="button"
              onClick={handleTogglePractice}
              className={`flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer ${
                showingPractice
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200 bg-zinc-800/80 hover:bg-zinc-800'
              }`}
              title={showingPractice ? 'Load Working Example' : 'Try Practice TODO'}
            >
              <span className="hidden sm:inline">{showingPractice ? 'Load Example' : 'Practice TODO'}</span>
            </button>
          )}

          {!isTeachingMode && solutionCode && solutionCode.trim() !== initialCode.trim() && (
            <button
              type="button"
              onClick={handleToggleSolution}
              className={`flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer ${
                showingSolution
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                  : 'text-zinc-400 hover:text-zinc-200 bg-zinc-800/80 hover:bg-zinc-800'
              }`}
              title={showingSolution ? 'Back to Starter Code' : 'Reveal Solution'}
            >
              <Eye size={13} />
              <span className="hidden sm:inline">{showingSolution ? 'Starter' : 'Reveal Solution'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 bg-zinc-800/80 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
            title="Reset Code"
          >
            <RotateCcw size={13} />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning || isCoolingDown}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all
              ${
                isRunning || isCoolingDown
                  ? 'bg-[#191c23] text-[#6c7280] cursor-not-allowed'
                  : 'bg-[#a855f7] hover:bg-[#9333ea] border-b-[3px] border-[#6b21a8] active:border-b-0 active:translate-y-[2px] text-white cursor-pointer'
              }
            `}
          >
            {isRunning ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Executing...</span>
              </>
            ) : isCoolingDown ? (
              <span>Cooldown (2s)...</span>
            ) : (
              <>
                <Play size={14} className="fill-white" />
                <span>Run Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Example Program Switcher */}
      {examples && examples.length > 1 && (
        <div className="px-3 sm:px-5 py-2.5 bg-zinc-900/70 border-b border-zinc-800/80 flex items-center gap-2 overflow-x-auto custom-scrollbar">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mr-1 shrink-0">
            Examples:
          </span>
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
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                  isActive
                    ? 'bg-purple-600/25 text-purple-200 border border-purple-500/50'
                    : 'bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 border border-zinc-700/60'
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
        <div className="px-5 py-3 bg-amber-950/20 border-b border-amber-500/20 space-y-1.5">
          {hints.slice(0, revealedHintCount).map((hint, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-amber-200">
              <span className="font-bold text-amber-400 shrink-0">Hint {idx + 1}:</span>
              <span>{hint}</span>
            </div>
          ))}
        </div>
      )}

      {/* Monaco Surface */}
      <div className="h-[280px] sm:h-[320px] relative bg-zinc-950">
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
            fontFamily: 'var(--font-geist-mono), ui-monospace, monospace',
            padding: { top: 16, bottom: 16 },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            lineNumbers: 'on',
            automaticLayout: true,
          }}
        />
      </div>

      {/* Terminal Output */}
      <div className="border-t border-zinc-800 bg-black flex flex-col">
        <div className="px-5 py-2.5 bg-zinc-900/90 border-b border-zinc-800/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-zinc-400 font-mono font-medium">
            <Terminal size={14} className="text-cyan-400" />
            <span>Terminal Output</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {!isTeachingMode && matchedExpected !== null && (
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                {matchedExpected ? (
                  <span className="text-cyan-400 flex items-center gap-1">
                    <CheckCircle2 size={13} /> Output matches expected!
                  </span>
                ) : (
                  <span className="text-amber-400">Custom output generated</span>
                )}
              </div>
            )}
            {execResult && (
              <span className="text-[11px] font-mono text-zinc-500">
                {execResult.engine} · {execResult.runtimeMs}ms
              </span>
            )}
            {execStatus === 'loading_engine' && (
              <span className="text-[11px] font-mono text-purple-300 animate-pulse">
                Warming runtime...
              </span>
            )}
            {(error || output) && (
              <button
                type="button"
                onClick={() => setIsOutputExpanded((prev) => !prev)}
                className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] font-mono cursor-pointer transition-colors"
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
          className={`p-4 min-h-[96px] overflow-y-auto text-xs sm:text-sm select-text custom-scrollbar ${
            isOutputExpanded ? 'max-h-[380px]' : 'max-h-[140px]'
          }`}
        >
          {error ? (
            <div className="space-y-3">
              {(() => {
                const tip = translateBeginnerError(error, language);
                if (!tip) return null;
                return (
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200">
                    <Lightbulb size={16} className="text-amber-400 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm font-sans leading-relaxed">
                      <span className="font-semibold text-amber-300">Beginner Tip ({tip.title}): </span>
                      {tip.hint}
                    </div>
                  </div>
                );
              })()}
              <pre className="font-mono text-rose-400 whitespace-pre-wrap break-words leading-relaxed">
                {error}
              </pre>
            </div>
          ) : output ? (
            <div className="space-y-3">
              {execResult?.sqlTables && execResult.sqlTables.length > 0 && (
                <div className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-900/80 p-2">
                  {execResult.sqlTables.map((table, idx) => (
                    <table key={idx} className="w-full text-left text-xs font-mono border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-700 text-purple-300">
                          {table.columns.map((col, cIdx) => (
                            <th key={cIdx} className="py-1 px-2 font-semibold">{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {table.values.map((row, rIdx) => (
                          <tr key={rIdx} className="border-b border-zinc-800/60 text-zinc-200">
                            {row.map((cell, cellIdx) => (
                              <td key={cellIdx} className="py-1 px-2 whitespace-nowrap">
                                {cell === null ? <span className="text-zinc-500 italic">NULL</span> : String(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ))}
                </div>
              )}
              <pre className="text-cyan-300 whitespace-pre-wrap break-words leading-relaxed">
                {output}
              </pre>
            </div>
          ) : (
            <p className="text-zinc-600 italic">
              Click &apos;Run Code ❯&apos; to compile and see live terminal output.
            </p>
          )}
        </div>
      </div>

      {/* Bugsy Reaction Bubble */}
      <div className="px-4 pt-3 bg-zinc-900/90 border-t border-zinc-800">
        <AiRoastControls
          humorPref={activeHumorPref}
          onHumorPrefChange={setActiveHumorPref}
          language={language}
          showAiMode={false}
        />
      </div>
      {(isRoasting || roastError || roastData) && (
        <div className="p-4 bg-zinc-900/90">
          {isRoasting && (
            <div className="flex items-center gap-3 text-purple-400 text-xs font-medium animate-pulse">
              <Bugsy size={24} mood="thinking" />
              <span>{roastStatus || 'Bugsy is evaluating your code...'}</span>
            </div>
          )}
          {roastError && (
            <div className="text-xs text-rose-400">
              Bugsy failed to roast: {roastError}
            </div>
          )}
          {roastData && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <RoastCard
                roast={roastData.roast}
                fix={roastData.fix}
                mood={roastData.mood}
                gifUrl={roastData.gifUrl}
                output={output}
                language={language}
                source={roastData.source}
                onDismiss={clearRoast}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
