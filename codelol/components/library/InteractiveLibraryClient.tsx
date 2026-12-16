// agent-notes: { ctx: "Interactive Library client combining sidebar, live compiler, and exercises in hyper-violet theme", deps: ["@/lib/lessons/unifiedTopics", "./LibrarySidebar", "./LibraryHeader", "./LiveExampleCard", "./InteractiveCompiler", "./PracticeExercise", "@/lib/supabase/client"], state: active, last: "sato@2026-10-13" }
'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { getUnifiedTopics, UnifiedTopic, SupportedTutorialLanguage } from '@/lib/lessons/unifiedTopics';
import { LibrarySidebar } from './LibrarySidebar';
import { LibraryHeader } from './LibraryHeader';
import { LiveExampleCard } from './LiveExampleCard';
import { InteractiveCompiler } from './InteractiveCompiler';
import { Bugsy } from '@/components/Bugsy';
import { createClient } from '@/lib/supabase/client';
import { recordDailyWorkoutStreak } from '@/lib/progress';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, Flame, Code2, AlertTriangle, ListOrdered, Play } from 'lucide-react';
import { getHumorLanguageMeta, normalizeHumorPreference } from '@/lib/humorLanguages';
import type { HumorPreference } from '@/lib/python/types';

interface InteractiveLibraryClientProps {
  initialLanguage?: string;
  initialTopicId?: string;
  initialHumorPref?: HumorPreference;
}

function getSearchParam(key: string): string | null {
  if (typeof window !== 'undefined' && window.location && window.location.search) {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get(key);
    } catch {
      return null;
    }
  }
  return null;
}

