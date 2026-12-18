// agent-notes: { ctx: "Interactive multi-language Playground with drafts, beginner error tips, and AI roasts", deps: ["@monaco-editor/react", "@/lib/executor", "@/lib/beginnerErrors", "@/hooks/useRoast"], state: "active", last: "sato@2026-11-26" }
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
  const [isCoolingDown, setIsCoolingDown] = useState(false);
  const [lastRunSuccess, setLastRunSuccess] = useState<boolean | null>(null);
  const [loadingMsg, setLoadingMsg] = useState("Cooking... 🔥");
  const [emptyMsg, setEmptyMsg] = useState("Run your code to see results and get roasted!");
  const { isRoasting, roastStatus, roastData, roastError, handleRoast, clearRoast } = useRoast();
  const { playMemeSound } = useMemeSound();
  const [humorPref, setHumorPref] = useState<HumorPreference>('general');
  const [learningLanguage, setLearningLanguage] = useState<SupportedLanguage>('javascript');
  const runActionRef = useRef<() => void>(() => {});

  const beginnerTip = translateBeginnerError(output || roastError, language);

  const handleResetCode = () => {
    const defaultCode = LANGUAGES[language].defaultStarterCode;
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

  const handleRunAndRoast = async () => {
    setMobileTab('output');
    setIsRunning(true);
    setExecResult(null);
    setExecStatus('running');
    setLoadingMsg(getRandomLoadingMessage());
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
        const finalOutput = result.stdout || 'Code ran successfully with no output.';
        setOutput(finalOutput);
        
        // Wait for roast and GIF to fully load
        await handleRoast(code, finalOutput, true, '', humorPref, language);
        // Play audio exactly when UI updates
        playMemeSound(true, humorPref);
        
      } else {
        setLastRunSuccess(false);
        const errText = result.stderr || result.stdout || 'Execution failed.';
        const errorOutput = errText.startsWith('Error') ? errText : `Error: ${errText}`;
        setOutput(errorOutput);
        
        // Wait for roast and GIF to fully load
        await handleRoast(code, errorOutput, false, '', humorPref, language);
        // Play audio exactly when UI updates
        playMemeSound(false, humorPref);
      }
    } catch {
      setLastRunSuccess(false);
      setExecStatus('ready');
      setOutput('Failed to execute code. Check your connection or try again later.');
      // Wait for roast and GIF to fully load
      await handleRoast(code, 'Failed to execute code.', false, '', humorPref, language);
      // Play audio exactly when UI updates
      playMemeSound(false, humorPref);
    } finally {
      setIsRunning(false);
      setIsCoolingDown(true);
      setTimeout(() => setIsCoolingDown(false), 2000);
    }
  };

  runActionRef.current = handleRunAndRoast;

  const handleEditorMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      runActionRef.current();
    });
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] p-3 sm:p-4 md:p-8 gap-3 sm:gap-4 bg-zinc-950 text-zinc-50 font-sans w-full max-w-7xl mx-auto overflow-x-hidden">
      
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Code Playground</h1>
          <p className="text-zinc-400 text-sm">Write, run, and experiment with your code.</p>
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
            className="flex-1 sm:flex-none bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-sm text-zinc-200 focus:outline-none focus:border-purple-500 cursor-pointer min-w-[130px]"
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
            className="flex-1 sm:flex-none bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-sm text-zinc-400 focus:outline-none focus:border-purple-500 cursor-pointer min-w-[125px]"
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
            className="col-span-2 sm:col-span-1 p-2 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            title="Reset code back to original template"
            aria-label="Reset code to default"
          >
            <span>↺</span>
            <span>Reset</span>
          </button>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRunAndRoast}
            disabled={isRoasting || isRunning || isCoolingDown}
            className={`col-span-2 sm:col-span-1 w-full sm:w-auto bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-5 sm:px-6 rounded-lg transition-colors flex items-center justify-center gap-2 ${isRoasting || isRunning || isCoolingDown ? 'opacity-50 cursor-not-allowed' : 'shadow-lg shadow-purple-600/30'}`}
          >
            {isRoasting || isRunning
              ? '⏳ Compiling... please wait'
              : isCoolingDown
                ? '⏳ Cooldown (2s)...'
                : 'Submit & Roast (Run) 🚀🔥'}
          </motion.button>
        </div>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="flex lg:hidden bg-zinc-900 border border-zinc-800 rounded-xl p-1 gap-1 shrink-0">
        <button
          type="button"
          onClick={() => setMobileTab('editor')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
            mobileTab === 'editor'
              ? 'bg-purple-600 text-white shadow'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
          aria-label="Switch to Code Editor"
        >
          <span>💻 Code Editor</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('output')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
            mobileTab === 'output'
              ? 'bg-purple-600 text-white shadow'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
          aria-label="Switch to Output and Roast"
        >
          <span>⚡ Output & Roast</span>
          {(output || roastData || isRoasting) && (
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          )}
        </button>
      </div>

      {/* Main Workspace */}
      <div className="flex flex-col lg:flex-row gap-4 h-full min-h-0">
        
        {/* Editor Area */}
        <div className={`flex-1 border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900 shadow-lg flex-col min-h-[300px] ${mobileTab === 'editor' ? 'flex' : 'hidden lg:flex'}`}>
          <div className="bg-zinc-900 border-b border-zinc-800 p-2 px-4 flex items-center justify-between gap-2">
            <div className="flex items-center">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="ml-4 text-xs font-mono text-zinc-400">{LANGUAGES[language].fileName}</span>
            </div>
            <div className="flex items-center gap-2">
              {language !== 'sql' && (
                <button
                  type="button"
                  onClick={() => setShowStdin((prev) => !prev)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold border transition-colors ${
                    showStdin || stdin.length > 0
                      ? 'bg-purple-500/15 border-purple-500/40 text-purple-300'
                      : 'bg-zinc-800/80 border-zinc-700 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {showStdin ? 'Hide Stdin' : 'Custom Input (stdin)'}
                </button>
              )}
              <span className="hidden sm:inline text-[11px] font-mono text-zinc-500">Ctrl+Enter</span>
            </div>
          </div>
          {showStdin && language !== 'sql' && (
            <div className="border-b border-zinc-800 bg-zinc-950/70 px-4 py-2.5">
              <label htmlFor="playground-stdin" className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                Standard Input (stdin)
              </label>
              <textarea
                id="playground-stdin"
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                rows={2}
                placeholder="Enter input lines passed to your program..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-purple-500 resize-y"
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
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono text-zinc-300 shrink-0">
              <span className="flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    execResult && execResult.exitCode !== 0
                      ? 'bg-red-400'
                      : isRunning
                        ? 'bg-purple-400 animate-pulse'
                        : 'bg-emerald-400'
                  }`}
                />
                {formatStatusLabel(execStatus, language)}
              </span>
              {execResult && (
                <span className="text-zinc-400">
                  {execResult.engine} · {execResult.runtimeMs}ms
                </span>
              )}
            </div>
          )}
          {execResult?.sqlTables && execResult.sqlTables.length > 0 && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 p-3 space-y-3 max-h-56 overflow-auto shrink-0">
              {execResult.sqlTables.map((table, idx) => (
                <div key={idx} className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-700 text-purple-300">
                        {table.columns.map((col, cIdx) => (
                          <th key={cIdx} className="py-1.5 px-2 font-semibold">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.values.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-zinc-800/70 text-zinc-200">
                          {row.map((cell, cellIdx) => (
                            <td key={cellIdx} className="py-1 px-2 whitespace-nowrap">
                              {cell === null ? <span className="text-zinc-500 italic">NULL</span> : String(cell)}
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
          {execResult && (execResult.stdout || execResult.stderr) && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/90 p-3 space-y-2 max-h-48 overflow-auto shrink-0 font-mono text-xs">
              {execResult.stdout && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                    Output (stdout)
                  </span>
                  <pre className="text-cyan-300 whitespace-pre-wrap break-words">{execResult.stdout}</pre>
                </div>
              )}
              {execResult.stderr && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block mb-1">
                    Compiler / Runtime Error (stderr)
                  </span>
                  <pre className="text-rose-300 whitespace-pre-wrap break-words">{execResult.stderr}</pre>
                </div>
              )}
            </div>
          )}
          {/* Beginner Friendly Guidance Tip */}
          {beginnerTip && (
            <div data-testid="playground-beginner-tip" className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5 shadow-sm shrink-0">
              <span className="text-base flex-shrink-0">💡</span>
              <div>
                <p className="font-extrabold text-amber-300 uppercase tracking-wider">{beginnerTip.title}</p>
                <p className="text-zinc-200 mt-0.5 leading-relaxed">{beginnerTip.hint}</p>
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
                className="flex flex-col border border-purple-500/30 rounded-xl overflow-hidden bg-purple-950/20 shadow-lg shadow-purple-500/10 flex-1 min-h-[150px] justify-center items-center p-8 absolute inset-0"
              >
                <Bugsy size={80} mood="dizzy" />
                <p className="text-amber-400 font-bold animate-pulse text-center mt-4">{roastStatus === 'Roasting...' ? loadingMsg : roastStatus}</p>
              </motion.div>
            )}
            
            {roastError && (
              <motion.div 
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col border border-red-500/30 rounded-xl overflow-hidden bg-red-950/20 shadow-lg shadow-red-500/10 flex-1 min-h-[150px] justify-center items-center p-8 text-center absolute inset-0 z-10"
              >
                <div className="text-4xl mb-2">❌</div>
                <p className="text-red-400 font-bold mb-2">Failed to Roast</p>
                <p className="text-red-300 text-sm">{roastError}</p>
                <button 
                  onClick={clearRoast}
                  className="mt-4 px-4 py-2 bg-red-900/50 hover:bg-red-800/50 text-red-200 rounded-lg text-sm transition-colors"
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
                className="flex flex-col border-2 border-dashed border-zinc-800 rounded-xl flex-1 min-h-[150px] justify-center items-center p-8 text-center text-zinc-500 absolute inset-0"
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
    <Suspense fallback={<div className="flex items-center justify-center h-[calc(100vh-4rem)]">Loading playground...</div>}>
      <PlaygroundContent />
    </Suspense>
  );
}
