// agent-notes: { ctx: "Interactive multi-language Playground with drafts, beginner error tips, and AI roasts", deps: ["@monaco-editor/react", "@/lib/executor", "@/lib/beginnerErrors", "@/hooks/useRoast"], state: "active", last: "sato@2026-12-20" }
'use client'

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Editor, { type OnMount } from '@monaco-editor/react';
import { getAllLessons } from '@/lib/lessons/index';


import { useRoast } from '@/hooks/useRoast';
import { RoastCard } from '@/components/RoastCard';
import { AiRoastControls } from '@/components/AiRoastControls';
import { Bugsy } from '@/components/Bugsy';
import { useMemeSound } from '@/hooks/useMemeSound';
import { isVideoUrl } from '@/components/ReactionMedia';
import { runCode } from '@/lib/runCode';
import { LANGUAGES, LANGUAGE_LIST, normalizeSupportedLanguage } from '@/lib/languages';
import type { ExecutionResult, ExecutionStatus, SupportedLanguage } from '@/lib/executors/types';
import { defineCodeLolMonacoTheme } from '@/lib/monacoTheme';
import { getRandomLoadingMessage, getRandomEmptyMessage } from '@/lib/funnyCopy';
import { createClient } from '@/lib/supabase/client';
import { translateBeginnerError } from '@/lib/beginnerErrors';
import { HUMOR_LANGUAGES, normalizeHumorPreference } from '@/lib/humorLanguages';
import type { HumorPreference } from '@/lib/python/types';
import { Code2, Lightbulb, RotateCcw, Terminal, XCircle } from 'lucide-react';
import { Spinner } from '@/components/ui/Spinner';
import { buttonClasses } from '@/components/ui/Button';

function getDraftKey(lang: SupportedLanguage): string {
  return `codelol:playground:draft:${lang}`;
}

/** Returns saved localStorage draft for the given language or falls back to its starter template. */
function resolvePlaygroundCode(lang: SupportedLanguage): string {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem(getDraftKey(lang)) || localStorage.getItem(`draft_playground_${lang}`);
      if (saved && saved.trim().length > 0) return saved;
    } catch {}
  }
  return LANGUAGES[lang].defaultStarterCode;
}

function formatStatusLabel(status: ExecutionStatus, lang: SupportedLanguage): string {
  switch (status) {
    case 'loading_engine':
      return lang === 'python' ? 'Warming Python WASM runtime...' : 'Loading runtime...';
    case 'running':
      return `Running ${LANGUAGES[lang].label}...`;
    case 'ready':
      return 'Completed';
    default:
      return '';
  }
}

