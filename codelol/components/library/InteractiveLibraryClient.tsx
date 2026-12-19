// agent-notes: { ctx: "Interactive Library client combining sidebar, live compiler, and exercises in hyper-violet theme", deps: ["@/lib/lessons/unifiedTopics", "./LibrarySidebar", "./LibraryHeader", "./LiveExampleCard", "./InteractiveCompiler", "./PracticeExercise", "@/lib/supabase/client"], state: active, last: "sato@2026-12-20" }
'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { getUnifiedTopics, SupportedTutorialLanguage } from '@/lib/lessons/unifiedTopics';
import { LANGUAGES, normalizeSupportedLanguage } from '@/lib/languages';
import { LibrarySidebar } from './LibrarySidebar';
import { LibraryHeader } from './LibraryHeader';
import { LiveExampleCard } from './LiveExampleCard';
import { InteractiveCompiler } from './InteractiveCompiler';
import { Bugsy } from '@/components/Bugsy';
import { PageShell } from '@/components/ui/PageShell';
import { buttonClasses } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { createClient } from '@/lib/supabase/client';
import { recordDailyWorkoutStreak } from '@/lib/progress';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, Flame, Code2, AlertTriangle, ListOrdered, Play, BookOpen, XCircle } from 'lucide-react';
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
    return (
      <PageShell variant="wide">
        <div className="py-12">
          <Spinner label="Loading library content" />
        </div>
      </PageShell>
    );
  }

  const isCurrentLearned = learnedTopicIds.has(activeTopic.id);

  return (
    <PageShell variant="wide" className="flex flex-col gap-5">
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
      <div className="flex w-full min-w-0 flex-1 items-start">
        <LibrarySidebar
          language={activeLang}
          topics={topics}
          activeTopicId={activeTopic.id}
          onSelectTopic={handleSelectTopic}
          learnedTopicIds={learnedTopicIds}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <main className="min-w-0 flex-1 px-0 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-4xl">
            {/* Breadcrumbs & Previous/Next Buttons */}
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-col gap-3 border-b border-line pb-4 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:pb-5"
            >
              <ol className="flex min-w-0 items-center gap-2 text-small text-muted">
                <li className="shrink-0 font-mono text-label font-medium text-accent-strong">
                  {LANGUAGES[normalizeSupportedLanguage(activeLang)]?.label || activeLang}
                </li>
                <li aria-hidden="true" className="text-faint">/</li>
                <li className="truncate">{activeTopic.chapter}</li>
                <li aria-hidden="true" className="text-faint">/</li>
                <li className="truncate font-medium text-foreground" aria-current="page">
                  {activeTopic.title}
                </li>
              </ol>

              <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
                <button
                  type="button"
                  onClick={() => prevTopic && handleSelectTopic(prevTopic.id)}
                  disabled={!prevTopic}
                  className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => nextTopic && handleSelectTopic(nextTopic.id)}
                  disabled={!nextTopic}
                  className={buttonClasses({ variant: 'primary', size: 'sm' })}
                >
                  <span>Next</span>
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            </nav>

            {/* Lesson */}
            <article className="space-y-7">
              <header className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-label font-medium text-muted">
                    <BookOpen size={13} aria-hidden="true" />
                    <span>{activeTopic.chapter}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => handleToggleLearned(activeTopic.id)}
                    aria-pressed={isCurrentLearned}
                    className={buttonClasses({
                      variant: 'secondary',
                      size: 'sm',
                      className: isCurrentLearned
                        ? 'border-success/40 bg-success/10 text-success hover:border-success/50 hover:bg-success/15'
                        : '',
                    })}
                  >
                    {isCurrentLearned ? (
                      <>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>Learned</span>
                      </>
                    ) : (
                      <>
                        <Circle size={14} aria-hidden="true" />
                        <span>Mark as learned</span>
                      </>
                    )}
                  </button>
                </div>

                <h1 className="font-display text-title font-bold text-foreground">{activeTopic.title}</h1>
              </header>

              {/* Concept Explanation */}
              <section className="space-y-4">
                <div className="space-y-4 rounded-card border border-line bg-surface p-4 shadow-card sm:p-6">
                  {humorPref !== 'general' && (() => {
                    const meta = getHumorLanguageMeta(humorPref);
                    return (
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
                        <span className="text-label font-medium text-muted">Explanation style</span>
                        <div className="inline-flex rounded-control border border-line bg-background p-0.5">
                          <button
                            type="button"
                            aria-pressed={scriptStyle === 'native'}
                            onClick={() => setScriptStyle('native')}
                            className={`focus-ring min-h-9 rounded-control px-2.5 py-1 text-label font-medium transition-colors ${
                              scriptStyle === 'native'
                                ? 'bg-accent text-accent-ink'
                                : 'text-muted hover:text-foreground'
                            }`}
                          >
                            {meta.nativeLabel}
                          </button>
                          {meta.romanizedLabel && (
                            <button
                              type="button"
                              aria-pressed={scriptStyle === 'romanized'}
                              onClick={() => setScriptStyle('romanized')}
                              className={`focus-ring min-h-9 rounded-control px-2.5 py-1 text-label font-medium transition-colors ${
                                scriptStyle === 'romanized'
                                  ? 'bg-accent text-accent-ink'
                                  : 'text-muted hover:text-foreground'
                              }`}
                            >
                              {meta.romanizedLabel}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                  <p className="whitespace-pre-line text-body leading-relaxed text-foreground">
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
                      <div className="whitespace-pre-line border-t border-line pt-3 text-small leading-relaxed text-muted">
                        {deepDiveText}
                      </div>
                    );
                  })()}

                  {activeTopic.keyPoints && activeTopic.keyPoints.length > 0 && (
                    <div className="border-t border-line pt-3">
                      <h2 className="mb-2 font-display text-small font-semibold text-foreground">
                        {humorPref === 'tamil'
                          ? scriptStyle === 'romanized'
                            ? 'Mukkiya Kurippugal & Syntax Rules'
                            : 'முக்கிய குறிப்புகள் & Syntax Rules'
                          : 'Key takeaways & Syntax rules'}
                      </h2>
                      <ul className="list-disc space-y-1.5 pl-5 text-body text-foreground">
                        {activeTopic.keyPoints.map((pt, idx) => (
                          <li key={idx} className="leading-relaxed">{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeTopic.syntaxBlueprint && (
                    <div className="space-y-2 border-t border-line pt-3">
                      <h2 className="flex items-center gap-1.5 text-label font-medium text-muted">
                        <Code2 size={14} aria-hidden="true" />
                        <span>Syntax blueprint</span>
                      </h2>
                      <pre className="overflow-x-auto whitespace-pre-wrap rounded-control border border-line bg-background p-3 font-mono text-small text-foreground">
                        {activeTopic.syntaxBlueprint.pattern}
                      </pre>
                      <p className="text-small leading-relaxed text-muted">
                        {activeTopic.syntaxBlueprint.rule}
                      </p>
                    </div>
                  )}

                  {activeTopic.examples && activeTopic.examples.length > 1 && (
                    <div className="space-y-3 border-t border-line pt-3">
                      <h2 className="text-label font-medium text-muted">
                        More worked examples ({activeTopic.examples.length - 1})
                      </h2>
                      <div className="grid grid-cols-1 gap-3">
                        {activeTopic.examples.slice(1).map((ex, idx) => (
                          <div
                            key={idx}
                            className="space-y-2.5 rounded-control border border-line bg-background p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-small font-semibold text-foreground">
                                {ex.title || `Example ${idx + 1}`}
                              </p>
                              <button
                                type="button"
                                onClick={() => {
                                  setCompilerOverrideCode(ex.code);
                                  handleScrollToCompiler();
                                }}
                                className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                              >
                                <Play size={13} aria-hidden="true" />
                                <span>Try in compiler</span>
                              </button>
                            </div>
                            {ex.explanation && (
                              <p className="text-small leading-relaxed text-muted">{ex.explanation}</p>
                            )}
                            <pre className="overflow-x-auto whitespace-pre-wrap rounded-control border border-line bg-surface p-3 font-mono text-small text-foreground">
                              {ex.code}
                            </pre>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTopic.stepByStepWalkthrough && activeTopic.stepByStepWalkthrough.length > 0 && (
                    <div className="space-y-2.5 border-t border-line pt-3">
                      <h2 className="flex items-center gap-1.5 text-label font-medium text-muted">
                        <ListOrdered size={14} aria-hidden="true" />
                        <span>Step-by-step code walkthrough</span>
                      </h2>
                      <div className="space-y-2">
                        {activeTopic.stepByStepWalkthrough.map((step, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col gap-2 rounded-control border border-line bg-background p-2.5 text-small sm:flex-row sm:items-center"
                          >
                            <code className="max-w-full shrink-0 overflow-x-auto rounded-control border border-line bg-surface px-2 py-1 font-mono text-small text-accent-strong">
                              L{step.lineNumber}: {step.line}
                            </code>
                            <span className="leading-relaxed text-foreground">{step.note}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTopic.commonMistakes && activeTopic.commonMistakes.length > 0 && (
                    <div className="space-y-2.5 border-t border-line pt-3">
                      <h2 className="flex items-center gap-1.5 text-label font-medium text-muted">
                        <AlertTriangle size={14} className="text-warning" aria-hidden="true" />
                        <span>Common mistakes &amp; traps</span>
                      </h2>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {activeTopic.commonMistakes.map((item, idx) => (
                          <div
                            key={idx}
                            className="space-y-1.5 rounded-control border border-line bg-background p-3.5 text-small"
                          >
                            <p className="flex items-start gap-1.5 font-medium text-foreground">
                              <XCircle size={14} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
                              <span>{item.mistake}</span>
                            </p>
                            <p className="leading-relaxed text-muted">{item.why}</p>
                            <p className="flex items-start gap-1.5 font-medium text-success">
                              <CheckCircle2 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                              <span>Fix: {item.fix}</span>
                            </p>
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
                    <div className="flex items-start gap-3 rounded-card border border-line bg-accent-soft p-4">
                      <div className="shrink-0 pt-0.5">
                        <Bugsy size={28} mood="happy" />
                      </div>
                      <div>
                        <span className="mb-1 flex items-center gap-1 text-label font-medium text-accent-strong">
                          <Flame size={13} aria-hidden="true" />
                          {meta.roastHeader}
                        </span>
                        <p className="text-small font-medium italic text-foreground">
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
                  title={`${activeTopic.title} example`}
                  explanation={
                    humorPref === 'general'
                      ? activeTopic.exampleNote ||
                        `Walk through this ${LANGUAGES[normalizeSupportedLanguage(activeLang)]?.label || activeLang} snippet for "${activeTopic.title}" and tweak it live.`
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
              <footer className="mt-2 flex items-center justify-between gap-4 border-t border-line pt-6">
                {prevTopic ? (
                  <button
                    type="button"
                    onClick={() => handleSelectTopic(prevTopic.id)}
                    className={buttonClasses({ variant: 'secondary', size: 'md' })}
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                ) : (
                  <div />
                )}

                {nextTopic && (
                  <button
                    type="button"
                    onClick={() => handleSelectTopic(nextTopic.id)}
                    className={buttonClasses({ variant: 'primary', size: 'md', className: 'ml-auto' })}
                  >
                    <span>Next</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                )}
              </footer>
            </article>
          </div>
        </main>
      </div>
    </PageShell>
  );
}
