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
    <div className="flex flex-col min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] p-3 sm:p-5 md:p-8 gap-4 text-[#F5F2EB] font-sans w-full max-w-7xl mx-auto overflow-x-hidden">
      
      {/* Studio Header and Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="credit-label block mb-1">STUDIO // THE SCREENING ROOM</span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F5F2EB]">Code Playground</h1>
        </div>
        
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 w-full sm:w-auto">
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
            className="flex-1 sm:flex-none bg-[rgba(18,18,22,0.85)] border border-white/[0.12] rounded-full px-3.5 py-2 text-sm font-medium text-[#F5F2EB] focus:outline-none focus:border-[#E5B84B] cursor-pointer min-w-[130px]"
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
            className="flex-1 sm:flex-none bg-[rgba(18,18,22,0.85)] border border-white/[0.12] rounded-full px-3.5 py-2 text-sm font-medium text-[#8E8E93] focus:outline-none focus:border-[#E5B84B] cursor-pointer min-w-[125px]"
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
            className="col-span-2 sm:col-span-1 py-2 px-4 rounded-full smoked-glass text-[#F5F2EB] hover:border-white/25 transition-colors text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            title="Reset code back to original template"
            aria-label="Reset code to default"
          >
            <span>↺</span>
            <span>Reset</span>
          </button>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleRunAndRoast}
            disabled={isRoasting || isRunning || isCoolingDown}
            className={`relative overflow-hidden col-span-2 sm:col-span-1 w-full sm:w-auto bg-[#F5F2EB] hover:bg-[#E5B84B] text-[#08080A] font-bold py-2 px-5 sm:px-6 rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer ${isRoasting || isRunning || isCoolingDown ? 'opacity-60 cursor-not-allowed' : 'shadow-[0_0_24px_rgba(229,184,75,0.22)]'}`}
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
      <div className="flex lg:hidden smoked-glass rounded-full p-1 gap-1 shrink-0">
        <button
          type="button"
          onClick={() => setMobileTab('editor')}
          className={`flex-1 py-2 text-xs font-bold rounded-full transition-all flex items-center justify-center gap-1.5 ${
            mobileTab === 'editor'
              ? 'bg-[#F5F2EB] text-[#08080A]'
              : 'text-[#8E8E93] hover:text-[#F5F2EB]'
          }`}
          aria-label="Switch to Code Editor"
        >
          <span>💻 Code Editor</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('output')}
          className={`flex-1 py-2 text-xs font-bold rounded-full transition-all flex items-center justify-center gap-1.5 ${
            mobileTab === 'output'
              ? 'bg-[#E5B84B] text-[#08080A]'
              : 'text-[#8E8E93] hover:text-[#F5F2EB]'
          }`}
          aria-label="Switch to Output and Roast"
        >
          <span>⚡ Output & Roast</span>
          {(output || roastData || isRoasting) && (
            <span className="w-2 h-2 rounded-full bg-[#FF2E3B] animate-pulse" />
          )}
        </button>
      </div>

      {/* Main Workspace */}
      <div className="flex flex-col lg:flex-row gap-5 h-full min-h-0">
        
        {/* Left Panel: Smoked-Glass Studio Editor */}
        <div className={`relative flex-1 smoked-glass rounded-3xl overflow-hidden flex-col min-h-[320px] shadow-[0_24px_64px_rgba(0,0,0,0.55)] ${mobileTab === 'editor' ? 'flex' : 'hidden lg:flex'}`}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent z-10" />
          <div className="bg-white/[0.03] border-b border-white/[0.08] p-2.5 px-4 flex items-center justify-between gap-2">
            <div className="flex items-center">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF2E3B]/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#E5B84B]/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#6366F1]/80"></div>
              </div>
              <span className="ml-4 text-xs font-mono text-[#8E8E93]">{LANGUAGES[language].fileName}</span>
            </div>
            <div className="flex items-center gap-2">
              {language !== 'sql' && (
                <button
                  type="button"
                  onClick={() => setShowStdin((prev) => !prev)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                    showStdin || stdin.length > 0
                      ? 'bg-[#E5B84B]/20 border-[#E5B84B]/50 text-[#E5B84B]'
                      : 'bg-white/[0.04] border-white/[0.10] text-[#8E8E93] hover:text-[#F5F2EB]'
                  }`}
                >
                  {showStdin ? 'Hide Stdin' : 'Custom Input (stdin)'}
                </button>
              )}
              <span className="hidden sm:inline text-[11px] font-mono text-[#8E8E93]">Ctrl+Enter</span>
            </div>
          </div>
          {showStdin && language !== 'sql' && (
            <div className="border-b border-white/[0.08] bg-[#08080A]/80 px-4 py-2.5">
              <label htmlFor="playground-stdin" className="block text-[11px] font-semibold uppercase tracking-wider text-[#8E8E93] mb-1">
                Standard Input (stdin)
              </label>
              <textarea
                id="playground-stdin"
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                rows={2}
                placeholder="Enter input lines passed to your program..."
                className="w-full bg-[#0C0C10] border border-white/[0.1] rounded-xl px-3 py-1.5 text-xs font-mono text-[#F5F2EB] focus:outline-none focus:border-[#E5B84B] resize-y"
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
          {/* Beginner Friendly Guidance Tip */}
          {beginnerTip && (
            <div data-testid="playground-beginner-tip" className="p-3.5 rounded-2xl smoked-glass border-[#E5B84B]/30 text-[#F5F2EB] text-xs flex items-start gap-2.5 shrink-0">
              <span className="text-base flex-shrink-0">💡</span>
              <div>
                <p className="font-bold text-[#E5B84B] uppercase tracking-wider">{beginnerTip.title}</p>
                <p className="text-[#8E8E93] mt-0.5 leading-relaxed">{beginnerTip.hint}</p>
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
                className="flex flex-col smoked-glass rounded-3xl overflow-hidden border-[#6366F1]/40 shadow-[0_0_40px_rgba(99,102,241,0.18)] flex-1 min-h-[150px] justify-center items-center p-8 absolute inset-0"
              >
                <Bugsy size={80} mood="dizzy" />
                <p className="text-[#E5B84B] font-display font-bold animate-pulse text-center mt-4">{roastStatus === 'Roasting...' ? loadingMsg : roastStatus}</p>
              </motion.div>
            )}
            
            {roastError && (
              <motion.div 
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col smoked-glass rounded-3xl overflow-hidden border-[#FF2E3B]/45 shadow-[0_0_40px_rgba(255,46,59,0.18)] flex-1 min-h-[150px] justify-center items-center p-8 text-center absolute inset-0 z-10"
              >
                <div className="text-4xl mb-2">❌</div>
                <p className="font-display text-[#FF2E3B] font-bold mb-2">Failed to Roast</p>
                <p className="text-[#F5F2EB]/80 text-sm">{roastError}</p>
                <button 
                  onClick={clearRoast}
                  className="mt-4 px-5 py-2 bg-white/[0.08] hover:bg-white/[0.16] text-[#F5F2EB] rounded-full text-sm font-semibold transition-colors cursor-pointer"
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
                  verdict={roastData.verdict}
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
                className="flex flex-col smoked-glass border-dashed border-white/[0.12] rounded-3xl flex-1 min-h-[180px] justify-center items-center p-8 text-center text-[#8E8E93] absolute inset-0"
              >
                <Bugsy size={64} mood="thinking" className="opacity-60 mb-4" />
                <span className="credit-label mb-2">THE SCREENING ROOM</span>
                <p className="text-sm">{emptyMsg}</p>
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