export default function InteractiveLibraryClient({
  initialLanguage = 'python',
  initialTopicId,
  initialHumorPref = 'general',
}: InteractiveLibraryClientProps) {
  const supabase = createClient();

  const [activeLang, setActiveLang] = useState<SupportedTutorialLanguage>(() => {
    const p = getSearchParam('lang') || initialLanguage;
    return (['python', 'javascript', 'typescript', 'c', 'cpp', 'java', 'rust', 'sql'].includes(p) ? p : 'python') as SupportedTutorialLanguage;
  });

  const [humorPref, setHumorPref] = useState<HumorPreference>(() => normalizeHumorPreference(initialHumorPref));
  const [scriptStyle, setScriptStyle] = useState<'native' | 'romanized'>('native');
  const [learnedTopicIds, setLearnedTopicIds] = useState<Set<string>>(new Set());
  const [userId, setUserId] = useState<string | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [compilerOverrideCode, setCompilerOverrideCode] = useState<string | null>(null);

  const topics = useMemo(() => getUnifiedTopics(activeLang), [activeLang]);

  const [activeTopicId, setActiveTopicId] = useState<string>(() => {
    const requestedTopic = getSearchParam('topic') || getSearchParam('level') || initialTopicId;
    if (requestedTopic) {
      const match = topics.find((t) => t.id === requestedTopic || String(t.numericId) === requestedTopic);
      if (match) return match.id;
    }
    return topics[0]?.id || '1';
  });

  useEffect(() => {
    setCompilerOverrideCode(null);
  }, [activeTopicId, activeLang]);

  useEffect(() => {
    const currentMatches = topics.some((t) => t.id === activeTopicId);
    if (!currentMatches && topics.length > 0) {
      setActiveTopicId(topics[0].id);
    }
  }, [topics, activeTopicId]);

  useEffect(() => {
    async function loadUserData() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user && user.id !== 'local-guest') {
          setUserId(user.id);
          const { data: profile } = await supabase
            .from('profiles')
            .select('humor_preference, learning_language')
            .eq('id', user.id)
            .single();

          if (profile?.humor_preference) {
            setHumorPref(normalizeHumorPreference(profile.humor_preference));
          }

          const { data: progress } = await supabase
            .from('library_progress')
            .select('item_id')
            .eq('language', activeLang)
            .eq('learned', true);

          if (progress) {
            setLearnedTopicIds(new Set(progress.map((p) => p.item_id)));
          }
        } else {
          const storedHumor = localStorage.getItem('guest_humor');
          if (storedHumor) {
            setHumorPref(normalizeHumorPreference(storedHumor));
          }
          const storedLearned = localStorage.getItem(`learned_topics_${activeLang}`);
          if (storedLearned) {
            try {
              setLearnedTopicIds(new Set(JSON.parse(storedLearned)));
            } catch {}
          }
        }
      } catch {}
    }

    loadUserData();
  }, [supabase, activeLang]);

  const activeIndex = useMemo(() => {
    const idx = topics.findIndex((t) => t.id === activeTopicId);
    return idx >= 0 ? idx : 0;
  }, [topics, activeTopicId]);

  const activeTopic = topics[activeIndex] || topics[0];
  const prevTopic = activeIndex > 0 ? topics[activeIndex - 1] : null;
  const nextTopic = activeIndex < topics.length - 1 ? topics[activeIndex + 1] : null;

  useEffect(() => {
    if (activeTopic && typeof window !== 'undefined') {
      try {
        localStorage.setItem(
          'codelol_last_visited_topic',
          JSON.stringify({
            id: activeTopic.id,
            title: activeTopic.title,
            chapter: activeTopic.chapter,
            language: activeLang,
            url: `/learn?lang=${activeLang}&topic=${activeTopic.id}`,
          })
        );
      } catch {}
    }
  }, [activeTopic, activeLang]);

  const handleSelectTopic = useCallback(
    (topicId: string) => {
      setActiveTopicId(topicId);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', activeLang);
      url.searchParams.set('topic', topicId);
      window.history.pushState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeLang]
  );

  const handleSelectLanguage = (lang: string) => {
    const newLang = lang as SupportedTutorialLanguage;
    setActiveLang(newLang);

    if (typeof document !== 'undefined') {
      document.cookie = `learning_language=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('guest_lang', newLang);
    }

    const nextTopics = getUnifiedTopics(newLang);
    const firstId = nextTopics[0]?.id || '1';
    setActiveTopicId(firstId);

    const url = new URL(window.location.href);
    url.searchParams.set('lang', newLang);
    url.searchParams.set('topic', firstId);
    url.searchParams.delete('level');
    window.history.pushState({}, '', url.toString());
  };

  const handleToggleLearned = async (topicId: string) => {
    const nextSet = new Set(learnedTopicIds);
    let isLearned = false;

    if (nextSet.has(topicId)) {
      nextSet.delete(topicId);
    } else {
      nextSet.add(topicId);
      isLearned = true;
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    }

    setLearnedTopicIds(nextSet);

    if (userId) {
      await supabase.from('library_progress').upsert({
        user_id: userId,
        language: activeLang,
        item_id: topicId,
        learned: isLearned,
        updated_at: new Date().toISOString(),
      });
    } else {
      localStorage.setItem(`learned_topics_${activeLang}`, JSON.stringify(Array.from(nextSet)));
    }

    if (isLearned) {
      await recordDailyWorkoutStreak('learning');
    }
  };

  const handleScrollToCompiler = () => {
    const el = document.getElementById('interactive-compiler-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!activeTopic) {
    return <div className="p-12 text-center text-zinc-400">Loading library content...</div>;
  }

  const isCurrentLearned = learnedTopicIds.has(activeTopic.id);

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100 overflow-x-hidden">
      {/* Top Header */}
      <LibraryHeader
        activeLanguage={activeLang}
        onLanguageChange={handleSelectLanguage}
        humorPref={humorPref}
        onHumorPrefChange={setHumorPref}
        completedCount={learnedTopicIds.size}
        totalCount={topics.length}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />

      {/* Main Layout: Left Sidebar + Center Reading Stage */}
      <div className="flex flex-1 max-w-7xl w-full mx-auto">
        <LibrarySidebar
          language={activeLang}
          topics={topics}
          activeTopicId={activeTopic.id}
          onSelectTopic={handleSelectTopic}
          learnedTopicIds={learnedTopicIds}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 px-4 sm:px-8 py-5 sm:py-8 max-w-4xl mx-auto w-full">
          {/* Breadcrumbs & Previous/Next Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 sm:pb-6 mb-5 sm:mb-6 border-b border-zinc-800/80 gap-3">
            <div className="text-xs sm:text-sm text-zinc-400 truncate">
              <span className="text-violet-400 font-bold uppercase tracking-wider">{activeLang}</span>
              <span className="mx-2 text-zinc-600">/</span>
              <span className="text-zinc-400">{activeTopic.chapter}</span>
              <span className="mx-2 text-zinc-600">/</span>
              <span className="text-zinc-200 font-medium">{activeTopic.title}</span>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto flex-shrink-0">
              <button
                type="button"
                onClick={() => prevTopic && handleSelectTopic(prevTopic.id)}
                disabled={!prevTopic}
                className={`
                  inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all
                  ${
                    prevTopic
                      ? 'bg-zinc-900 border border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:text-white cursor-pointer'
                      : 'opacity-40 text-zinc-600 cursor-not-allowed border border-transparent'
                  }
                `}
              >
                <ChevronLeft size={16} />
                <span className="hidden sm:inline">Previous</span>
              </button>

              <button
                type="button"
                onClick={() => nextTopic && handleSelectTopic(nextTopic.id)}
                disabled={!nextTopic}
                className={`
                  inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-[transform,opacity]
                  ${
                    nextTopic
                      ? 'bg-[#a855f7] hover:bg-[#9333ea] border-b-[3px] border-[#6b21a8] active:border-b-0 active:translate-y-[2px] text-white cursor-pointer'
                      : 'opacity-40 text-[#6c7280] cursor-not-allowed'
                  }
                `}
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Lesson Header */}
          <article className="space-y-8">
            <header className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider bg-violet-500/10 text-violet-300 border border-violet-500/30">
                  <span>{activeTopic.sticker}</span>
                  <span>{activeTopic.chapter}</span>
                </span>

                <button
                  type="button"
                  onClick={() => handleToggleLearned(activeTopic.id)}
                  className={`
                    flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer
                    ${
                      isCurrentLearned
                        ? 'bg-violet-600/20 text-violet-300 border border-violet-500/40 shadow-sm'
                        : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                    }
                  `}
                >
                  {isCurrentLearned ? (
                    <>
                      <CheckCircle2 size={14} className="text-cyan-400" />
                      <span>Learned ✓</span>
                    </>
                  ) : (
                    <>
                      <Circle size={14} className="text-zinc-500" />
                      <span>Mark as Learned</span>
                    </>
                  )}
                </button>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight flex items-center gap-3">
                <span>{activeTopic.title}</span>
              </h1>
            </header>

            {/* Concept Explanation */}
            <section className="space-y-4">
              <div className="bg-zinc-900/40 p-4 sm:p-6 rounded-2xl border border-zinc-800/80 shadow-sm space-y-4">
                {humorPref !== 'general' && (() => {
                  const meta = getHumorLanguageMeta(humorPref);
                  return (
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-800/70">
                      <span className="text-xs font-semibold text-pink-300">
                        Explanation Style
                      </span>
                      <div className="inline-flex rounded-xl bg-zinc-950 p-1 border border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setScriptStyle('native')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                            scriptStyle === 'native'
                              ? 'bg-violet-600 text-white'
                              : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          {meta.nativeLabel}
                        </button>
                        {meta.romanizedLabel && (
                          <button
                            type="button"
                            onClick={() => setScriptStyle('romanized')}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                              scriptStyle === 'romanized'
                                ? 'bg-violet-600 text-white'
                                : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            {meta.romanizedLabel}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}

                <p className="text-base sm:text-lg text-zinc-200 leading-relaxed font-normal whitespace-pre-line">
                  {humorPref === 'general'
                    ? activeTopic.explanation
                    : humorPref === 'tamil'
                      ? scriptStyle === 'romanized'
                        ? activeTopic.explanationTanglish || activeTopic.explanationTamil || activeTopic.explanation
                        : activeTopic.explanationTamil || activeTopic.explanation
                      : scriptStyle === 'romanized'
                        ? activeTopic.regionalContent?.[humorPref]?.explanationRomanized || activeTopic.explanation
                        : activeTopic.regionalContent?.[humorPref]?.explanationNative || activeTopic.explanation}
                </p>

                {(() => {
                  const deepDiveText =
                    humorPref === 'general'
                      ? activeTopic.extendedExplanation
                      : humorPref === 'tamil'
                        ? scriptStyle === 'romanized'
                          ? activeTopic.extendedExplanationTanglish || activeTopic.extendedExplanationTamil || activeTopic.extendedExplanation
                          : activeTopic.extendedExplanationTamil || activeTopic.extendedExplanation
                        : scriptStyle === 'romanized'
                          ? activeTopic.regionalContent?.[humorPref]?.extendedRomanized || activeTopic.extendedExplanation
                          : activeTopic.regionalContent?.[humorPref]?.extendedNative || activeTopic.extendedExplanation;
                  if (!deepDiveText) return null;
                  return (
                    <div className="pt-3 border-t border-zinc-800/70 text-sm sm:text-base text-zinc-300 leading-relaxed whitespace-pre-line">
                      {deepDiveText}
                    </div>
                  );
                })()}

                {activeTopic.keyPoints && activeTopic.keyPoints.length > 0 && (
                  <div className="pt-3 border-t border-zinc-800/70">
                    <h2 className="text-xs font-semibold text-[#d8b4fe] mb-2">
                      {humorPref === 'tamil'
                        ? scriptStyle === 'romanized'
                          ? 'Mukkiya Kurippugal & Syntax Rules'
                          : 'முக்கிய குறிப்புகள் & Syntax Rules'
                        : 'Key Takeaways & Syntax Rules'}
                    </h2>
                    <ul className="space-y-1.5 text-sm text-zinc-300 list-disc list-inside">
                      {activeTopic.keyPoints.map((pt, idx) => (
                        <li key={idx} className="leading-relaxed">{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTopic.syntaxBlueprint && (
                  <div className="pt-3 border-t border-zinc-800/70 space-y-2">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                      <Code2 size={14} />
                      <span>Syntax Blueprint</span>
                    </h2>
                    <pre className="p-3 rounded-xl bg-zinc-950 border border-purple-500/25 text-xs sm:text-sm font-mono text-purple-200 overflow-x-auto whitespace-pre-wrap">
                      {activeTopic.syntaxBlueprint.pattern}
                    </pre>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {activeTopic.syntaxBlueprint.rule}
                    </p>
                  </div>
                )}

                {activeTopic.examples &&
                  activeTopic.examples.length > 1 && (
                    <div className="pt-3 border-t border-zinc-800/70 space-y-3">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                        More Worked Examples ({activeTopic.examples.length - 1})
                      </h2>
                      <div className="grid grid-cols-1 gap-3">
                        {activeTopic.examples.slice(1).map((ex, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl bg-zinc-950/85 border border-zinc-800/90 p-4 space-y-2.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-xs font-semibold text-zinc-200">
                                {ex.title || `Example ${idx + 1}`}
                              </p>
                              <button
                                type="button"
                                onClick={() => {
                                  setCompilerOverrideCode(ex.code);
                                  handleScrollToCompiler();
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-purple-600/20 hover:bg-purple-600/35 text-purple-300 border border-purple-500/30 transition-colors cursor-pointer shrink-0"
                              >
                                <Play size={10} className="fill-purple-300" />
                                <span>Try in Compiler</span>
                              </button>
                            </div>
                            {ex.explanation && (
                              <p className="text-xs text-zinc-400 leading-relaxed">
                                {ex.explanation}
                              </p>
                            )}
                            <pre className="text-xs font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap bg-black/50 p-3 rounded-lg border border-zinc-800/70">
                              {ex.code}
                            </pre>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {activeTopic.stepByStepWalkthrough && activeTopic.stepByStepWalkthrough.length > 0 && (
                  <div className="pt-3 border-t border-zinc-800/70 space-y-2.5">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <ListOrdered size={14} />
                      <span>Step-by-Step Code Walkthrough</span>
                    </h2>
                    <div className="space-y-2">
                      {activeTopic.stepByStepWalkthrough.map((step, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row sm:items-center gap-2 p-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800/70 text-xs"
                        >
                          <code className="font-mono text-emerald-300 bg-zinc-900 px-2 py-1 rounded border border-zinc-800 shrink-0 max-w-full overflow-x-auto">
                            L{step.lineNumber}: {step.line}
                          </code>
                          <span className="text-zinc-300 leading-relaxed">{step.note}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTopic.commonMistakes && activeTopic.commonMistakes.length > 0 && (
                  <div className="pt-3 border-t border-zinc-800/70 space-y-2.5">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <AlertTriangle size={14} />
                      <span>Common Mistakes &amp; Traps</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeTopic.commonMistakes.map((item, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-amber-950/15 border border-amber-500/25 p-3.5 space-y-1.5 text-xs"
                        >
                          <p className="font-bold text-amber-300">✗ {item.mistake}</p>
                          <p className="text-zinc-400 leading-relaxed">{item.why}</p>
                          <p className="text-emerald-300 font-medium">✓ Fix: {item.fix}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bugsy Meme / Humor Card */}
              {(() => {
                const meta = getHumorLanguageMeta(humorPref);
                const funnyText =
                  humorPref === 'general'
                    ? activeTopic.funnyLineGeneral || activeTopic.funnyLineTamil
                    : humorPref === 'tamil'
                      ? activeTopic.funnyLineTamil || activeTopic.funnyLineGeneral
                      : activeTopic.regionalContent?.[humorPref]?.funnyLine || activeTopic.funnyLineGeneral;
                if (!funnyText) return null;
                return (
                  <div className="p-4 rounded-2xl border border-pink-500/30 bg-gradient-to-r from-pink-950/30 to-purple-950/20 flex items-start gap-3 shadow-md">
                    <div className="flex-shrink-0 pt-0.5">
                      <Bugsy size={28} mood="happy" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-pink-400 uppercase tracking-wider flex items-center gap-1 mb-1">
                        <Flame size={13} />
                        {meta.roastHeader}
                      </span>
                      <p className="text-pink-200 text-sm italic font-medium">
                        &quot;{funnyText}&quot;
                      </p>
                    </div>
                  </div>
                );
              })()}
            </section>

            {/* Live Example Card */}
            <section>
              <LiveExampleCard
                title={`${activeTopic.title} Example`}
                explanation={
                  humorPref === 'general'
                    ? activeTopic.exampleNote ||
                      `Walk through this ${activeLang.toUpperCase()} snippet for "${activeTopic.title}" and tweak it live.`
                    : humorPref === 'tamil'
                      ? scriptStyle === 'romanized'
                        ? activeTopic.exampleNoteTanglish || activeTopic.exampleNoteTamil || activeTopic.exampleNote
                        : activeTopic.exampleNoteTamil || activeTopic.exampleNote
                      : scriptStyle === 'romanized'
                        ? activeTopic.regionalContent?.[humorPref]?.exampleNoteRomanized || activeTopic.exampleNote
                        : activeTopic.regionalContent?.[humorPref]?.exampleNoteNative || activeTopic.exampleNote
                }
                funnyNote={
                  humorPref === 'general'
                    ? activeTopic.exampleFunnyNote
                    : humorPref === 'tamil'
                      ? scriptStyle === 'romanized'
                        ? activeTopic.exampleFunnyNoteTanglish || activeTopic.exampleFunnyNoteTamil || activeTopic.exampleFunnyNote
                        : activeTopic.exampleFunnyNoteTamil || activeTopic.exampleFunnyNote
                      : scriptStyle === 'romanized'
                        ? activeTopic.regionalContent?.[humorPref]?.exampleFunnyRomanized || activeTopic.exampleFunnyNote
                        : activeTopic.regionalContent?.[humorPref]?.exampleFunnyNative || activeTopic.exampleFunnyNote
                }
                code={activeTopic.codeExample}
                expectedOutput={activeTopic.expectedOutput}
                language={activeLang}
                onTryItYourself={handleScrollToCompiler}
              />
            </section>

            {/* Live Interactive Compiler */}
            <section>
              <InteractiveCompiler
                initialCode={compilerOverrideCode ?? activeTopic.codeExample}
                examples={activeTopic.examples}
                isTeachingMode={true}
                language={activeLang}
                expectedOutput={activeTopic.expectedOutput}
                humorPref={humorPref}
                topicTitle={activeTopic.title}
                onCodeRunSuccess={() => {
                  if (!learnedTopicIds.has(activeTopic.id)) {
                    handleToggleLearned(activeTopic.id);
                  }
                }}
              />
            </section>

            {/* Bottom Navigation */}
            <footer className="pt-8 mt-8 flex items-center justify-between gap-4">
              {prevTopic ? (
                <button
                  type="button"
                  onClick={() => handleSelectTopic(prevTopic.id)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#13151a] hover:bg-[#191c23] border border-white/[0.10] text-sm font-medium text-[#f4f4f6] transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {nextTopic && (
                <button
                  type="button"
                  onClick={() => handleSelectTopic(nextTopic.id)}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#a855f7] hover:bg-[#9333ea] border-b-[3px] border-[#6b21a8] active:border-b-0 active:translate-y-[2px] text-sm font-semibold text-white transition-all cursor-pointer ml-auto"
                >
                  <span>Next</span>
                  <ChevronRight size={16} />
                </button>
              )}
            </footer>
          </article>
        </main>
      </div>
    </div>
  );
}