function PlaygroundContent() {
  const searchParams = useSearchParams();
  const snippetId = searchParams.get('snippet');
  
  const [language, setLanguage] = useState<SupportedLanguage>('javascript');
  const [code, setCode] = useState(() => resolvePlaygroundCode('javascript'));
  const [stdin, setStdin] = useState('');
  const [showStdin, setShowStdin] = useState(false);
  const [output, setOutput] = useState('');
  const [execResult, setExecResult] = useState<ExecutionResult | null>(null);
  const [execStatus, setExecStatus] = useState<ExecutionStatus>('ready');
  const [mobileTab, setMobileTab] = useState<'editor' | 'output'>('editor');
  const [isRunning, setIsRunning] = useState(false);
  const [lastRunSuccess, setLastRunSuccess] = useState<boolean | null>(null);
  const [resetUndo, setResetUndo] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState("Running...");
  const [emptyMsg, setEmptyMsg] = useState("Run your code to see results and get roasted!");
  const { isRoasting, roastStatus, roastData, roastError, handleRoast, clearRoast } = useRoast();
  const { playMemeSound } = useMemeSound();
  const [humorPref, setHumorPref] = useState<HumorPreference>('general');
  const [learningLanguage, setLearningLanguage] = useState<SupportedLanguage>('javascript');
  const runActionRef = useRef<() => void>(() => {});

  const beginnerTip = translateBeginnerError(output || roastError, language);

  const handleResetCode = () => {
    const defaultCode = LANGUAGES[language].defaultStarterCode;
    setResetUndo(code);
    setCode(defaultCode);
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(getDraftKey(language));
        localStorage.removeItem(`draft_playground_${language}`);
      } catch {}
    }
    setOutput('');
    setExecResult(null);
    setExecStatus('ready');
    clearRoast();
  };

  const handleUndoReset = () => {
    if (resetUndo === null) return;
    setCode(resetUndo);
    try {
      localStorage.setItem(getDraftKey(language), resetUndo);
    } catch {}
    setResetUndo(null);
  };

  useEffect(() => {
    async function loadPref() {
      const supabaseClient = createClient();
      const { data: { user } } = await supabaseClient.auth.getUser();
      if (user) {
        const { data: profile } = await supabaseClient
          .from('profiles')
          .select('humor_preference, learning_language')
          .eq('id', user.id)
          .single();
        if (profile?.humor_preference) {
          setHumorPref(normalizeHumorPreference(profile.humor_preference));
        }
        if (profile?.learning_language) {
          const normalized = normalizeSupportedLanguage(profile.learning_language);
          setLearningLanguage(normalized);
          if (!snippetId) {
            setLanguage(normalized);
            setCode(resolvePlaygroundCode(normalized));
          }
        }
      } else {
        // Handle guest user preferences from localStorage
        const storedHumor = localStorage.getItem('guest_humor');
        if (storedHumor) {
          setHumorPref(normalizeHumorPreference(storedHumor));
        }
        const storedLang = localStorage.getItem('guest_lang');
        if (storedLang) {
          const normalized = normalizeSupportedLanguage(storedLang);
          setLearningLanguage(normalized);
          if (!snippetId) {
            setLanguage(normalized);
            setCode(resolvePlaygroundCode(normalized));
          }
        }
      }
    }
    loadPref();
  }, [snippetId]);

  useEffect(() => {
    setEmptyMsg(getRandomEmptyMessage());
  }, []);

  useEffect(() => {
    if (snippetId) {
      let lesson = null;
      const lessons = getAllLessons(learningLanguage);
      const found = lessons.find(l => l.id.toString() === snippetId);
      if (found) {
        lesson = found;
      }
      
      if (lesson) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCode(lesson.codeExample);
        setLanguage(learningLanguage);
      }
    }
  }, [snippetId, learningLanguage]);

  const handleRun = async () => {
    setMobileTab('output');
    setIsRunning(true);
    setExecResult(null);
    setExecStatus('running');
    setOutput('Running...');
    clearRoast();

    try {
      const result = await runCode({
        language,
        code,
        stdin,
        onStatusChange: (status) => setExecStatus(status),
      });
      setExecResult(result);

      if (result.exitCode === 0 && !result.timedOut) {
        setLastRunSuccess(true);
        setOutput(result.stdout || 'Code ran successfully with no output.');
      } else {
        setLastRunSuccess(false);
        const errText = result.stderr || result.stdout || 'Execution failed.';
        setOutput(errText.startsWith('Error') ? errText : `Error: ${errText}`);
      }
    } catch {
      setLastRunSuccess(false);
      setExecStatus('ready');
      setOutput('Failed to execute code. Check your connection or try again later.');
    } finally {
      setIsRunning(false);
    }
  };

  const handleRoastMe = async () => {
    if (isRoasting || isRunning) return;
    setMobileTab('output');
    setLoadingMsg(getRandomLoadingMessage());
    const currentOutput = output || 'Code has not been run yet.';
    await handleRoast(code, currentOutput, lastRunSuccess ?? false, '', humorPref, language);
    playMemeSound(lastRunSuccess === true, humorPref);
  };

  useEffect(() => {
    runActionRef.current = handleRun;
  });

  const handleEditorMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      runActionRef.current();
    });
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] p-3 sm:p-4 md:p-8 gap-3 sm:gap-4 bg-background text-foreground font-sans w-full max-w-7xl mx-auto overflow-x-hidden">

      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-title font-bold text-foreground">Playground</h1>
          <p className="text-muted text-small">Write, run, and experiment with your code.</p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <select 
            value={language}
            aria-label="Programming Language"
            onChange={(e) => {
              const newLang = normalizeSupportedLanguage(e.target.value);
              setLanguage(newLang);
              setLearningLanguage(newLang);
              setCode(resolvePlaygroundCode(newLang));
              setOutput('');
              setExecResult(null);
              setExecStatus('ready');
              clearRoast();
            }}
            className="flex-1 sm:flex-none bg-surface border border-line rounded-lg p-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong focus:border-accent-strong cursor-pointer min-w-[130px]"
          >
            {LANGUAGE_LIST.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.label}
              </option>
            ))}
          </select>
          
          <select 
            value={humorPref}
            aria-label="Humor Language"
            onChange={async (e) => {
              const val = normalizeHumorPreference(e.target.value);
              setHumorPref(val);
              localStorage.setItem('guest_humor', val);
              const supabaseClient = createClient();
              const { data: { user } } = await supabaseClient.auth.getUser();
              if (user) {
                await supabaseClient.from('profiles').update({ humor_preference: val }).eq('id', user.id);
              }
            }}
            className="flex-1 sm:flex-none bg-surface border border-line rounded-lg p-2 text-sm text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong focus:border-accent-strong cursor-pointer min-w-[125px]"
          >
            {HUMOR_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.nativeLabel}
              </option>
            ))}
          </select>
          
          <button
            type="button"
            onClick={handleResetCode}
            className={buttonClasses({ variant: 'ghost', size: 'sm', className: 'col-span-2 sm:col-span-1 gap-1.5' })}
            title="Reset code back to original template"
            aria-label="Reset code to default"
          >
            <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleRoastMe}
            disabled={isRoasting || isRunning}
            className={buttonClasses({ variant: 'secondary', size: 'sm', className: 'col-span-1' })}
          >
            {isRoasting ? 'Roasting…' : 'Roast me'}
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className={buttonClasses({ variant: 'primary', size: 'sm', className: 'col-span-1' })}
          >
            {isRunning ? 'Running…' : 'Run'}
          </button>
        </div>
      </div>

      {resetUndo !== null && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 rounded-control border border-line bg-surface px-3 py-2 text-small text-muted"
        >
          <span>Draft cleared</span>
          <button
            type="button"
            onClick={handleUndoReset}
            className="focus-ring rounded-control px-2 py-1 font-medium text-accent-strong hover:bg-surface-raised"
          >
            Undo
          </button>
        </div>
      )}

      {/* Mobile Tab Switcher */}
      <div className="flex lg:hidden bg-surface border border-line rounded-card p-1 gap-1 shrink-0">
        <button
          type="button"
          onClick={() => setMobileTab('editor')}
          aria-pressed={mobileTab === 'editor'}
          className={`focus-ring flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-control py-2 text-small font-medium transition-colors ${
            mobileTab === 'editor'
              ? 'bg-accent-soft text-accent-strong'
              : 'text-muted hover:text-foreground'
          }`}
          aria-label="Switch to Code Editor"
        >
          <Code2 size={14} aria-hidden="true" />
          <span>Code editor</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('output')}
          aria-pressed={mobileTab === 'output'}
          className={`focus-ring flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-control py-2 text-small font-medium transition-colors ${
            mobileTab === 'output'
              ? 'bg-accent-soft text-accent-strong'
              : 'text-muted hover:text-foreground'
          }`}
          aria-label="Switch to Output"
        >
          <Terminal size={14} aria-hidden="true" />
          <span>Output</span>
          {(output || roastData || isRoasting) && (
            <span className="h-2 w-2 rounded-full bg-warning" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Main Workspace */}
      <div className="flex flex-col lg:flex-row gap-4 h-full min-h-0">
        
        {/* Editor Area */}
        <div className={`flex-1 border border-line rounded-card overflow-hidden bg-surface flex-col min-h-[300px] ${mobileTab === 'editor' ? 'flex' : 'hidden lg:flex'}`}>
          <div className="bg-surface border-b border-line p-2 px-4 flex items-center justify-between gap-2">
            <div className="flex items-center">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-danger/80"></div>
                <div className="w-3 h-3 rounded-full bg-warning/80"></div>
                <div className="w-3 h-3 rounded-full bg-success/80"></div>
              </div>
              <span className="ml-4 text-xs font-mono text-muted">{LANGUAGES[language].fileName}</span>
            </div>
            <div className="flex items-center gap-2">
              {language !== 'sql' && (
                <button
                  type="button"
                  onClick={() => setShowStdin((prev) => !prev)}
                  className={`px-2 py-1 rounded-control text-label font-medium border transition-colors focus-ring ${
                    showStdin || stdin.length > 0
                      ? 'bg-accent-soft border-accent-strong/50 text-accent-strong'
                      : 'bg-surface-raised border-line-strong text-muted hover:text-foreground'
                  }`}
                >
                  {showStdin ? 'Hide Stdin' : 'Custom Input (stdin)'}
                </button>
              )}
              <span className="hidden sm:inline text-label font-mono text-faint">Ctrl/Cmd+Enter</span>
            </div>
          </div>
          {showStdin && language !== 'sql' && (
            <div className="border-b border-line bg-background/70 px-4 py-2.5">
              <label htmlFor="playground-stdin" className="block text-label font-medium text-muted mb-1">
                Standard Input (stdin)
              </label>
              <textarea
                id="playground-stdin"
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                rows={2}
                placeholder="Enter input lines passed to your program..."
                className="w-full bg-surface border border-line rounded-lg px-3 py-1.5 text-xs font-mono text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong focus:border-accent-strong resize-y"
              />
            </div>
          )}
          <div className="flex-1 relative">
            <Editor
              height="100%"
              language={LANGUAGES[language].monacoId}
              theme="codelol-dark"
              beforeMount={(monaco) => defineCodeLolMonacoTheme(monaco)}
              onMount={handleEditorMount}
              value={code}
              onChange={(value) => {
                const val = value || '';
                setCode(val);
                if (typeof window !== 'undefined') {
                  try {
                    localStorage.setItem(getDraftKey(language), val);
                  } catch {}
                }
              }}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: 'var(--font-geist-mono), monospace',
                padding: { top: 16, bottom: 16 },
                scrollBeyondLastLine: false,
                roundedSelection: false,
              }}
            />
          </div>
        </div>

        {/* Output Console Area */}
        <div 
          role="region"
          aria-live="polite"
          aria-label="Code execution output"
          className={`lg:w-1/3 flex-col gap-4 h-full lg:h-auto shrink-0 ${mobileTab === 'output' ? 'flex min-h-[300px]' : 'hidden lg:flex'}`}
        >
          <AiRoastControls
            humorPref={humorPref}
            onHumorPrefChange={async (val) => {
              setHumorPref(val);
              localStorage.setItem('guest_humor', val);
              const supabaseClient = createClient();
              const { data: { user } } = await supabaseClient.auth.getUser();
              if (user) {
                await supabaseClient.from('profiles').update({ humor_preference: val }).eq('id', user.id);
              }
            }}
            language={language}
            showAiMode={false}
          />
          {(execResult || execStatus !== 'ready') && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-card bg-surface border border-line text-label font-mono text-foreground shrink-0">
              <span className="flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    execResult && execResult.exitCode !== 0
                      ? 'bg-danger'
                      : isRunning
                        ? 'bg-accent'
                        : 'bg-success'
                  }`}
                />
                {formatStatusLabel(execStatus, language)}
              </span>
              {execResult && (
                <span className="text-muted">
                  {execResult.engine} · {execResult.runtimeMs}ms
                </span>
              )}
            </div>
          )}
          {execResult?.sqlTables && execResult.sqlTables.length > 0 && (
            <div className="rounded-card border border-line bg-surface p-3 space-y-3 max-h-56 overflow-auto shrink-0">
              {execResult.sqlTables.map((table, idx) => (
                <div key={idx} className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono border-collapse">
                    <thead>
                      <tr className="border-b border-line-strong text-accent-strong">
                        {table.columns.map((col, cIdx) => (
                          <th key={cIdx} className="py-1.5 px-2 font-semibold">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.values.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-line/70 text-foreground">
                          {row.map((cell, cellIdx) => (
                            <td key={cellIdx} className="py-1 px-2 whitespace-nowrap">
                              {cell === null ? <span className="text-faint italic">NULL</span> : String(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )}
          {/* Beginner Friendly Guidance Tip */}
          {beginnerTip && (
            <div data-testid="playground-beginner-tip" className="p-3.5 rounded-card bg-warning/10 border border-warning/30 text-foreground text-small flex items-start gap-2.5 shrink-0">
              <Lightbulb size={16} className="mt-0.5 shrink-0 text-warning" aria-hidden="true" />
              <div>
                <p className="font-semibold text-warning">{beginnerTip.title}</p>
                <p className="text-foreground mt-0.5 leading-relaxed">{beginnerTip.hint}</p>
              </div>
            </div>
          )}
          <div data-testid="playground-roast-stage" className="relative flex-1 min-h-[200px]">
          <AnimatePresence mode="wait">
            {isRoasting && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col border border-accent-strong/30 rounded-card overflow-hidden bg-accent-soft flex-1 min-h-[150px] justify-center items-center p-8 absolute inset-0"
              >
                <Bugsy size={80} mood="dizzy" />
                <p className="text-accent-strong font-semibold text-center mt-4">{roastStatus === 'Roasting...' ? loadingMsg : roastStatus}</p>
              </motion.div>
            )}
            
            {roastError && (
              <motion.div 
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col border border-danger/40 rounded-card overflow-hidden bg-danger/10 flex-1 min-h-[150px] justify-center items-center p-8 text-center absolute inset-0 z-10"
              >
                <XCircle size={32} className="mb-2 text-danger" aria-hidden="true" />
                <p className="font-display font-semibold text-danger mb-2">Failed to roast</p>
                <p className="text-muted text-small">{roastError}</p>
                <button
                  type="button"
                  onClick={clearRoast}
                  className={buttonClasses({ variant: 'secondary', size: 'sm', className: 'mt-4' })}
                >
                  Dismiss
                </button>
              </motion.div>
            )}
            
            {roastData && !isRoasting && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full flex-1"
              >
                <RoastCard 
                  roast={roastData.roast}
                  fix={roastData.fix}
                  mood={roastData.mood}
                  gifUrl={roastData.gifUrl}
                  output={output}
                  language={language}
                  source={roastData.source}
                  onDismiss={clearRoast}
                  onReplayAudio={
                    roastData.gifUrl && !isVideoUrl(roastData.gifUrl)
                      ? () => {
                          if (lastRunSuccess !== null) {
                            playMemeSound(lastRunSuccess, humorPref);
                          }
                        }
                      : undefined
                  }
                />
              </motion.div>
            )}

            {!roastData && !isRoasting && !roastError && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col border-2 border-dashed border-line rounded-card flex-1 min-h-[150px] justify-center items-center p-8 text-center text-muted absolute inset-0"
              >
                <Bugsy size={64} mood="thinking" className="opacity-50 mb-4" />
                <p>{emptyMsg}</p>
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default function PlaygroundPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[calc(100dvh-8rem)] items-center justify-center"><Spinner label="Loading playground" /></div>}>
      <PlaygroundContent />
    </Suspense>
  );
}
