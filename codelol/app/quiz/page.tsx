'use client';

// agent-notes: { ctx: "Language-aware Quiz workspace with explicit banks, honest unavailable state and accessible feedback", deps: ["@/lib/quizzes", "@/lib/quizzes-c", "@/lib/quizzes-cpp", "@/lib/quizzes-java", "@/lib/languages", "@/lib/progress", "@/components/ReactionMedia", "@/components/ui/PageShell", "@/components/ui/PageHeader", "@/components/ui/EmptyState", "@/components/ui/Spinner", "@/components/ui/Card"], state: "active", last: "sato@2026-12-20" }
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { quizzes, type QuizTopic } from '@/lib/quizzes';
import { cQuizzes } from '@/lib/quizzes-c';
import { cppQuizzes } from '@/lib/quizzes-cpp';
import { javaQuizzes } from '@/lib/quizzes-java';
import { LANGUAGES } from '@/lib/languages';
import type { SupportedLanguage } from '@/lib/executors/types';
import { useMemeSound } from '@/hooks/useMemeSound';
import { ReactionMedia } from '@/components/ReactionMedia';
import { saveQuizProgress } from '@/lib/progress';
import { createClient } from '@/lib/supabase/client';
import { PageShell } from '@/components/ui/PageShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import { buttonClasses } from '@/components/ui/Button';
import { cardClasses } from '@/components/ui/Card';
import { CheckCircle2, CircleHelp, XCircle, Trophy } from 'lucide-react';

const QUIZ_BANKS: Partial<Record<SupportedLanguage, Record<string, QuizTopic>>> = {
  javascript: quizzes,
  c: cQuizzes,
  cpp: cppQuizzes,
  java: javaQuizzes,
};

const SUPPORTED_LANGUAGE_IDS: SupportedLanguage[] = [
  'javascript',
  'typescript',
  'python',
  'c',
  'cpp',
  'java',
  'rust',
  'sql',
];

const TIERS: QuizTopic['tier'][] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

function getLanguageLabel(id: string): string {
  return LANGUAGES[id as SupportedLanguage]?.label || id;
}

function isSupportedLanguage(id: string): id is SupportedLanguage {
  return (SUPPORTED_LANGUAGE_IDS as string[]).includes(id);
}

