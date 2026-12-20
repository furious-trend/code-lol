// agent-notes: { ctx: "Practice dashboard client with multi-language selector, chapter hierarchy, dual-gate completion and Problems/Practice switcher", deps: ["@/lib/problems", "@/lib/progress", "@/lib/supabase/client", "@/components/practice/ModeSwitcher", "@/components/ui/PageShell", "@/components/ui/PageHeader", "@/components/ui/EmptyState", "@/components/ui/Button", "@/components/ui/Card"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Link from 'next/link';
import {
  getProblemsByChapter,
  resolveActiveLanguage,
  SupportedProblemLanguage,
  ChapterProblemGroup,
  ModuleProblem,
} from '@/lib/problems';
import { isModuleComplete, getModuleCompletionStatus } from '@/lib/progress';
import { CheckCircle2, Circle, Code2, Trophy, ArrowRight, BookOpen } from 'lucide-react';
import { PageShell } from '@/components/ui/PageShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { buttonClasses } from '@/components/ui/Button';
import { cardClasses } from '@/components/ui/Card';
import { ModeSwitcher } from '@/components/practice/ModeSwitcher';

function setLanguageCookie(lang: string) {
  if (typeof document !== 'undefined') {
    document.cookie = `learning_language=${lang}; path=/; max-age=31536000; SameSite=Lax`;
  }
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

export const PROBLEM_LANGUAGES = [
  { id: 'javascript', label: 'JavaScript', monogram: 'JS' },
  { id: 'typescript', label: 'TypeScript', monogram: 'TS' },
  { id: 'python', label: 'Python', monogram: 'PY' },
  { id: 'c', label: 'C', monogram: 'C' },
  { id: 'cpp', label: 'C++', monogram: 'C++' },
  { id: 'java', label: 'Java', monogram: 'JV' },
  { id: 'rust', label: 'Rust', monogram: 'RS' },
  { id: 'sql', label: 'SQL', monogram: 'SQL' },
] as const;

const EMPTY_STRING_ARRAY: string[] = [];

interface ProblemsDashboardClientProps {
  initialLanguage?: string;
  initialCompletedProblems: string[];
  initialLearnedTopics?: string[];
  hideLanguageSelector?: boolean;
}

export default function ProblemsDashboardClient({
  initialLanguage = 'python',
  initialCompletedProblems = EMPTY_STRING_ARRAY,
  initialLearnedTopics = EMPTY_STRING_ARRAY,
  hideLanguageSelector = false,
}: ProblemsDashboardClientProps) {
  // 1. Language Resolution
  const [activeLanguage, setActiveLanguage] = useState<SupportedProblemLanguage>(() => {
    const urlLang = getSearchParam('lang') || getSearchParam('language');
    const localGuest = typeof window !== 'undefined' ? localStorage.getItem('guest_lang') : null;
    return resolveActiveLanguage(urlLang, initialLanguage, localGuest);
  });

  const [completedProblems, setCompletedProblems] = useState<Set<string>>(new Set(initialCompletedProblems));
  const [learnedTopics, setLearnedTopics] = useState<Set<string>>(new Set(initialLearnedTopics));

  const initialCompletedRef = useRef(initialCompletedProblems);
  const initialLearnedRef = useRef(initialLearnedTopics);
  useEffect(() => {
    initialCompletedRef.current = initialCompletedProblems;
    initialLearnedRef.current = initialLearnedTopics;
  }, [initialCompletedProblems, initialLearnedTopics]);

  // Sync with local storage and progress events
  const refreshLocalState = useCallback((lang: string) => {
    try {
      // Completed problems sync
      const probKey = lang === 'python' ? 'completedProblems_python' : 'completedProblems';
      const savedProbs = typeof window !== 'undefined' ? localStorage.getItem(probKey) : null;
      const combinedProbs = new Set<string>(initialCompletedRef.current);
      if (savedProbs) {
        JSON.parse(savedProbs).forEach((p: string) => combinedProbs.add(p));
      }
      setCompletedProblems(combinedProbs);

      // Learned topics sync
      const topicKey = `learned_topics_${lang}`;
      const savedTopics = typeof window !== 'undefined' ? localStorage.getItem(topicKey) : null;
      const combinedTopics = new Set<string>(initialLearnedRef.current);
      if (savedTopics) {
        JSON.parse(savedTopics).forEach((t: string) => combinedTopics.add(t));
      }
      setLearnedTopics(combinedTopics);
    } catch {}
  }, []);

  useEffect(() => {
    refreshLocalState(activeLanguage);
    const handleProgressUpdate = () => refreshLocalState(activeLanguage);
    window.addEventListener('codelol-progress-update', handleProgressUpdate);
    return () => window.removeEventListener('codelol-progress-update', handleProgressUpdate);
  }, [activeLanguage, refreshLocalState]);

  // Handle language switch without full page reloads
  const handleLanguageChange = async (lang: SupportedProblemLanguage) => {
    if (lang === activeLanguage) return;
    setActiveLanguage(lang);
    refreshLocalState(lang);

    // 1. Client storage & cookies
    if (typeof window !== 'undefined') {
      localStorage.setItem('guest_lang', lang);
      setLanguageCookie(lang);
    }

    // 2. URL query param update without full reload
    const params = new URLSearchParams(window.location.search);
    params.set('lang', lang);
    params.delete('language');
    if (typeof window !== 'undefined') {
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState({}, '', newUrl);
    }

    // 3. Persist to Supabase if authenticated
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user && user.id !== 'local-guest') {
        await supabase.from('profiles').update({ learning_language: lang }).eq('id', user.id);
      }
    } catch {}
  };

  // Chapter hierarchy grouped in sequential order for active language
  const chapterGroups = useMemo<ChapterProblemGroup[]>(() => {
    return getProblemsByChapter(activeLanguage);
  }, [activeLanguage]);

  // Overall Stats
  const stats = useMemo(() => {
    let totalModules = 0;
    let completedModules = 0;
    let solvedChallenges = 0;
    let readLessons = 0;

    chapterGroups.forEach((group) => {
      group.problems.forEach((prob: ModuleProblem) => {
        totalModules++;
        const isRead = learnedTopics.has(prob.moduleId);
        const isSolved =
          completedProblems.has(prob.id) ||
          completedProblems.has(`${prob.id}-${activeLanguage}`) ||
          completedProblems.has(prob.id.replace(`-${activeLanguage}`, ''));

        if (isRead) readLessons++;
        if (isSolved) solvedChallenges++;
        if (isRead && isSolved) completedModules++;
      });
    });

    const percent = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;
    return { totalModules, completedModules, solvedChallenges, readLessons, percent };
  }, [chapterGroups, learnedTopics, completedProblems, activeLanguage]);

  const activeLanguageObj =
    PROBLEM_LANGUAGES.find((l) => l.id === activeLanguage) || PROBLEM_LANGUAGES[0];

  const handleClearFilters = () => {
    const fallback = resolveActiveLanguage(
      null,
      initialLanguage,
      typeof window !== 'undefined' ? localStorage.getItem('guest_lang') : null
    );
    if (fallback !== activeLanguage) {
      void handleLanguageChange(fallback);
    } else {
      void handleLanguageChange('javascript');
    }
  };

  return (
    <PageShell variant="default">
      <PageHeader
        meta="Practice"
        title="Solve & Conquer"
        description="Curriculum-aligned challenges. Read the lesson and solve the coding challenge to master each module."
        actions={<ModeSwitcher active="practice" />}
      />

      {/* Multi-Language Selector Bar (Hidden on /practice so only selected language shows) */}
      <section aria-label="Language" className="mt-8">
        {hideLanguageSelector ? (
          <div className="inline-flex items-center gap-2 rounded-control border border-line bg-surface px-3 py-2 text-small font-medium text-foreground">
            <span className="flex h-6 min-w-7 items-center justify-center rounded border border-line bg-surface-raised px-1 font-mono text-label text-muted">
              {activeLanguageObj.monogram}
            </span>
            <span>{activeLanguageObj.label}</span>
          </div>
        ) : (
          <div className="no-scrollbar w-full overflow-x-auto">
            <div
              role="group"
              aria-label="Choose language"
              className="mx-auto flex w-max flex-nowrap items-center gap-1 rounded-card border border-line bg-surface p-1 sm:w-auto sm:flex-wrap sm:justify-center"
            >
              <span className="hidden px-2 font-mono text-label text-muted sm:inline">Language</span>
              {PROBLEM_LANGUAGES.map((lang) => {
                const isActive = activeLanguage === lang.id;
                return (
                  <button
                    key={lang.id}
                    onClick={() => handleLanguageChange(lang.id)}
                    type="button"
                    aria-pressed={isActive}
                    className={`focus-ring flex min-h-11 shrink-0 items-center gap-2 rounded-control px-3 py-1.5 text-small font-medium transition-colors sm:min-h-9 ${
                      isActive
                        ? 'bg-accent-soft text-accent-strong'
                        : 'text-muted hover:bg-surface-raised hover:text-foreground'
                    }`}
                  >
                    <span className="font-mono text-label" aria-hidden="true">{lang.monogram}</span>
                    <span>{lang.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Stats & Dual-Gate Progress Overview */}
      <section aria-label="Progress overview" className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className={cardClasses({ className: 'flex flex-col gap-1.5 p-4' })}>
          <span className="text-label font-medium text-muted">Module mastery</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold tabular-nums text-accent-strong">
              {stats.completedModules}
            </span>
            <span className="text-small text-muted">/ {stats.totalModules}</span>
          </div>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-surface-raised">
            <div
              className="h-full rounded-full bg-accent transition-all duration-500"
              style={{ width: `${stats.percent}%` }}
            />
          </div>
        </div>

        <div className={cardClasses({ className: 'flex flex-col gap-1.5 p-4' })}>
          <span className="text-label font-medium text-muted">Lessons read</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold tabular-nums text-foreground">
              {stats.readLessons}
            </span>
            <span className="text-small text-muted">/ {stats.totalModules}</span>
          </div>
          <span className="text-label text-muted">Library topics studied</span>
        </div>

        <div className={cardClasses({ className: 'flex flex-col gap-1.5 p-4' })}>
          <span className="text-label font-medium text-muted">Challenges solved</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold tabular-nums text-success">
              {stats.solvedChallenges}
            </span>
            <span className="text-small text-muted">/ {stats.totalModules}</span>
          </div>
          <span className="text-label text-muted">Code harnesses passed</span>
        </div>

        <div className={cardClasses({ className: 'flex flex-col gap-1.5 p-4' })}>
          <span className="text-label font-medium text-muted">Complete ratio</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold tabular-nums text-accent-strong">
              {stats.percent}%
            </span>
          </div>
          <span className="text-label text-muted">Lesson and challenge both done</span>
        </div>
      </section>

      {/* Curriculum Hierarchy Chapter Grid */}
      <section className="mt-10 space-y-6">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line pb-3">
          <h2 className="flex items-center gap-2 font-display text-section font-semibold text-foreground">
            <Trophy size={20} className="text-accent-strong" aria-hidden="true" />
            <span>Curriculum problems</span>
          </h2>
          <span className="text-small text-muted">
            {chapterGroups.length} {chapterGroups.length === 1 ? 'chapter' : 'chapters'} in{' '}
            {activeLanguageObj.label}
          </span>
        </div>

        {chapterGroups.length === 0 ? (
          <EmptyState
            title={`No challenges for ${activeLanguageObj.label} yet`}
            description="Try another language or read the lesson library while this track is being built."
            icon={<Code2 size={28} strokeWidth={1.75} />}
            action={
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className={buttonClasses({ variant: 'primary', size: 'sm' })}
                >
                  Clear filters
                </button>
                <Link
                  href={`/learn?lang=${encodeURIComponent(activeLanguage)}`}
                  className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  Go to Learn
                </Link>
              </div>
            }
          />
        ) : (
          <div className="space-y-5">
            {chapterGroups.map((group) => {
              const chapterTotal = group.problems.length;
              const chapterCompleted = group.problems.filter((p: ModuleProblem) =>
                isModuleComplete(p.moduleId, p.id, activeLanguage, learnedTopics, completedProblems)
              ).length;
              const isChapterDone = chapterTotal > 0 && chapterCompleted === chapterTotal;

              return (
                <div
                  key={group.chapterId}
                  className={cardClasses({
                    className: `p-4 sm:p-5 ${
                      isChapterDone ? 'border-success/40' : ''
                    }`,
                  })}
                >
                  {/* Chapter Header */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                    <div className="flex items-center gap-2.5">
                      <Code2 size={18} className="shrink-0 text-accent-strong" aria-hidden="true" />
                      <h3 className="font-display text-base font-semibold text-foreground sm:text-lg">
                        {group.chapterTitle}
                      </h3>
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-1 font-mono text-label font-medium ${
                        isChapterDone
                          ? 'border-success/40 bg-success/10 text-success'
                          : 'border-line bg-surface-raised text-muted'
                      }`}
                    >
                      {chapterCompleted}/{chapterTotal} modules complete
                    </span>
                  </div>

                  {/* Module Cards Grid */}
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {group.problems.map((problem: ModuleProblem) => {
                      const status = getModuleCompletionStatus(
                        problem.moduleId,
                        problem.id,
                        activeLanguage,
                        learnedTopics,
                        completedProblems
                      );
                      const isFullyDone = status === 'completed';
                      const isSolved = status === 'challenge_solved';
                      const isRead = status === 'lesson_read';
                      const lessonHref = `/learn?lang=${activeLanguage}&topic=${problem.moduleId}`;
                      const challengeHref = `/problems/${problem.id}?lang=${activeLanguage}`;

                      return (
                        <div
                          key={problem.id}
                          className={`flex flex-col justify-between rounded-card border p-4 transition-colors ${
                            isFullyDone
                              ? 'border-success/40 bg-success/10'
                              : isSolved
                                ? 'border-accent-strong/40 bg-accent-soft'
                                : isRead
                                  ? 'border-warning/40 bg-warning/10'
                                  : 'border-line bg-surface-raised/60 hover:border-line-strong'
                          }`}
                        >
                          <div className="space-y-2">
                            {/* Top Indicators */}
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-label text-muted">{problem.moduleId}</span>

                              {isFullyDone ? (
                                <span className="inline-flex items-center gap-1 rounded-full border border-success/40 bg-success/10 px-2 py-0.5 text-label font-medium text-success">
                                  <Trophy size={12} aria-hidden="true" />
                                  100% complete
                                </span>
                              ) : isSolved ? (
                                <span className="text-label font-medium text-accent-strong">
                                  Challenge done
                                </span>
                              ) : isRead ? (
                                <span className="text-label font-medium text-warning">
                                  Lesson read
                                </span>
                              ) : (
                                <span className="text-label font-medium text-muted">Not started</span>
                              )}
                            </div>

                            {/* Title */}
                            <h4 className="line-clamp-1 text-small font-semibold text-foreground">
                              {problem.title}
                            </h4>
                            <p className="line-clamp-2 text-xs leading-relaxed text-muted">
                              {problem.description.replace(/```[\s\S]*?```/g, '').trim()}
                            </p>
                          </div>

                          {/* Dual Gate Status & Actions */}
                          <div className="mt-4 space-y-2.5 border-t border-line/70 pt-3">
                            <div className="flex items-center justify-between gap-2 text-label">
                              {/* Lesson Read Status */}
                              <Link
                                href={lessonHref}
                                className={`focus-ring flex items-center gap-1.5 rounded-control transition-colors ${
                                  isRead
                                    ? 'text-warning hover:text-foreground'
                                    : 'text-muted hover:text-foreground'
                                }`}
                                title="Read lesson on Learn"
                              >
                                {isRead ? (
                                  <CheckCircle2 size={14} aria-hidden="true" />
                                ) : (
                                  <Circle size={14} aria-hidden="true" />
                                )}
                                <BookOpen size={13} aria-hidden="true" />
                                <span>Lesson</span>
                              </Link>

                              {/* Challenge Solved Status */}
                              <Link
                                href={challengeHref}
                                className={`focus-ring flex items-center gap-1.5 rounded-control transition-colors ${
                                  isSolved
                                    ? 'text-success hover:text-foreground'
                                    : 'text-muted hover:text-foreground'
                                }`}
                                title="Solve coding challenge"
                              >
                                {isSolved ? (
                                  <CheckCircle2 size={14} aria-hidden="true" />
                                ) : (
                                  <Circle size={14} aria-hidden="true" />
                                )}
                                <Code2 size={13} aria-hidden="true" />
                                <span>Challenge</span>
                              </Link>
                            </div>

                            {/* Action Button */}
                            {isFullyDone ? (
                              <Link
                                href={challengeHref}
                                className={buttonClasses({
                                  variant: 'secondary',
                                  size: 'sm',
                                  className: 'w-full',
                                })}
                              >
                                Practice again
                                <ArrowRight size={13} aria-hidden="true" />
                              </Link>
                            ) : isSolved && !isRead ? (
                              <Link
                                href={lessonHref}
                                className={buttonClasses({
                                  variant: 'secondary',
                                  size: 'sm',
                                  className: 'w-full',
                                })}
                              >
                                Finish module by reading
                                <BookOpen size={14} aria-hidden="true" />
                              </Link>
                            ) : (
                              <Link
                                href={challengeHref}
                                className={buttonClasses({
                                  variant: 'secondary',
                                  size: 'sm',
                                  className: 'w-full',
                                })}
                              >
                                Solve challenge
                                <Code2 size={14} aria-hidden="true" />
                              </Link>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </PageShell>
  );
}
