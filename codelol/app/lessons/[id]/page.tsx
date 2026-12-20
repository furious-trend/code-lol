// agent-notes: { ctx: "Individual lesson deep-dive explanation page with interactive concepts and code", deps: ["@/lib/lessons", "@/components/RoastCard"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import { allLessons } from '@/lib/lessons';
import { useRoast } from '@/hooks/useRoast';
import { RoastCard } from '@/components/RoastCard';
import { useMemeSound } from '@/hooks/useMemeSound';
import { PageShell } from '@/components/ui/PageShell';
import { buttonClasses } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import { CheckCircle2, ChevronLeft, ChevronRight, AlertTriangle, Code2, Lightbulb } from 'lucide-react';


export default function LessonExplanationPage() {
  const params = useParams();
  const router = useRouter();
  const idParam = params.id as string;
  const numericId = Number(idParam);
  
  const [humorPref, setHumorPref] = useState<'general' | 'tamil'>('general');
  const [learningLanguage, setLearningLanguage] = useState<string>('javascript');
  const [isLangLoaded, setIsLangLoaded] = useState(false);
  const [lesson, setLesson] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isPython = learningLanguage === "python" || isNaN(numericId) || lesson?.language === "python";
  const examples = isPython && lesson ? [
    {
      title: lesson.title,
      explanation: lesson.explanation,
      code: lesson.codeExample,
      lineExplanation: lesson.funnyLineGeneral || "",
      memeNote: lesson.funnyLineTamil || "",
      proudGeneral: lesson.proudSuccessGeneral || "",
      proudTamil: lesson.proudSuccessTamil || "",
      practicePrompt: lesson.practicePrompt || ""
    }
  ] : (lesson?.workoutSteps || lesson?.examples || lesson?.lessons || []);
  const hasWorkoutSteps = !!lesson?.workoutSteps || isPython;
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const { isRoasting, roastStatus, roastData, roastError, handleRoast, clearRoast } = useRoast();
  const { playMemeSound } = useMemeSound();
  const supabase = createClient();

  useEffect(() => {
    async function loadPref() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user && user.id !== 'local-guest') {
          const { data: profile } = await supabase
            .from('profiles')
            .select('humor_preference, learning_language')
            .eq('id', user.id)
            .single();
          if (profile?.humor_preference) {
            setHumorPref(profile.humor_preference);
          }
          if (profile?.learning_language) {
            setLearningLanguage(profile.learning_language);
          }
        } else {
          const storedHumor = localStorage.getItem('guest_humor');
          if (storedHumor === 'tamil' || storedHumor === 'general') {
            setHumorPref(storedHumor);
          }
          const storedLang = localStorage.getItem('guest_lang');
          if (storedLang) {
            setLearningLanguage(storedLang);
          }
        }
      } catch (err) {
        console.error("Error loading user preferences:", err);
      } finally {
        setIsLangLoaded(true);
      }
    }
    loadPref();
  }, [supabase]);

  useEffect(() => {
    if (!isLangLoaded) return;
    setIsLoading(true);

    async function fetchLesson() {
      try {
        if (isNaN(numericId)) {
          // String ID, look up in Python curriculum first
          const { pythonCurriculum } = await import('@/lib/python/curriculum');
          let foundLesson: any = null;
          for (const chapter of pythonCurriculum || []) {
            const l = chapter.lessons?.find((l: any) => l.id === idParam);
            if (l) {
              foundLesson = { ...l, chapter: chapter.title };
              break;
            }
          }

          // Legacy ID alias lookup fallback
          if (!foundLesson) {
            const aliasMap: Record<string, string> = {
              'ch16-l1': 'ch17-l1',
              'ch16-l2': 'ch17-l2',
              'ch16-l3': 'ch17-l3',
              'ch17-l1': 'ch18-l1',
              'ch17-l2': 'ch18-l2',
              'ch17-l3': 'ch18-l3',
              'ch18-l1': 'ch19-l1',
              'ch18-l2': 'ch19-l2',
              'ch18-l3': 'ch19-l3',
              'ch19-l1': 'ch20-l1',
              'ch19-l2': 'ch20-l2',
              'ch19-l3': 'ch20-l3',
              'ch9-files-l1': 'ch9-l1',
              'ch9-files-l2': 'ch9-l2',
              'ch9-files-l3': 'ch9-l3',
            };
            const mappedId = aliasMap[idParam];
            if (mappedId) {
              for (const chapter of pythonCurriculum || []) {
                const l = chapter.lessons?.find((l: any) => l.id === mappedId);
                if (l) {
                  foundLesson = { ...l, chapter: chapter.title };
                  break;
                }
              }
            }
          }

          if (foundLesson) {
            setLesson(foundLesson);
            setLearningLanguage('python');
          } else {
            // Fallback: search general lessons by string match
            const lessonsMod = await import('@/lib/lessons');
            const otherLesson = 
              (learningLanguage === "python" ? lessonsMod.pythonAllLessons?.find((l: any) => String(l.id) === idParam) : null) ||
              lessonsMod.allLessons?.find((l: any) => String(l.id) === idParam) ||
              lessonsMod.pythonAllLessons?.find((l: any) => String(l.id) === idParam) ||
              lessonsMod.cAllLessons?.find((l: any) => String(l.id) === idParam) ||
              lessonsMod.cppAllLessons?.find((l: any) => String(l.id) === idParam) ||
              lessonsMod.javaAllLessons?.find((l: any) => String(l.id) === idParam);
            setLesson(otherLesson || null);
          }
        } else {
          // Numeric ID, check active language first, then fallback
          const lessonsMod = await import('@/lib/lessons');
          let foundLang: string | null = null;
          let foundLesson: any = null;

          if (learningLanguage === 'python' && lessonsMod.pythonAllLessons?.find(l => l.id === numericId)) {
            foundLesson = lessonsMod.pythonAllLessons.find(l => l.id === numericId);
            foundLang = 'python';
          } else if (learningLanguage === 'c' && lessonsMod.cAllLessons?.find(l => l.id === numericId)) {
            foundLesson = lessonsMod.cAllLessons.find(l => l.id === numericId);
            foundLang = 'c';
          } else if (learningLanguage === 'cpp' && lessonsMod.cppAllLessons?.find(l => l.id === numericId)) {
            foundLesson = lessonsMod.cppAllLessons.find(l => l.id === numericId);
            foundLang = 'cpp';
          } else if (learningLanguage === 'java' && lessonsMod.javaAllLessons?.find(l => l.id === numericId)) {
            foundLesson = lessonsMod.javaAllLessons.find(l => l.id === numericId);
            foundLang = 'java';
          } else if (lessonsMod.allLessons?.find(l => l.id === numericId)) {
            foundLesson = lessonsMod.allLessons.find(l => l.id === numericId);
            foundLang = 'javascript';
          } else if (lessonsMod.pythonAllLessons?.find(l => l.id === numericId)) {
            foundLesson = lessonsMod.pythonAllLessons.find(l => l.id === numericId);
            foundLang = 'python';
          } else if (lessonsMod.cAllLessons?.find(l => l.id === numericId)) {
            foundLesson = lessonsMod.cAllLessons.find(l => l.id === numericId);
            foundLang = 'c';
          } else if (lessonsMod.cppAllLessons?.find(l => l.id === numericId)) {
            foundLesson = lessonsMod.cppAllLessons.find(l => l.id === numericId);
            foundLang = 'cpp';
          } else if (lessonsMod.javaAllLessons?.find(l => l.id === numericId)) {
            foundLesson = lessonsMod.javaAllLessons.find(l => l.id === numericId);
            foundLang = 'java';
          }

          if (foundLesson) {
            setLesson(foundLesson);
            if (foundLang && foundLang !== learningLanguage) {
              setLearningLanguage(foundLang);
            }
          } else {
            // Fallback: check Python curriculum by ID match
            const { pythonCurriculum } = await import('@/lib/python/curriculum');
            let pyLesson: any = null;
            for (const chapter of pythonCurriculum || []) {
              const l = chapter.lessons?.find((l: any) => String(l.id) === String(numericId));
              if (l) {
                pyLesson = { ...l, chapter: chapter.title };
                break;
              }
            }
            if (pyLesson) {
              setLesson(pyLesson);
              setLearningLanguage('python');
            } else {
              setLesson(null);
            }
          }
        }
      } catch (err) {
        console.error("Error loading lesson:", err);
        setLesson(null);
      } finally {
        setIsLoading(false);
      }
    }

    fetchLesson();
  }, [idParam, numericId, isLangLoaded]);

  const handleExplain = async (code: string) => {
    if (!code) return;
    await handleRoast(code, undefined, undefined, undefined, humorPref, learningLanguage);
    playMemeSound(false, humorPref); // Play meme sound when roast finishes
  };

  if (isLoading) {
    return (
      <PageShell variant="default">
        <div className="flex min-h-[50vh] items-center justify-center">
          <Spinner label="Loading lesson" />
        </div>
      </PageShell>
    );
  }

  if (!lesson && !isLoading) {
    return (
      <PageShell variant="default">
        <div className="mx-auto max-w-2xl py-10">
          <EmptyState
            title="Lesson not found"
            description="This lesson may have moved or the link is out of date. Pick a language track from Learn to keep going."
            icon={<AlertTriangle size={26} />}
            action={
              <button
                type="button"
                onClick={() => router.push('/learn')}
                className={buttonClasses({ variant: 'primary' })}
              >
                Go to Learn
              </button>
            }
          />
        </div>
      </PageShell>
    );
  }

  const handleNext = () => {
    if (currentSlide < examples.length - 1) {
      setCurrentSlide((s) => s + 1);
      clearRoast();
    } else {
      router.push(isPython ? `/learn?language=python&level=${lesson.id}` : `/learn?level=${lesson.id}`);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide((s) => s - 1);
      clearRoast();
    }
  };

  const currentExample = examples[currentSlide];

  return (
    <PageShell variant="default" className="py-6 sm:py-8">
      <div className="overflow-hidden rounded-panel border border-line bg-surface shadow-card">
        <div className="lg:grid lg:grid-cols-2">
        {/* LEFT PAGE: Concept & Jokes */}
        <div className="flex min-h-[500px] flex-col border-b border-line p-5 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="flex-1">
            <div className="mb-7 flex items-center gap-3">
              <button
                type="button"
                onClick={() => router.push('/learn')}
                className={buttonClasses({ variant: 'ghost', size: 'sm', className: 'shrink-0 px-2' })}
                aria-label="Go back to Learn"
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <h1 className="font-display text-title font-bold text-foreground">{lesson.title}</h1>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-label text-muted">
                  <span>{lesson.chapter}</span>
                  <span>Page {currentSlide + 1}</span>
                </p>
              </div>
            </div>

            {currentSlide === 0 && lesson.biteSized && (
              <div className="mb-8 space-y-5">
                <div className="rounded-card border border-dashed border-line bg-background p-5">
                  <h3 className="mb-2 font-display text-section font-semibold text-foreground">Meaning</h3>
                  <p className="text-body leading-relaxed text-foreground">
                    {humorPref === 'general' && lesson.biteSized.meaningGeneral ? lesson.biteSized.meaningGeneral : lesson.biteSized.meaning}
                  </p>
                </div>
                {((humorPref === 'tamil' && lesson.biteSized.funnyEgTamil) || (humorPref === 'general' && (lesson.biteSized.funnyEgGeneral || lesson.biteSized.funnyEgTamil))) && (
                  <div className="rounded-card border border-line bg-accent-soft p-5">
                    <h3 className="mb-2 font-display text-section font-semibold text-accent-strong">
                      Funny example ({humorPref === 'tamil' ? 'Tamil' : 'General'})
                    </h3>
                    <p className="text-small italic leading-relaxed text-foreground">
                      &quot;{humorPref === 'general' && lesson.biteSized.funnyEgGeneral ? lesson.biteSized.funnyEgGeneral : lesson.biteSized.funnyEgTamil}&quot;
                    </p>
                  </div>
                )}
              </div>
            )}

            {currentSlide === 0 && !lesson.biteSized && lesson.deepConcept && (
              <div className="mb-8 space-y-5">
                <div className="rounded-card border border-dashed border-line bg-background p-5">
                  <h3 className="mb-2 font-display text-section font-semibold text-foreground">What is it?</h3>
                  <p className="text-body leading-relaxed text-foreground">{lesson.deepConcept.whatIsIt}</p>
                </div>
                <div className="rounded-card border border-dashed border-line bg-background p-5">
                  <h3 className="mb-2 font-display text-section font-semibold text-foreground">Under the Hood</h3>
                  <p className="text-body leading-relaxed text-foreground">{lesson.deepConcept.underTheHood}</p>
                </div>
              </div>
            )}

            {currentSlide === 0 && !lesson.biteSized && lesson.humor && lesson.humor[humorPref] && (
              <div className="mb-8 space-y-5">
                <div className="rounded-card border border-line bg-accent-soft p-5">
                  <h3 className="mb-2 font-display text-section font-semibold text-accent-strong">
                    Analogy ({humorPref === 'tamil' ? 'Tamil' : 'General'})
                  </h3>
                  <p className="text-small italic leading-relaxed text-foreground">
                    &quot;{lesson.humor[humorPref].analogy}&quot;
                  </p>
                  {lesson.humor[humorPref].punchline && (
                    <p className="mt-2 text-small font-semibold text-accent-strong">{lesson.humor[humorPref].punchline}</p>
                  )}
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={`exp-${currentSlide}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {hasWorkoutSteps ? (
                  <>
                    <h2 className="mb-3 font-display text-section font-semibold text-foreground">
                      {currentExample?.title || 'Workout step'}
                    </h2>
                    {isPython && currentExample?.explanation && (
                      <p className="mb-4 text-body leading-relaxed text-foreground">
                        {currentExample.explanation}
                      </p>
                    )}
                    <p className="text-body font-medium leading-relaxed text-foreground">
                      {currentExample?.lineExplanation}
                    </p>
                    {currentExample?.memeNote && (
                      <p className="mt-4 flex items-start gap-1.5 font-mono text-small italic text-muted">
                        <Lightbulb size={14} className="mt-0.5 shrink-0 text-warning" aria-hidden="true" />
                        <span>Note: {currentExample.memeNote}</span>
                      </p>
                    )}
                    {(currentExample?.proudTamil || currentExample?.proudGeneral) && (
                      <div className="mt-4 rounded-card border border-success/30 bg-success/10 p-4">
                        <span className="mb-1 flex items-center gap-1.5 text-label font-medium text-success">
                          <CheckCircle2 size={14} aria-hidden="true" />
                          Proud victory quote
                        </span>
                        <p className="text-small font-medium italic text-foreground">
                          &quot;{humorPref === 'tamil' ? currentExample.proudTamil || currentExample.proudGeneral : currentExample.proudGeneral || currentExample.proudTamil}&quot;
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <h2 className="mb-3 font-display text-section font-semibold text-foreground">The concept</h2>
                    <p className="text-body font-medium leading-relaxed text-foreground">
                      {currentExample?.explanation || 'No explanation provided for this example.'}
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT PAGE: Code & Execution */}
        <div className="relative flex min-h-[500px] flex-col bg-background p-5 sm:p-8">
          <div className="flex-1">
            <h2 className="mb-5 flex items-center gap-2 font-display text-section font-semibold text-foreground">
              <Code2 size={18} className="text-accent-strong" aria-hidden="true" />
              The code
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={`code-${currentSlide}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <div className="overflow-hidden rounded-card border border-line bg-surface">
                  <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-2 sm:px-6">
                    <span className="font-mono text-label text-muted">Code example</span>
                    <button
                      type="button"
                      onClick={() => handleExplain(currentExample?.code || '')}
                      disabled={isRoasting || !currentExample?.code}
                      className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                    >
                      {isRoasting ? 'Thinking...' : 'Explain this'}
                    </button>
                  </div>
                  <div className="overflow-x-auto p-5 font-mono text-small text-foreground sm:p-6">
                    <pre><code>{currentExample?.code || '// No code available'}</code></pre>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Roast Results */}
            {(isRoasting || roastError || roastData) && (
              <div className="mt-6 space-y-3">
                {isRoasting && (
                  <div className="rounded-card border border-line bg-surface p-4">
                    <Spinner label={roastStatus || 'Bugsy is reading your code'} />
                  </div>
                )}
                {roastError && (
                  <div role="alert" className="rounded-control border border-danger/40 bg-danger/10 p-4 text-small text-danger">
                    {roastError}
                  </div>
                )}
                {roastData && !isRoasting && (
                  <div>
                    <RoastCard
                      roast={roastData.roast}
                      fix={roastData.fix}
                      mood={roastData.mood}
                      gifUrl={roastData.gifUrl}
                      onDismiss={() => clearRoast()}
                      onReplayAudio={() => playMemeSound(false, humorPref)}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        </div>

        {/* Unified pagination footer */}
      <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-8">
        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-2" aria-hidden="true">
            {examples.map((_: any, idx: number) => (
              <span
                key={idx}
                className={`h-2 w-2 rounded-full transition-colors ${
                  currentSlide === idx ? 'bg-accent-strong' : 'bg-line-strong'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-label text-muted">
            Page {currentSlide + 1} of {examples.length}
          </span>
        </div>

        <div className="flex w-full items-center justify-between gap-2 lg:w-auto lg:justify-end">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className={buttonClasses({ variant: 'secondary', size: 'sm' })}
          >
            <ChevronLeft size={15} aria-hidden="true" />
            <span>Previous</span>
          </button>
          <span className="font-mono text-label text-muted lg:hidden">
            {currentSlide + 1} / {examples.length}
          </span>
          {currentSlide === examples.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className={buttonClasses({ variant: 'primary', size: 'sm' })}
            >
              <span>Code it now</span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className={buttonClasses({ variant: 'secondary', size: 'sm' })}
            >
              <span>Turn page</span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      </div>
    </PageShell>
  );
}