export default function QuizPage() {
  const [topic, setTopic] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [gifUrl, setGifUrl] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [humorPref, setHumorPref] = useState<'general' | 'tamil'>('general');
  const [learningLanguage, setLearningLanguage] = useState<string>('javascript');
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function loadPref() {
      const storedHumor = localStorage.getItem('guest_humor');
      if (storedHumor === 'tamil' || storedHumor === 'general') setHumorPref(storedHumor);
      const storedLang = localStorage.getItem('guest_lang');
      if (storedLang && isSupportedLanguage(storedLang)) {
        setLearningLanguage(storedLang);
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (user && user.id !== 'local-guest') {
        const { data: profile } = await supabase
          .from('profiles')
          .select('humor_preference, learning_language')
          .eq('id', user.id)
          .single();
        if (profile?.humor_preference === 'general' || profile?.humor_preference === 'tamil') {
          setHumorPref(profile.humor_preference);
        }
        if (profile?.learning_language && isSupportedLanguage(profile.learning_language)) {
          setLearningLanguage(profile.learning_language);
        }
      }
    }
    loadPref();
  }, [supabase]);

  const { playMemeSound } = useMemeSound();
  const bank = QUIZ_BANKS[learningLanguage as SupportedLanguage];
  const languageLabel = getLanguageLabel(learningLanguage);
  const currentTopic = topic && bank ? bank[topic] : null;
  const currentQuiz = currentTopic?.questions ?? [];
  const currentQuestion = currentQuiz[currentQuestionIndex];

  const handleStart = (selectedTopic: string) => {
    setTopic(selectedTopic);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setGifUrl(null);
    setIsFinished(false);
    setScore(0);
  };

  const handleBackToTopics = () => {
    setTopic(null);
    setIsFinished(false);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setGifUrl(null);
    setScore(0);
  };

  const handleOptionClick = async (index: number) => {
    if (isAnswered || !currentQuestion) return;

    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === currentQuestion.correctIndex;
    if (isCorrect) setScore((s) => s + 1);

    playMemeSound(isCorrect, humorPref);

    try {
      const { getResultGif } = await import('@/lib/localGifs');
      setGifUrl(getResultGif(isCorrect, humorPref));
    } catch (e) {
      console.error('Failed to load local GIF', e);
      setGifUrl('error');
    }
  };

  const completeQuiz = async () => {
    setIsSaving(true);
    try {
      await saveQuizProgress(learningLanguage);
    } catch (err: unknown) {
      console.error('Unexpected error saving progress:', (err as Error)?.message || err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleNext = async () => {
    if (currentQuestionIndex < currentQuiz.length - 1) {
      setCurrentQuestionIndex((i) => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setGifUrl(null);
    } else {
      setIsFinished(true);
      await completeQuiz();
    }
  };

  if (!topic) {
    if (!bank) {
      return (
        <PageShell variant="default">
          <PageHeader
            title="Quiz"
            description="Check what you know and find the gaps."
            meta={`Language: ${languageLabel}`}
          />
          <div className="mt-8">
            <EmptyState
              title={`No quiz bank for ${languageLabel} yet`}
              description="Quizzes are available for JavaScript, C, C++, and Java right now. Try the JavaScript quiz or keep learning while we build the rest."
              icon={<CircleHelp size={28} strokeWidth={1.75} />}
              action={
                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => setLearningLanguage('javascript')}
                    className={buttonClasses({ variant: 'primary' })}
                  >
                    Open JavaScript quiz
                  </button>
                  <Link
                    href={`/learn?lang=${encodeURIComponent(learningLanguage)}`}
                    className={buttonClasses({ variant: 'secondary' })}
                  >
                    Go to Learn
                  </Link>
                </div>
              }
            />
          </div>
        </PageShell>
      );
    }

    const topics = Object.values(bank);
    const groupedTopics = TIERS.map((tier) => ({
      tier,
      topics: topics.filter((t) => t.tier === tier),
    })).filter((group) => group.topics.length > 0);
    const topicNumberById = new Map(
      groupedTopics.flatMap((group) => group.topics).map((topic, index) => [topic.id, index + 1])
    );

    return (
      <PageShell variant="default">
        <PageHeader
          title="Quiz"
          description="Pick a topic to test your knowledge. Topics are grouped by difficulty."
          meta={`Language: ${languageLabel}`}
          actions={
            <Link
              href={`/learn?lang=${encodeURIComponent(learningLanguage)}`}
              className={buttonClasses({ variant: 'secondary', size: 'sm' })}
            >
              Back to Learn
            </Link>
          }
        />

        <div className="mt-8 space-y-10">
          {groupedTopics.map(({ tier, topics: tierTopics }) => (
            <section key={tier} className="space-y-4">
              <div className="flex items-baseline gap-3 border-b border-line pb-2">
                <h2 className="font-display text-section font-semibold text-foreground">{tier}</h2>
                <span className="font-mono text-label text-muted">
                  {tierTopics.length} {tierTopics.length === 1 ? 'topic' : 'topics'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tierTopics.map((t) => {
                  const topicNumber = topicNumberById.get(t.id) ?? 0;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleStart(t.id)}
                      className={cardClasses({
                        interactive: true,
                        className:
                          'focus-ring group flex flex-col gap-3 p-5 text-left',
                      })}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-label text-muted">
                          {String(topicNumber).padStart(2, '0')}
                        </span>
                        <span className="rounded-full border border-line bg-background px-2.5 py-0.5 font-mono text-label text-muted">
                          {t.questions.length} questions
                        </span>
                      </div>
                      <h3 className="font-display text-base font-semibold text-foreground transition-colors group-hover:text-accent-strong">
                        {t.title}
                      </h3>
                      <span className="text-small font-medium text-accent-strong">Start quiz</span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </PageShell>
    );
  }

  if (!currentTopic || currentQuiz.length === 0) {
    return (
      <PageShell variant="narrow">
        <PageHeader title={currentTopic?.title || 'Quiz'} meta={`Language: ${languageLabel}`} />
        <div className="mt-8">
          <EmptyState
            title="This quiz has no questions yet"
            description="Pick another topic to keep practicing."
            icon={<CircleHelp size={28} strokeWidth={1.75} />}
            action={
              <button
                type="button"
                onClick={handleBackToTopics}
                className={buttonClasses({ variant: 'primary' })}
              >
                Back to topics
              </button>
            }
          />
        </div>
      </PageShell>
    );
  }

  if (isFinished) {
    const perfect = currentQuiz.length > 0 && score === currentQuiz.length;
    return (
      <PageShell variant="narrow" fill className="items-center justify-center">
        <div className={cardClasses({ className: 'w-full max-w-md p-6 text-center sm:p-8' })}>
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-accent-strong/40 bg-accent-soft text-accent-strong">
            {perfect ? (
              <Trophy size={26} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <CircleHelp size={26} strokeWidth={1.75} aria-hidden="true" />
            )}
          </div>
          <h1 className="font-display text-title font-bold text-foreground">Quiz complete</h1>
          <p className="mt-3 font-display text-2xl font-semibold tabular-nums text-foreground">
            You scored {score} / {currentQuiz.length}
          </p>
          <p className="mt-2 text-body text-muted">
            {perfect
              ? "Perfect score! You're a coding wizard."
              : 'Keep practicing. You will get it next time.'}
          </p>
          <div className="mt-6">
            {isSaving ? (
              <Spinner label="Saving your progress" />
            ) : (
              <button
                type="button"
                onClick={handleBackToTopics}
                className={`${buttonClasses({ variant: 'primary' })} w-full`}
              >
                Back to topics
              </button>
            )}
          </div>
        </div>
      </PageShell>
    );
  }

  if (!currentQuestion) {
    return (
      <PageShell variant="narrow">
        <EmptyState
          title="Question not available"
          description="Something went wrong loading this question. Go back to the topic list and try again."
          action={
            <button
              type="button"
              onClick={handleBackToTopics}
              className={buttonClasses({ variant: 'primary' })}
            >
              Back to topics
            </button>
          }
        />
      </PageShell>
    );
  }

  const wasCorrect = selectedOption === currentQuestion.correctIndex;

  return (
    <PageShell variant="default">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="flex flex-wrap items-center gap-x-2 font-mono text-label text-muted">
              <span>{currentTopic.title}</span>
              <span>Question {currentQuestionIndex + 1} of {currentQuiz.length}</span>
            </p>
            <h1 className="mt-1 font-display text-title font-bold text-foreground">{currentTopic.title}</h1>
          </div>
          <button
            type="button"
            onClick={handleBackToTopics}
            className={buttonClasses({ variant: 'secondary', size: 'sm' })}
          >
            Back to topics
          </button>
        </div>

        <div className={cardClasses({ className: 'p-5 sm:p-8' })}>
          <h2 className="font-display text-section font-semibold leading-snug text-foreground">
            {currentQuestion.question}
          </h2>

          <div className="mt-6 flex flex-col gap-3">
            {currentQuestion.options.map((option: string, idx: number) => {
              let stateClasses =
                'border-line bg-background text-foreground hover:border-line-strong hover:bg-surface-raised';
              let stateIcon = (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-mono text-label text-muted">
                  {String.fromCharCode(65 + idx)}
                </span>
              );

              if (isAnswered) {
                if (idx === currentQuestion.correctIndex) {
                  stateClasses = 'border-success/60 bg-success/10 text-foreground';
                  stateIcon = <CheckCircle2 size={18} className="shrink-0 text-success" aria-hidden="true" />;
                } else if (idx === selectedOption) {
                  stateClasses = 'border-danger/60 bg-danger/10 text-foreground';
                  stateIcon = <XCircle size={18} className="shrink-0 text-danger" aria-hidden="true" />;
                } else {
                  stateClasses = 'border-line bg-background text-muted opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnswered}
                  aria-pressed={selectedOption === idx}
                  className={`focus-ring flex min-h-11 items-start gap-3 rounded-control border p-3.5 text-left text-body transition-colors ${stateClasses}`}
                >
                  {stateIcon}
                  <span className="pt-0.5 font-medium">{option}</span>
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className="mt-8 space-y-4 border-t border-line pt-6"
              aria-live="polite"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                {gifUrl === 'error' ? (
                  <div
                    role="status"
                    className="flex h-40 w-full shrink-0 items-center justify-center rounded-card border border-line bg-background p-4 text-center text-small text-muted sm:h-44 sm:w-44"
                  >
                    Reaction image unavailable.
                  </div>
                ) : gifUrl ? (
                  <ReactionMedia
                    src={gifUrl}
                    alt="Reaction meme"
                    className="h-40 w-full shrink-0 rounded-card border border-line bg-background object-cover sm:h-44 sm:w-44"
                  />
                ) : (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex h-40 w-full shrink-0 items-center justify-center rounded-card border border-line bg-background sm:h-44 sm:w-44"
                  >
                    <Spinner label="Loading reaction" />
                  </div>
                )}

                <div className="min-w-0 flex-1 space-y-3">
                  <h3
                    className={`flex items-center gap-2 font-display text-section font-semibold ${
                      wasCorrect ? 'text-success' : 'text-danger'
                    }`}
                  >
                    {wasCorrect ? (
                      <CheckCircle2 size={18} aria-hidden="true" />
                    ) : (
                      <XCircle size={18} aria-hidden="true" />
                    )}
                    {wasCorrect ? 'Nailed it!' : 'Not quite.'}
                  </h3>
                  <p className="text-body text-muted">{currentQuestion.explanation}</p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className={buttonClasses({ variant: 'primary' })}
                  >
                    {currentQuestionIndex < currentQuiz.length - 1 ? 'Next question' : 'Finish quiz'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
