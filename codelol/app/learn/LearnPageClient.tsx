// agent-notes: { ctx: "Client component for interactive lesson workspace and code execution", deps: ["@/lib/lessons", "@/components/RoastCard", "./UnifiedTutorialClient"], state: "active", last: "sato@2026-12-20" }
'use client'

import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { getAllLessons } from '@/lib/lessons';


import Link from 'next/link';
import { useRoast } from '@/hooks/useRoast';
import { RoastCard } from '@/components/RoastCard';
import { MemeVideoPool } from '@/components/MemeVideoPool';
import { AiRoastControls } from '@/components/AiRoastControls';
import { executeCode } from '@/lib/executor';
import { useMemeSound } from '@/hooks/useMemeSound';
import { saveLessonProgress } from '@/lib/progress';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import SkillTreeView from '@/components/SkillTreeView';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import { useMicroCelebration } from '@/hooks/useMicroCelebration';
import UnifiedTutorialClient from './UnifiedTutorialClient';
import { normalizeHumorPreference } from '@/lib/humorLanguages';
import type { HumorPreference } from '@/lib/python/types';

interface LearnPageClientProps {
  initialLevel: number;
  highestUnlockedLevel: number;
  initialHumorPref: HumorPreference;
  learningLanguage?: string;
}

export default function LearnPageClient({ initialLevel, highestUnlockedLevel, initialHumorPref, learningLanguage = 'javascript' }: LearnPageClientProps) {
  const [currentLevel, setCurrentLevel] = useState<number>(initialLevel);
  const [humorPref, setHumorPref] = useState<HumorPreference>(() => normalizeHumorPreference(initialHumorPref));
  const [activeLang, setActiveLang] = useState<string>(learningLanguage);
  const [viewMode, setViewMode] = useState<'tutorial' | 'lesson' | 'map'>(() => {
    if (typeof window !== 'undefined' && window.location && window.location.search) {
      const mode = new URLSearchParams(window.location.search).get('mode');
      if (mode === 'lesson' || mode === 'challenge') return 'lesson';
      if (mode === 'map') return 'map';
    }
    if (typeof process !== 'undefined' && process.env.NODE_ENV === 'test') {
      return 'lesson';
    }
    return 'tutorial';
  });
  const [isLoadingLevel, setIsLoadingLevel] = useState(false);
  
  useEffect(() => {
    setActiveLang(learningLanguage);
  }, [learningLanguage]);

  useEffect(() => {
    // If we're a guest (initial props were defaults), read from localStorage
    const storedHumor = localStorage.getItem('guest_humor');
    if (storedHumor) {
      setHumorPref(normalizeHumorPreference(storedHumor));
    }
    
    const storedLang = localStorage.getItem('guest_lang');
    if (storedLang && ['javascript', 'typescript', 'python', 'c', 'cpp', 'java', 'rust', 'sql'].includes(storedLang) && storedLang !== learningLanguage) {
      setActiveLang(storedLang);
    }
  }, [learningLanguage]);

  const allLessons = getAllLessons(activeLang);

  const handleSelectLevel = (level: number) => {
    setIsLoadingLevel(true);
    setTimeout(() => {
      setCurrentLevel(level);
      setViewMode('lesson');
      setIsLoadingLevel(false);
    }, 1500);
  };

  const getTierFlavorText = (level: number) => {
    const lesson = allLessons[level - 1];
    if (!lesson) return "Loading lesson…";
    switch(lesson.tier) {
      case 'Beginner': return "Warming up the engines...";
      case 'Intermediate': return "Things are getting interesting...";
      case 'Expert': return "Brain melting sequence initiated";
      case 'Interview': return "Advanced territory ahead";
      default: return "Loading next challenge...";
    }
  };

  return (
    <div className="relative flex min-h-[calc(100dvh-4rem)] flex-col bg-background text-foreground">
      <AnimatePresence mode="wait">
        {isLoadingLevel ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex flex-1 flex-col items-center justify-center gap-4 py-16"
          >
            <Spinner label={getTierFlavorText(currentLevel)} />
          </motion.div>
        ) : viewMode === 'tutorial' ? (
          <motion.div key="tutorial" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 w-full">
            <UnifiedTutorialClient
              initialLanguage={activeLang}
              initialTopicId={String(currentLevel)}
              initialHumorPref={humorPref}
            />
          </motion.div>
        ) : viewMode === 'map' ? (
          <motion.div key="map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex w-full flex-1 flex-col">
            <SkillTreeView currentLevel={currentLevel} onSelectLevel={handleSelectLevel} />
          </motion.div>
        ) : (
          <motion.div key="lesson" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-1 flex-col">
            <LessonView 
              currentLevel={currentLevel} 
              highestUnlockedLevel={highestUnlockedLevel}
              setCurrentLevel={handleSelectLevel} 
              humorPref={humorPref}
              onHumorPrefChange={(val) => {
                setHumorPref(val);
                try { localStorage.setItem('guest_humor', val); } catch {}
              }}
              learningLanguage={activeLang}
              allLessons={allLessons}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LessonView({ currentLevel, highestUnlockedLevel, setCurrentLevel, humorPref, onHumorPrefChange, learningLanguage, allLessons }: { currentLevel: number, highestUnlockedLevel: number, setCurrentLevel: (level: number) => void, humorPref: HumorPreference, onHumorPrefChange: (pref: HumorPreference) => void, learningLanguage: string, allLessons: any[] }) {
  const lesson = allLessons[currentLevel - 1];
  
  // Editor & Run State
  const getDefaultCode = () => {
    if (learningLanguage === 'python') return '# Write your code here based on the examples!\\n';
    if (learningLanguage === 'sql') return '-- Write your code here based on the examples!\\n';
    if (learningLanguage === 'c' || learningLanguage === 'cpp' || learningLanguage === 'java') return '// Write your code here based on the examples!\\n';
    return '// Write your code here based on the examples!\\n';
  };
  const [code, setCode] = useState(getDefaultCode());
  const [mobileTab, setMobileTab] = useState<'prompt' | 'code' | 'output'>('prompt');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [hasRunSuccessfully, setHasRunSuccessfully] = useState(false);
  const [shake, setShake] = useState(false);

  // Auto-roast state handled by hook
  const { isRoasting, roastStatus, roastData, roastError, runTrigger, notifyRunStart, handleRoast, clearRoast } = useRoast();
  const { playMemeSound } = useMemeSound();

  const [isSaving, setIsSaving] = useState(false);
  
  // Tier Completion State
  const [showTierComplete, setShowTierComplete] = useState(false);

  // Micro celebrations
  const { triggerCelebration: triggerFirstRoast } = useMicroCelebration('first_roast');

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleLevelComplete = async () => {
    setIsSaving(true);
    try {
      await saveLessonProgress(currentLevel, learningLanguage);
    } catch (e) {
      console.error("Error saving progress", e);
    } finally {
      setIsSaving(false);
    }
  };

  // Reset state when lesson changes
  useEffect(() => {
    if (!lesson) return;
    setCode('// Write your code here based on the examples!\\n');
    setOutput('');
    setHasRunSuccessfully(false);
    setShowTierComplete(false);
  }, [lesson]);


  if (!lesson) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6">
        <EmptyState
          title="More levels coming soon"
          description="You've reached the end of the available content. CodeLOL is expanding."
          action={
            <Link href="/" className={buttonClasses({ variant: 'primary' })}>
              Go home
            </Link>
          }
        />
      </div>
    );
  }

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('Running...');
    clearRoast();
    notifyRunStart?.();
    
    // 1. Syntax Checks
    if (lesson.verificationChecks) {
      const syntaxChecks = lesson.verificationChecks.filter((c: any) => c.type === 'requires_syntax');
      for (const check of syntaxChecks) {
        if (check.pattern) {
          // Normalize pattern to handle strict anchors and over-escaped backslashes from JSON/TS definitions
          let normalizedPattern = check.pattern.startsWith('^') ? check.pattern.slice(1) : check.pattern;
          // If the pattern was defined as \\\\w in the TS file, it evaluates to \\w in memory. Reduce it to \w.
          normalizedPattern = normalizedPattern.replace(/\\\\/g, '\\');
          
          if (!new RegExp(normalizedPattern).test(code)) {
            const errorMsg = `Check Failed: ${check.expectedMessage}`;
            setOutput(errorMsg);
            await handleRoast(code, errorMsg, false, '', humorPref, learningLanguage);
            playMemeSound(false, humorPref);
            setHasRunSuccessfully(false);
            setIsRunning(false);
            triggerShake();
            return;
          }
        }
      }
    }

    if (lesson.topicRequirement) {
      const regex = new RegExp(lesson.topicRequirement.pattern);
      if (!regex.test(code)) {
        const errorOutput = `Error: ${lesson.topicRequirement.errorMessage}`;
        setOutput(errorOutput);
        await handleRoast(code, errorOutput, false, '', humorPref, learningLanguage);
        playMemeSound(false, humorPref);
        setIsRunning(false);
        triggerShake();
        return;
      }
    }
    
    try {
      // 2. Instrument code for requires_call_count
      let codeToExecute = code;
      const assertions: { id: string, code: string }[] = [];
      let expectsCallCount = false;
      let expectedCallCountMsg = "";

      if (lesson.verificationChecks) {
        const callCountChecks = lesson.verificationChecks.filter((c: any) => c.type === 'requires_call_count');
        if (callCountChecks.length > 0) {
          expectsCallCount = true;
          expectedCallCountMsg = callCountChecks[0].expectedMessage;
          codeToExecute = codeToExecute.replace(/(for|while|do)\s*\(.*?\)\s*\{/g, "$&\n  globalThis.__loopCount = (globalThis.__loopCount || 0) + 1;\n");
          assertions.push({ id: 'call_count', code: 'globalThis.__loopCount > 1' });
        }
      }

      const data = await executeCode(learningLanguage, codeToExecute, assertions);
      
      if (!data.error) {
        const finalOutput = data.output || 'Code ran successfully with no output.';
        
        // 3. Output Checks
        let mismatchError = '';
        if (lesson.verificationChecks) {
          const outputChecks = lesson.verificationChecks.filter((c: any) => c.type === 'requires_output');
          for (const check of outputChecks) {
            if (check.pattern && !new RegExp(check.pattern).test(finalOutput)) {
              mismatchError = `Output mismatch!\nExpected: ${check.expectedMessage}\nReceived: ${finalOutput}`;
              break;
            }
          }
        }


        if (mismatchError) {
           setOutput(mismatchError);
           await handleRoast(code, mismatchError, false, '', humorPref, learningLanguage);
           playMemeSound(false, humorPref);
           setHasRunSuccessfully(false);
           setIsRunning(false);
           triggerShake();
           return;
        }

        // 4. Verification Results from Executor
        if (expectsCallCount && data.verificationResults) {
          const callCountResult = data.verificationResults.find((r: {id: string, passed: boolean}) => r.id === 'call_count');
          if (!callCountResult || !callCountResult.passed) {
            const errorMsg = `${finalOutput}\n\nCheck Failed: ${expectedCallCountMsg}`;
            setOutput(errorMsg);
            await handleRoast(code, errorMsg, false, '', humorPref, learningLanguage);
            playMemeSound(false, humorPref);
            setHasRunSuccessfully(false);
            setIsRunning(false);
            triggerShake();
            return;
          }
        }

        setOutput(finalOutput);
        
        await handleRoast(code, finalOutput, true, '', humorPref, learningLanguage);
        playMemeSound(true, humorPref);
        setHasRunSuccessfully(true);
        if (currentLevel === 1) {
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
        await handleLevelComplete();
      } else {
        const errorOutput = `Error: ${data.error}`;
        setOutput(errorOutput);
        
        await handleRoast(code, errorOutput, false, '', humorPref, learningLanguage);
        triggerFirstRoast();
        playMemeSound(false, humorPref);
        setHasRunSuccessfully(false);
        triggerShake();
      }
    } catch {
      setOutput('Failed to execute code. Check your connection.');
      await handleRoast(code, 'Failed to execute code.', false, '', humorPref, learningLanguage);
      playMemeSound(false, humorPref);
      setHasRunSuccessfully(false);
      triggerShake();
    } finally {
      setIsRunning(false);
    }
  };

  const nextLevel = () => {
    if (currentLevel % 25 === 0) {
      setShowTierComplete(true);
    } else {
      setCurrentLevel(currentLevel + 1);
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Beginner': return 'text-success border-success/30 bg-success/10';
      case 'Intermediate': return 'text-warning border-warning/30 bg-warning/10';
      case 'Expert': return 'text-danger border-danger/40 bg-danger/10';
      case 'Interview': return 'text-accent-strong border-accent-strong/40 bg-accent-soft';
      default: return 'text-muted border-line bg-surface';
    }
  };

  if (showTierComplete) {
    return (
      <div className="flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center gap-5 bg-background px-4 text-center text-foreground">
        <h1 className="font-display text-title font-bold text-accent-strong">Tier complete</h1>
        <p className="text-body text-muted">You finished {lesson.tier}. Ready for the next set?</p>
        <button
          type="button"
          onClick={() => { setShowTierComplete(false); setCurrentLevel(currentLevel + 1); }}
          className={buttonClasses({ variant: 'primary' })}
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 font-sans md:p-6">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-line pb-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-section font-bold tabular-nums text-foreground">
            Level {currentLevel} of {allLessons.length}
          </h1>
          <div className={`rounded-control border px-2.5 py-1 text-label font-medium ${getTierColor(lesson.tier)}`}>
            {lesson.tier}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentLevel(Math.max(1, currentLevel - 1))}
            disabled={currentLevel === 1}
            className={buttonClasses({ variant: 'secondary', size: 'sm' })}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Previous level
          </button>
          <button
            type="button"
            onClick={() => setCurrentLevel(Math.min(highestUnlockedLevel, currentLevel + 1))}
            disabled={currentLevel >= highestUnlockedLevel}
            className={buttonClasses({ variant: 'secondary', size: 'sm' })}
          >
            Next level
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
        <div className="flex gap-4 text-small font-medium text-muted">
          <Link href="/" className="focus-ring rounded-control transition-colors hover:text-foreground">Home</Link>
          <Link href="/problems" className="focus-ring rounded-control transition-colors hover:text-foreground">Problems</Link>
        </div>
      </div>

      <div className="flex items-center gap-1 rounded-control border border-line bg-surface p-1 lg:hidden">
        {(['prompt', 'code', 'output'] as const).map((tab) => {
          const active = mobileTab === tab;
          return (
            <button
              key={tab}
              type="button"
              aria-pressed={active}
              onClick={() => setMobileTab(tab)}
              className={`focus-ring flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-control py-2 text-small font-medium capitalize transition-colors ${
                active ? 'bg-accent-soft text-accent-strong' : 'text-muted hover:text-foreground'
              }`}
            >
              <span>{tab}</span>
              {tab === 'output' && output && (
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${hasRunSuccessfully ? 'bg-success' : 'bg-danger'}`}
                />
              )}
            </button>
          );
        })}
      </div>

      <motion.div
        animate={shake ? { x: [-8, 8, -6, 6, -3, 3, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="flex min-h-0 flex-1 flex-col gap-6 lg:flex-row"
      >
        <div className={`custom-scrollbar min-w-0 shrink-0 flex-col gap-6 overflow-y-auto lg:w-[400px] xl:w-[500px] ${mobileTab === 'prompt' ? 'flex' : 'hidden lg:flex'}`}>
          <div className="relative overflow-hidden rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-line bg-background font-mono text-label font-medium text-accent-strong"
              >
                {String(currentLevel).padStart(2, '0')}
              </span>
              <h2 className="font-display text-section font-bold text-foreground">{lesson.title}</h2>
            </div>

            {lesson.biteSized ? (
              <div className="mb-6 space-y-4">
                <p className="text-body leading-relaxed text-foreground">
                  {humorPref === 'general' && lesson.biteSized.meaningGeneral ? lesson.biteSized.meaningGeneral : lesson.biteSized.meaning}
                </p>
                {((humorPref === 'tamil' && lesson.biteSized.funnyEgTamil) || (humorPref === 'general' && (lesson.biteSized.funnyEgGeneral || lesson.biteSized.funnyEgTamil))) && (
                  <div className="rounded-control border border-line bg-accent-soft p-4">
                    <p className="text-small italic text-foreground">
                      <span className="mr-2 font-semibold text-accent-strong">
                        {humorPref === 'tamil' ? 'Tamil humor:' : 'Joke:'}
                      </span>
                      {humorPref === 'general' && lesson.biteSized.funnyEgGeneral ? lesson.biteSized.funnyEgGeneral : lesson.biteSized.funnyEgTamil}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className="mb-6 text-body leading-relaxed text-muted">
                Missing explanation data.
              </p>
            )}

            {lesson.examples && lesson.examples.length > 0 && (
              <div className="mb-6 space-y-3">
                <h3 className="text-label font-medium text-muted">Examples</h3>
                {lesson.examples.map((ex: any, i: number) => (
                  <div key={i} className="rounded-control border border-line bg-background p-4">
                    <p className="mb-2 text-small text-muted">{ex.explanation}</p>
                    <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-small text-foreground"><code>{ex.code}</code></pre>
                  </div>
                ))}
              </div>
            )}

            <div className="mb-6 space-y-3">
              <h3 className="text-label font-medium text-muted">Your mission</h3>
              <div className="rounded-control border border-line bg-background p-4">
                <p className="text-small text-foreground">
                  Write any program you want, as long as you use the concepts taught in this lesson!
                </p>
                {lesson.codeExample && (
                  <div className="mt-4 border-t border-line pt-4">
                    <p className="mb-2 flex justify-between gap-2 text-label text-muted">
                      <span>Target code / hint</span>
                      <span className="text-faint">(Try not to copy-paste!)</span>
                    </p>
                    <pre className="cursor-help overflow-x-auto whitespace-pre-wrap font-mono text-small text-foreground/80 blur-[2px] transition-all hover:blur-none"><code>{lesson.codeExample}</code></pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={`flex min-w-0 flex-1 flex-col gap-4 ${mobileTab === 'prompt' ? 'hidden lg:flex' : 'flex'}`}>
          <div className={`min-h-[300px] flex-1 flex-col overflow-hidden rounded-card border border-line bg-background ${mobileTab === 'code' ? 'flex' : 'hidden lg:flex'}`}>
            <div className="flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3">
              <span className="font-mono text-label font-medium text-muted">
                {learningLanguage === 'python' ? 'main.py' : 'index.js'}
              </span>
              <button
                type="button"
                onClick={() => { setMobileTab('output'); handleRun(); }}
                disabled={isRunning}
                className={buttonClasses({ variant: 'primary', size: 'sm' })}
              >
                {isRunning ? 'Running...' : 'Run Code'}
              </button>
            </div>
            <div className="relative flex-1">
              <Editor
                height="100%"
                language={learningLanguage === 'python' ? 'python' : 'javascript'}
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 15,
                  fontFamily: 'var(--font-jetbrains), monospace',
                  padding: { top: 20, bottom: 20 },
                  scrollBeyondLastLine: false,
                  wordWrap: 'on'
                }}
              />
            </div>
          </div>

          <div className={`h-44 shrink-0 flex-col overflow-hidden rounded-card border border-line bg-background ${mobileTab === 'output' ? 'flex min-h-[240px] flex-1 lg:flex-none' : 'hidden lg:flex'}`}>
            <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5">
              <span className="font-mono text-label font-medium text-muted">Console output</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 font-mono text-small">
              {output ? (
                <pre className="whitespace-pre-wrap break-words text-foreground">{output}</pre>
              ) : (
                <span className="italic text-faint">Run your code to see its output here.</span>
              )}
            </div>
          </div>

          <AiRoastControls
            humorPref={humorPref}
            onHumorPrefChange={onHumorPrefChange}
            language={learningLanguage}
            showAiMode={false}
          />

          {(isRoasting || roastError || roastData) && (
            <div className="space-y-3">
              {isRoasting && (
                <div className="rounded-card border border-line bg-surface p-4">
                  <Spinner label={roastStatus || 'Bugsy is writing a roast'} />
                </div>
              )}

              {roastError && (
                <div role="alert" className="rounded-control border border-danger/40 bg-danger/10 p-4">
                  <p className="text-small text-danger">{roastError}</p>
                </div>
              )}

              {roastData && !isRoasting && (
                <RoastCard
                  roast={roastData.roast}
                  fix={roastData.fix}
                  hint={roastData.hint}
                  mood={roastData.mood}
                  gifUrl={roastData.gifUrl}
                  language={learningLanguage}
                  source={roastData.source}
                  hideMedia
                  onDismiss={clearRoast}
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
            onEnded={clearRoast}
          />

          {hasRunSuccessfully && (
            <div
              role="status"
              className="flex flex-col items-start justify-between gap-4 rounded-card border border-success/30 bg-success/10 p-5 shadow-card sm:flex-row sm:items-center"
            >
              <div>
                <h4 className="flex items-center gap-2 font-display text-section font-semibold text-success">
                  <CheckCircle2 size={19} aria-hidden="true" />
                  Great job! Code executed successfully.
                </h4>
                <p className="mt-1 text-small text-muted">You&apos;re ready for the next lesson challenge.</p>
              </div>
              <button
                type="button"
                onClick={nextLevel}
                disabled={isSaving}
                className={buttonClasses({ variant: 'primary', className: 'shrink-0' })}
              >
                {isSaving ? 'Saving...' : 'Next level'}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
