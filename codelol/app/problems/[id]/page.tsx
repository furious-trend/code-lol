// agent-notes: { ctx: "Problem solver page with solution gating, progressive hints, Ctrl+Enter shortcuts, and roast feedback", deps: ["@/lib/problems", "@/lib/executor", "@/lib/progress", "@/components/Bugsy"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import { problems, getModuleProblem, resolveActiveLanguage, ModuleProblem, getProblemSolution } from '@/lib/problems';
import { useRoast } from '@/hooks/useRoast';
import { RoastCard } from '@/components/RoastCard';
import { MemeVideoPool } from '@/components/MemeVideoPool';
import { AiRoastControls } from '@/components/AiRoastControls';
import { useMemeSound } from '@/hooks/useMemeSound';
import { executeCode } from '@/lib/executor';
import { runTestSuite, runCode, normalizeOutput } from '@/lib/runCode';
import { DSA_LANGUAGE_LIST, LANGUAGES, normalizeSupportedLanguage } from '@/lib/languages';
import type { TestCase, TestCaseResult } from '@/lib/executors/types';
import { saveProblemCompletion } from '@/lib/progress';
import { getRandomLoadingMessage, getRandomSuccessMessage, getRandomNudgeMessage } from '@/lib/funnyCopy';
import { MilestoneCelebration } from '@/components/MilestoneCelebration';
import { Bugsy } from '@/components/Bugsy';
import ReactMarkdown from 'react-markdown';
import { createClient } from '@/lib/supabase/client';
import confetti from 'canvas-confetti';
import { getResultGif } from '@/lib/localGifs';
import { ReactionMedia } from '@/components/ReactionMedia';
import { translateBeginnerError } from '@/lib/beginnerErrors';
import { MobileSymbolBar } from '@/components/MobileSymbolBar';
import { normalizeHumorPreference } from '@/lib/humorLanguages';
import type { HumorPreference } from '@/lib/python/types';
import { buttonClasses } from '@/components/ui/Button';
import { PageShell } from '@/components/ui/PageShell';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import {
  FileText,
  Code2,
  Terminal,
  Lightbulb,
  Lock,
  Unlock,
  Flag,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ArrowRight,
  RotateCcw,
  Copy,
  Check,
} from 'lucide-react';

function getSearchParam(key: string): string | null {
  if (typeof window !== 'undefined' && window.location && window.location.search) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch {
      return null;
    }
  }
  return null;
}

const getTimestamp = () => Date.now();

export default function ProblemSolverPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const queryLang = getSearchParam('lang') || getSearchParam('language');


  const [activeLang, setActiveLang] = useState<string>(() => {
    const localGuest = typeof window !== 'undefined' ? localStorage.getItem('guest_lang') : null;
    if (typeof resolveActiveLanguage === 'function') {
      return resolveActiveLanguage(queryLang, null, localGuest);
    }
    return queryLang || 'javascript';
  });

  const moduleProb = typeof getModuleProblem === 'function' ? getModuleProblem(id, activeLang) : undefined;
  const problem = moduleProb || problems.find((p: any) => p.id === id);
  
  // Find next problem in the same category
  const categoryProblems = problems.filter((p: any) => p?.difficulty === (problem as any)?.difficulty || (problem as any)?.tier);
  const catIdx = categoryProblems.findIndex((p: any) => p.id === problem?.id);
  const nextProblem = catIdx !== -1 && catIdx < categoryProblems.length - 1 ? categoryProblems[catIdx + 1] : null;

  const [code, setCode] = useState(problem?.starterCode || '');
  const [mobileTab, setMobileTab] = useState<'desc' | 'editor' | 'output'>('desc');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testResults, setTestResults] = useState<{passed: number, total: number, log: string[]} | null>(null);
  const [rawOutput, setRawOutput] = useState('');
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null);
  const [loadingMsg, setLoadingMsg] = useState('Compiling... please wait');
  const [successMsg, setSuccessMsg] = useState('Accepted! All tests passed.');
  const [nudgeMsg, setNudgeMsg] = useState('One more? Bugsy dares you.');
  
  const [showMilestone, setShowMilestone] = useState(false);
  const [milestoneData, setMilestoneData] = useState<{milestone: number, type: 'problem' | 'level'} | null>(null);
  
  // Gating & Progressive Hints State
  const [isSolved, setIsSolved] = useState(false);
  const [isForfeited, setIsForfeited] = useState(false);
  const [showForfeitModal, setShowForfeitModal] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showHint2, setShowHint2] = useState(false);
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<'problem' | 'solution'>('problem');
  const [copiedSolution, setCopiedSolution] = useState(false);

  const { isRoasting, roastStatus, roastData, roastError, runTrigger, notifyRunStart, handleRoast, clearRoast } = useRoast();
  const { playMemeSound } = useMemeSound();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const startTimeRef = useRef<number | null>(null);
  const supabase = useMemo(() => createClient(), []);

  const beginnerTip = useMemo(() => {
    const errorText = rawOutput || (testResults && testResults.passed !== testResults.total ? testResults.log?.join('\n') : '');
    return translateBeginnerError(errorText, activeLang);
  }, [rawOutput, testResults, activeLang]);
  const [humorPref, setHumorPref] = useState<HumorPreference>('general');
  const [learningLanguage, setLearningLanguage] = useState<string>('javascript');
  const [isLessonRead, setIsLessonRead] = useState(false);

  const hints = (problem as any)?.hints;
  const moduleId = (problem as any)?.moduleId;
  const chapterId = (problem as any)?.chapterId;

  const refSolution = problem ? getProblemSolution(problem, activeLang) : {
    code: '// Reference solution',
    explanation: 'Solve this challenge to unlock the breakdown.',
    syntaxClue: 'Check parameter types and return requirements.'
  };

  const [suiteResults, setSuiteResults] = useState<TestCaseResult[] | null>(null);
  const [isRunningSamples, setIsRunningSamples] = useState(false);

  // Reset state when switching between problems
  useEffect(() => {
    setIsSolved(false);
    setIsForfeited(false);
    setActiveWorkspaceTab('problem');
    setShowHints(false);
    setShowHint2(false);
    setShowForfeitModal(false);
    setTestResults(null);
    setSuiteResults(null);
    setRawOutput('');
    clearRoast();
    notifyRunStart?.();
  }, [id]);

  useEffect(() => {
    let isCancelled = false;

    async function loadPref() {
      const actualProbId = activeLang === 'python' ? `${id}-python` : id;
      const { data: { user } } = await supabase.auth.getUser();
      if (isCancelled) return;

      if (user) {
        if (user.id === 'local-guest') {
          const storedHumor = localStorage.getItem('guest_humor');
          if (storedHumor) setHumorPref(normalizeHumorPreference(storedHumor));
          const storedLang = localStorage.getItem('guest_lang');
          if (storedLang && ['python', 'javascript', 'c', 'cpp', 'java', 'sql'].includes(storedLang) && !queryLang) {
            setLearningLanguage(storedLang);
            setActiveLang(storedLang);
          }
          if (moduleId) {
            const guestTopics = localStorage.getItem(`learned_topics_${activeLang}`);
            if (guestTopics && JSON.parse(guestTopics).includes(moduleId)) {
              setIsLessonRead(true);
            }
          }
          // Check local completion / forfeit
          const localKey = activeLang === 'python' ? 'completedProblems_python' : 'completedProblems';
          const saved = localStorage.getItem(localKey);
          const completed = saved ? JSON.parse(saved) : [];
          const forfeitedRaw = localStorage.getItem('forfeitedProblems');
          const forfeited = forfeitedRaw ? JSON.parse(forfeitedRaw) : [];
          if (!isCancelled) {
            if (completed.includes(id) || completed.includes(actualProbId)) {
              setIsSolved(true);
            } else if (forfeited.includes(id) || forfeited.includes(actualProbId)) {
              setIsForfeited(true);
            }
          }
        } else {
          const { data: profile } = await supabase
            .from('profiles')
            .select('humor_preference, learning_language')
            .eq('id', user.id)
            .single();
          if (isCancelled) return;
          if (profile?.humor_preference) {
            setHumorPref(normalizeHumorPreference(profile.humor_preference));
          }
          if (profile?.learning_language && !queryLang) {
            setLearningLanguage(profile.learning_language);
            setActiveLang(profile.learning_language);
          }
          if (moduleId) {
            const { data: prog } = await supabase
              .from('library_progress')
              .select('learned')
              .eq('user_id', user.id)
              .eq('item_id', moduleId)
              .eq('learned', true)
              .maybeSingle();
            if (isCancelled) return;
            if (prog?.learned) setIsLessonRead(true);
          }

          // Check problem completion in Supabase
          try {
            const { data: comp } = await supabase
              .from('problem_completions')
              .select('problem_id, points_awarded')
              .eq('user_id', user.id)
              .in('problem_id', [id, actualProbId])
              .maybeSingle();

            if (isCancelled) return;

            if (comp) {
              if (comp.points_awarded === 0) {
                setIsForfeited(true);
              } else {
                setIsSolved(true);
              }
            } else {
              // Local fallback for offline/guest sync
              const localKey = activeLang === 'python' ? 'completedProblems_python' : 'completedProblems';
              const saved = localStorage.getItem(localKey);
              const completed = saved ? JSON.parse(saved) : [];
              const forfeitedRaw = localStorage.getItem('forfeitedProblems');
              const forfeited = forfeitedRaw ? JSON.parse(forfeitedRaw) : [];
              if (completed.includes(id) || completed.includes(actualProbId)) {
                setIsSolved(true);
              } else if (forfeited.includes(id) || forfeited.includes(actualProbId)) {
                setIsForfeited(true);
              }
            }
          } catch {
            // Non-blocking
          }
        }
      }
    }
    loadPref();

    return () => {
      isCancelled = true;
    };
  }, [supabase, activeLang, moduleId, queryLang, id]);

  // Sync state if problem loads, restoring any saved drafts from localStorage
  useEffect(() => {
    if (problem) {
      let defaultStarter = problem.starterCode;
      if (activeLang === 'python' && problem.starterCodePython) {
        defaultStarter = problem.starterCodePython;
      } else if (activeLang === 'c' && problem.starterCodeC) {
        defaultStarter = problem.starterCodeC;
      } else if (activeLang === 'cpp' && problem.starterCodeCpp) {
        defaultStarter = problem.starterCodeCpp;
      } else if (activeLang === 'java' && problem.starterCodeJava) {
        defaultStarter = problem.starterCodeJava;
      }

      if (typeof window !== 'undefined') {
        try {
          const primaryKey = `codelol:problem:${id}:${activeLang}`;
          const legacyKey = `draft_problem_${id}_${activeLang}`;
          const savedDraft = localStorage.getItem(primaryKey) || localStorage.getItem(legacyKey);
          if (savedDraft && savedDraft.trim().length > 0) {
            setCode(savedDraft);
            return;
          }
        } catch {}
      }
      setCode(defaultStarter);

      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(
            'codelol_last_visited_problem',
            JSON.stringify({
              id: problem.id,
              title: problem.title,
              language: activeLang,
              url: `/problems/${id}?lang=${activeLang}`,
            })
          );
        } catch {}
      }
    }
  }, [problem, activeLang, id]);

  const handleResetCode = () => {
    if (!problem) return;
    let defaultStarter = problem.starterCode;
    if (activeLang === 'python' && problem.starterCodePython) {
      defaultStarter = problem.starterCodePython;
    } else if (activeLang === 'c' && problem.starterCodeC) {
      defaultStarter = problem.starterCodeC;
    } else if (activeLang === 'cpp' && problem.starterCodeCpp) {
      defaultStarter = problem.starterCodeCpp;
    } else if (activeLang === 'java' && problem.starterCodeJava) {
      defaultStarter = problem.starterCodeJava;
    }

    setCode(defaultStarter);
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(`codelol:problem:${id}:${activeLang}`);
        localStorage.removeItem(`draft_problem_${id}_${activeLang}`);
      } catch {}
    }
    setTestResults(null);
    setSuiteResults(null);
    setRawOutput('');
  };

  if (!problem) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6">
        <EmptyState
          title="Problem not found"
          description="This challenge may have moved or the link is out of date. Pick another one from the arena."
          icon={<FileText size={28} strokeWidth={1.75} />}
          action={
            <button
              type="button"
              onClick={() => router.push('/problems')}
              className={buttonClasses({ variant: 'primary' })}
            >
              Back to Problems
            </button>
          }
        />
      </div>
    );
  }

  // Basic markdown parser for description
  const formatDescription = (text: string) => {
    return (
      <ReactMarkdown
        components={{
          strong: ({node, ...props}) => <strong {...props} />,
          pre: ({node, ...props}) => (
            <pre className="my-4 overflow-x-auto rounded-card border border-line bg-surface p-4 font-mono text-sm" {...props} />
          ),
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          code: ({node, className, children, ...props}: unknown & { node?: unknown, className?: string, children?: React.ReactNode }) => {
            const isBlock = /language-(\w+)/.test(className || '') || String(children).includes('\n');
            return isBlock ? (
              <code className={className} {...(props as any)}>
                {children}
              </code>
            ) : (
              <code className="rounded-control bg-surface-raised px-1 py-0.5 text-accent-strong" {...props}>
                {children}
              </code>
            );
          },
          p: ({node, ...props}) => <p className="mb-4 leading-relaxed text-foreground" {...props} />
        }}
      >
        {text}
      </ReactMarkdown>
    );
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!startTimeRef.current) {
      startTimeRef.current = Date.now();
    }
    const newCode = e.target.value;
    setCode(newCode);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(`codelol:problem:${id}:${activeLang}`, newCode);
      } catch {}
    }
  };

  const handleProblemSuccess = async (output: string) => {
    // Automatically unlock the solution
    setIsSolved(true);

    // Calculate solve time
    const solveTimeMs = startTimeRef.current ? getTimestamp() - startTimeRef.current : 0;
    
    // Check milestone before save
    const savedBefore = localStorage.getItem('completedProblems');
    const completedBefore = savedBefore ? JSON.parse(savedBefore) : [];
    const isNew = !completedBefore.includes(problem.id);
    
    // Fetch AI complexity estimation
    let timeComplexity = 'O(?)';
    let spaceComplexity = 'O(?)';
    try {
      const res = await fetch('/api/analyze-complexity', {
        method: 'POST',
        body: JSON.stringify({ code, language: activeLang })
      });
      if (res.ok) {
        const complexity = await res.json();
        timeComplexity = complexity.timeComplexity;
        spaceComplexity = complexity.spaceComplexity;
      }
    } catch (err) {
      console.error('Error fetching complexity:', err);
    }

    // Save completion via helper
    await saveProblemCompletion(problem.id, {
      solveTimeMs,
      timeComplexity,
      spaceComplexity,
      pointsAwarded: 100 // Fixed base points for now
    }, activeLang);
    
    if (isNew && (completedBefore.length + 1) % 5 === 0) {
      setMilestoneData({
        milestone: completedBefore.length + 1,
        type: 'problem'
      });
      setShowMilestone(true);
    }
    
    if (isLessonRead) {
      setSuccessMsg("Module complete! Both lesson read and challenge conquered.");
    } else if (moduleId) {
      setSuccessMsg("Accepted! Next: read the curriculum lesson to 100% finish this module.");
    } else {
      setSuccessMsg(getRandomSuccessMessage());
    }
    setNudgeMsg(getRandomNudgeMessage());
    const playedSound = playMemeSound(true, humorPref);
    
    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#22c55e', '#34d399']
    });
    
    // Trigger the happy roast (meme/joke) on success
    handleRoast(code, output, true, playedSound, humorPref, activeLang);
  };

  const handleConfirmForfeit = async () => {
    setIsForfeited(true);
    setShowForfeitModal(false);
    setActiveWorkspaceTab('solution');

    // Save completion with 0 points awarded so no XP is added
    await saveProblemCompletion(problem.id, {
      pointsAwarded: 0,
      solveTimeMs: 0,
      timeComplexity: 'N/A',
      spaceComplexity: 'N/A'
    }, activeLang);

    try {
      const forfeitedRaw = localStorage.getItem('forfeitedProblems');
      const forfeited = forfeitedRaw ? JSON.parse(forfeitedRaw) : [];
      if (!forfeited.includes(problem.id)) {
        forfeited.push(problem.id);
        localStorage.setItem('forfeitedProblems', JSON.stringify(forfeited));
      }
    } catch {}
  };

  const handleCopySolution = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(refSolution.code);
      setCopiedSolution(true);
      setTimeout(() => setCopiedSolution(false), 2000);
    }
  };

  const handleRunSampleTests = async () => {
    setMobileTab('output');
    setIsRunningSamples(true);
    setLoadingMsg(getRandomLoadingMessage());
    setTestResults(null);
    setSuiteResults(null);
    setRawOutput('');
    clearRoast();
    notifyRunStart?.();

    const stdinTests = (problem as { stdinTestCases?: TestCase[] })?.stdinTestCases;
    const expectedOutput = (problem as { expectedOutput?: string })?.expectedOutput;
    const normalizedLang = normalizeSupportedLanguage(activeLang);

    try {
      if (Array.isArray(stdinTests) && stdinTests.length > 0) {
        const sampleTests = stdinTests.filter((t) => !t.isHidden).slice(0, 3);
        const suite = await runTestSuite({
          language: normalizedLang,
          code,
          testCases: sampleTests.length > 0 ? sampleTests : stdinTests.slice(0, 2),
          failFast: false,
        });
        setSuiteResults(suite.results);
        setTestResults({
          passed: suite.passedCount,
          total: suite.totalCount,
          log: suite.results.map((r, i) =>
            r.passed
              ? `Sample ${i + 1}: PASS (${r.runtimeMs}ms)`
              : `Sample ${i + 1}: FAIL (Expected ${JSON.stringify(r.expectedOutput)}, got ${JSON.stringify(r.actualOutput)})`
          ),
        });
        return;
      }

      if (expectedOutput !== undefined && expectedOutput !== null) {
        const res = await runCode({ language: normalizedLang, code });
        if (res.exitCode !== 0 || res.timedOut) {
          setRawOutput(res.stderr || res.stdout || 'Execution failed');
          return;
        }
        const actual = normalizeOutput(res.stdout);
        const expected = normalizeOutput(String(expectedOutput));
        const passed = actual === expected;
        setSuiteResults([
          {
            index: 0,
            passed,
            input: '',
            expectedOutput: String(expectedOutput).trim(),
            actualOutput: res.stdout.trim(),
            stderr: res.stderr,
            runtimeMs: res.runtimeMs,
          },
        ]);
        setTestResults({
          passed: passed ? 1 : 0,
          total: 1,
          log: [
            passed
              ? `Sample 1: PASS (${res.runtimeMs}ms)`
              : `Sample 1: FAIL (Expected "${expected}", got "${actual}")`,
          ],
        });
        return;
      }

      // Fall back to standard submission runner for function-harness problems
      await handleSubmit();
    } catch {
      setRawOutput('Failed to run sample tests.');
    } finally {
      setIsRunningSamples(false);
    }
  };

  const handleSubmit = async () => {
    setMobileTab('output');
    setIsSubmitting(true);
    setLoadingMsg(getRandomLoadingMessage());
    setTestResults(null);
    setSuiteResults(null);
    setRawOutput('');
    clearRoast();
    notifyRunStart?.();

    const expectedOutput = (problem as any)?.expectedOutput;
    const isScriptProblem = expectedOutput !== undefined && expectedOutput !== null;

    let testSuite = '';

    if (isScriptProblem) {
      testSuite = code;
    } else {
      let functionName = 'solution';
      if (activeLang === 'python') {
         const funcNameMatch = (problem.starterCodePython || problem.starterCode).match(/def\s+([a-zA-Z0-9_]+)/);
         if (funcNameMatch) functionName = funcNameMatch[1];
      } else {
         const funcNameMatch = problem.starterCode.match(/function\s+([a-zA-Z0-9_]+)/);
         if (funcNameMatch) functionName = funcNameMatch[1];
      }

      if ((problem as any)?.testHarness) {
        testSuite = (problem as any).testHarness.replace("{{USER_CODE}}", code);
      } else if (activeLang === 'python' || activeLang === 'javascript') {
        if (activeLang === 'python') {
          testSuite = `
${code}

import json
_tc = json.loads('${JSON.stringify(problem.testCases || []).replace(/'/g, "\\'")}')
_passed = 0
_log = []

for i, tc in enumerate(_tc):
    try:
        if '${functionName}' not in globals():
            _log.append("Test " + str(i+1) + ": ERROR (Function '${functionName}' not found. Did you rename it or change its definition?)")
            continue
            
        fn = globals()['${functionName}']
        result = fn(*tc['input'])
        
        if result == tc['expected']:
            _passed += 1
            _log.append("Test " + str(i+1) + ": PASS")
        else:
            _log.append("Test " + str(i+1) + ": FAIL (Expected " + json.dumps(tc['expected']) + ", got " + json.dumps(result) + ")")
    except Exception as e:
        _log.append("Test " + str(i+1) + ": ERROR (" + str(e) + ")")

print('===TEST_RESULTS===')
print(json.dumps({'passed': _passed, 'total': len(_tc), 'log': _log}))
`;
        } else {
          testSuite = `
${code}

const _tc = ${JSON.stringify(problem.testCases || [])};
let _passed = 0;
let _log = [];

return (async () => {
  for (let i = 0; i < _tc.length; i++) {
    try {
      let fn;
      try {
        fn = eval('typeof ' + '${functionName}' + " !== 'undefined' ? " + '${functionName}' + ' : undefined');
      } catch(e) {
        fn = undefined;
      }
      if (typeof fn !== 'function') {
        _log.push('Test ' + (i+1) + ': ERROR (Function \\'${functionName}\\' not found. Did you rename it or change its definition?)');
        continue;
      }
      
      const result = await Promise.race([
        Promise.resolve(fn(..._tc[i].input)),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Test case timed out (async hang)')), 2000))
      ]);
      
      if (result === undefined) {
        _log.push('Test ' + (i+1) + ': FAIL (No return value detected. Did you forget to use \\'return\\'?)');
        continue;
      }
      
      if (JSON.stringify(result) === JSON.stringify(_tc[i].expected)) {
        _passed++;
        _log.push('Test ' + (i+1) + ': PASS');
      } else {
        _log.push('Test ' + (i+1) + ': FAIL (Expected ' + JSON.stringify(_tc[i].expected) + ', got ' + JSON.stringify(result) + ')');
      }
    } catch(e) {
      if (e instanceof ReferenceError && e.message.includes('${functionName}')) {
        _log.push('Test ' + (i+1) + ': ERROR (Function \\'${functionName}\\' not found. Ensure you did not rename the function!)');
      } else {
        _log.push('Test ' + (i+1) + ': ERROR (' + e.message + ')');
      }
    }
  }
  console.log('===TEST_RESULTS===');
  console.log(JSON.stringify({ passed: _passed, total: _tc.length, log: _log }));
})();
`;
        }
      } else if (activeLang === "c" && problem.testHarnessC) {
        testSuite = problem.testHarnessC.replace("{{USER_CODE}}", code);
      } else if (activeLang === "cpp" && problem.testHarnessCpp) {
        testSuite = problem.testHarnessCpp.replace("{{USER_CODE}}", code);
      } else if (activeLang === "java" && problem.testHarnessJava) {
        testSuite = problem.testHarnessJava.replace("{{USER_CODE}}", code.replace(/public\s+class\s+Main/g, "class UserMain").replace(/public\s+static\s+void\s+main/g, "public static void user_main"));
      } else {
        setRawOutput("Sorry, " + activeLang.toUpperCase() + " is not fully supported for this specific problem yet (missing test harness). Try JavaScript or Python!");
        setLoadingMsg("Unsupported Language");
        setIsSubmitting(false);
        return;
      }
    }

    try {
      const data = await executeCode(activeLang, testSuite);
      
      const isGenericFailure = Boolean(
        (data.error && data.error.toLowerCase().includes('code execution failed')) ||
        (data.output && data.output.toLowerCase().includes('code execution failed'))
      );

      if (isGenericFailure) {
        const friendlyError = "Check for missing quotes, missing colons (:), or indentation errors!";
        setRawOutput(friendlyError);
        const playedSound = playMemeSound(false, humorPref);
        handleRoast(code, friendlyError, false, playedSound, humorPref, activeLang);
        setIsSubmitting(false);
        return;
      }

      if (data.error) {
        setRawOutput("Execution Error:\n" + data.error);
        const playedSound = playMemeSound(false, humorPref);
        handleRoast(code, "Execution Error:\n" + data.error, false, playedSound, humorPref, activeLang);
        setIsSubmitting(false);
        return;
      }

      if (isScriptProblem) {
        const userStdout = (data.output || '').trim();
        const targetOutput = String(expectedOutput).trim();

        if (userStdout === targetOutput) {
          const parsedResults = {
            passed: 1,
            total: 1,
            log: [`Output matched expected: "${targetOutput}"`]
          };
          setTestResults(parsedResults);
          await handleProblemSuccess(data.output || targetOutput);
          setIsSubmitting(false);
          return;
        } else {
          const parsedResults = {
            passed: 0,
            total: 1,
            log: [
              `Expected output: "${targetOutput}"`,
              `Your output: "${userStdout}"`
            ]
          };
          setTestResults(parsedResults);
          const playedSound = playMemeSound(false, humorPref);
          handleRoast(code, `Expected output: "${targetOutput}", Got: "${userStdout}"`, false, playedSound, humorPref, activeLang);
          setIsSubmitting(false);
          return;
        }
      }
      
      const outputLines = data.output.split('\n');
      
      // Parse the output to find our test results
      const resultsIdx = outputLines.findIndex((l: string) => l.trim() === '===TEST_RESULTS===');
      const jsonLine = resultsIdx !== -1
        ? outputLines.slice(resultsIdx + 1).find((l: string) => l.trim().length > 0)
        : null;

      if (jsonLine) {
        try {
          const parsedResults = JSON.parse(jsonLine);
          setTestResults(parsedResults);
          
          if (parsedResults.passed === parsedResults.total) {
            await handleProblemSuccess(data.output);
          } else {
            const playedSound = playMemeSound(false, humorPref);
            // Automatically trigger the roast (meme/joke) on test failure
            handleRoast(code, data.output, false, playedSound, humorPref, activeLang);
          }
          setIsSubmitting(false);
          return;
        } catch (parseErr) {
          console.error("Failed to parse test results JSON:", parseErr);
        }
      }
      
      if (activeLang !== 'javascript' && activeLang !== 'python') {
        // Fallback for execution without ===TEST_RESULTS===
        setRawOutput(data.output || "Code ran successfully with no output.");
        setSuccessMsg("Executed Successfully!");
        setTestResults({ passed: 1, total: 1, log: ["Execution Output:", ...(data.output || "No output").split('\n')] });
        
        // Wait for roast and GIF to fully load
        const playedSound = playMemeSound(true, humorPref);
        handleRoast(code, data.output || "Code ran successfully with no output.", true, playedSound, humorPref, activeLang);
        
        setIsSubmitting(false);
        return;
      }
      setRawOutput(data.output || "Execution completed with no test results.");

    } catch (err) {
      setRawOutput("Network Error. Please try again.");
      const playedSound = playMemeSound(false, humorPref);
      handleRoast(code, "Network Error. Please try again.", false, playedSound, humorPref, activeLang);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!startTimeRef.current) {
      // eslint-disable-next-line react-hooks/purity
      startTimeRef.current = Date.now();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!isSubmitting && !isRoasting) {
        handleSubmit();
      }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.target as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const newValue = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newValue);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
  };

  let badgeColor = "border-success/30 bg-success/10 text-success";
  if (problem.difficulty === "Intermediate") badgeColor = "border-warning/30 bg-warning/10 text-warning";
  if (problem.difficulty === "Expert") badgeColor = "border-danger/40 bg-danger/10 text-danger";

  return (
    <PageShell variant="wide" fill fixed bleed>
    <>
    {/* Mobile Workspace Tabs (< lg) */}
    <div className="sticky top-16 z-30 flex gap-1 border-b border-line bg-surface p-1.5 lg:hidden">
      <button
        type="button"
        onClick={() => setMobileTab('desc')}
        aria-pressed={mobileTab === 'desc'}
        className={`focus-ring flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-control py-2 text-small font-medium transition-colors ${
          mobileTab === 'desc'
            ? 'bg-accent-soft text-accent-strong'
            : 'text-muted hover:text-foreground'
        }`}
        aria-label="View Problem Description"
      >
        <FileText size={14} aria-hidden="true" />
        <span>Problem</span>
      </button>
      <button
        type="button"
        onClick={() => setMobileTab('editor')}
        aria-pressed={mobileTab === 'editor'}
        className={`focus-ring flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-control py-2 text-small font-medium transition-colors ${
          mobileTab === 'editor'
            ? 'bg-accent-soft text-accent-strong'
            : 'text-muted hover:text-foreground'
        }`}
        aria-label="View Code Editor"
      >
        <Code2 size={14} aria-hidden="true" />
        <span>Code</span>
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
        aria-label="View Output and Roast"
      >
        <Terminal size={14} aria-hidden="true" />
        <span>Output</span>
        {(testResults || rawOutput || roastData || isRoasting) && (
          <span className="h-2 w-2 rounded-full bg-warning" aria-hidden="true" />
        )}
      </button>
    </div>

    <div className="flex flex-1 flex-col bg-background font-sans text-foreground lg:min-h-0 lg:flex-row">
      {/* Left Panel: Problem Description + Test Cases & Roast */}
      <div className={`h-auto w-full flex-col border-line lg:w-1/2 lg:border-r ${mobileTab === 'editor' ? 'hidden lg:flex' : 'flex'}`}>
        
        {/* Problem Description Area (Scrollable) */}
        <div className={`flex-1 p-6 md:p-8 overflow-y-auto ${mobileTab === 'desc' ? 'block' : 'hidden lg:block'}`}>
          <div className="mb-6 border-b border-line pb-6">
            <div className="flex items-center justify-between mb-4">
              <Link
                href={`/practice?lang=${activeLang}`}
                className="focus-ring inline-flex items-center gap-1 rounded-control text-small font-medium text-muted transition-colors hover:text-foreground"
              >
                <ChevronLeft size={15} aria-hidden="true" />
                Back to Practice ({LANGUAGES[normalizeSupportedLanguage(activeLang)]?.label || activeLang})
              </Link>
              {moduleId && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-label font-medium text-muted">
                    Module {moduleId}
                  </span>
                  <Link
                    href={`/learn?lang=${activeLang}&topic=${moduleId}`}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-control text-label font-medium text-muted transition-colors hover:text-accent-strong"
                  >
                    {isLessonRead ? (
                      <CheckCircle2 size={14} className="text-success" aria-hidden="true" />
                    ) : (
                      <FileText size={14} aria-hidden="true" />
                    )}
                    <span>Curriculum lesson</span>
                    <span className="sr-only">{isLessonRead ? '(read)' : '(not read)'}</span>
                  </Link>
                </div>
              )}
            </div>
            
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h1 className="font-display text-title font-bold text-foreground">{problem.title}</h1>
              <select 
                value={activeLang}
                onChange={async (e) => {
                  const newLang = e.target.value;
                  // Set new starter code based on selection if available
                  if (newLang === 'python' && problem.starterCodePython) {
                    setCode(problem.starterCodePython);
                  } else if (newLang === 'javascript') {
                    setCode(problem.starterCode);
                  } else if (newLang === 'c' && problem.starterCodeC) {
                    setCode(problem.starterCodeC);
                  } else if (newLang === 'cpp' && problem.starterCodeCpp) {
                    setCode(problem.starterCodeCpp);
                  } else if (newLang === 'java' && problem.starterCodeJava) {
                    setCode(problem.starterCodeJava);
                  } else {
                    // Fallback
                    const starters: Record<string, string> = {
                      c: '#include <stdio.h>\n\nint main() {\n    // Write your code here\n    return 0;\n}',
                      cpp: '#include <iostream>\n\nint main() {\n    // Write your code here\n    return 0;\n}',
                      java: 'public class Main {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}',
                      sql: "-- Write your SQLite query here\nSELECT 'Hello SQL!' AS result;"
                    };
                    setCode(starters[newLang] || '');
                  }
                  setActiveLang(newLang);
                  
                  // Sync globally so if they click Learn or Lessons, it loads the correct language!
                  const { data: { user } } = await supabase.auth.getUser();
                  if (user && user.id !== 'local-guest') {
                    await supabase.from('profiles').update({ learning_language: newLang }).eq('id', user.id);
                  } else {
                    localStorage.setItem('guest_lang', newLang);
                  }
                  router.refresh();
                }}
                aria-label="Problem language"
                className="focus-ring ml-auto cursor-pointer rounded-control border border-line bg-surface-raised px-2.5 py-2 text-small text-foreground"
              >
                {activeLang === 'sql' ? (
                  <option value="sql">SQL (SQLite)</option>
                ) : (
                  DSA_LANGUAGE_LIST.map((lang) => (
                    <option key={lang.id} value={lang.id}>
                      {lang.label}
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* Left Panel Tabs: Description vs Solution */}
            <div className="mt-4 flex items-center gap-2 border-b border-line">
              <button
                type="button"
                aria-pressed={activeWorkspaceTab === 'problem'}
                onClick={() => setActiveWorkspaceTab('problem')}
                className={`focus-ring -mb-px flex min-h-11 items-center gap-2 border-b-2 px-2 pb-2 text-small font-medium transition-colors ${
                  activeWorkspaceTab === 'problem'
                    ? 'border-accent-strong text-accent-strong'
                    : 'border-transparent text-muted hover:text-foreground'
                }`}
              >
                <FileText size={15} aria-hidden="true" />
                <span>Problem description</span>
              </button>
              <button
                type="button"
                aria-pressed={activeWorkspaceTab === 'solution'}
                onClick={() => setActiveWorkspaceTab('solution')}
                className={`focus-ring -mb-px flex min-h-11 items-center gap-2 border-b-2 px-2 pb-2 text-small font-medium transition-colors ${
                  activeWorkspaceTab === 'solution'
                    ? 'border-success text-success'
                    : 'border-transparent text-muted hover:text-foreground'
                }`}
              >
                {isSolved ? (
                  <Unlock size={15} aria-hidden="true" />
                ) : isForfeited ? (
                  <Flag size={15} aria-hidden="true" />
                ) : (
                  <Lock size={15} aria-hidden="true" />
                )}
                <span>{isSolved ? 'Solution & breakdown' : isForfeited ? 'Solution (forfeited)' : 'Official solution'}</span>
                {isSolved && (
                  <span className="rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-label font-medium text-success">
                    Passed
                  </span>
                )}
                {isForfeited && !isSolved && (
                  <span className="rounded-full border border-warning/30 bg-warning/10 px-2 py-0.5 text-label font-medium text-warning">
                    0 XP
                  </span>
                )}
              </button>
            </div>

          </div>

          {activeWorkspaceTab === 'problem' ? (
            <>
              <div className="prose prose-invert max-w-none">
                {formatDescription(problem.description)}
              </div>

              {/* Progressive Hints Section */}
              <div className="mt-6 rounded-card border border-line bg-surface p-4">
                <button
                  onClick={() => setShowHints(!showHints)}
                  type="button"
                  aria-expanded={showHints}
                  className="focus-ring flex min-h-11 w-full items-center justify-between rounded-control text-left text-small font-semibold text-foreground sm:min-h-9"
                >
                  <span className="flex items-center gap-2">
                    <Lightbulb size={16} className="text-warning" aria-hidden="true" />
                    <span>Progressive hints</span>
                  </span>
                  <span className="text-label font-medium text-muted">{showHints ? 'Hide hints' : 'Reveal hints'}</span>
                </button>
                {showHints && (
                  <div className="mt-4 space-y-4 text-small text-foreground">
                    <div className="rounded-control border border-line bg-background/70 p-3">
                      <p className="mb-1 flex items-center gap-1.5 font-semibold text-warning">
                        <span>Hint 1: Gentle Nudge (Logic Concept)</span>
                      </p>
                      <p className="leading-relaxed text-foreground">{hints?.english || "Break the task down into sequential steps."}</p>
                    </div>

                    {/* Hint 2: Syntax Clue */}
                    <div className="rounded-control border border-line bg-background/70 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="flex items-center gap-1.5 font-semibold text-accent-strong">
                          <span>Hint 2: Syntax Clue ({LANGUAGES[normalizeSupportedLanguage(activeLang)]?.label || activeLang})</span>
                        </p>
                        {!showHint2 && (
                          <button
                            type="button"
                            onClick={() => setShowHint2(true)}
                            className="focus-ring min-h-11 rounded-control px-1 text-small font-medium text-accent-strong underline underline-offset-2 hover:text-foreground sm:min-h-0"
                          >
                            Reveal Syntax Clue
                          </button>
                        )}
                      </div>
                      {showHint2 ? (
                        <p className="mt-2 rounded-control border border-line bg-surface p-2 font-mono text-small text-foreground">
                          {refSolution.syntaxClue}
                        </p>
                      ) : (
                        <p className="mt-1 text-small italic text-muted">Use the button above if you need the exact function or operator syntax.</p>
                      )}
                    </div>

                    {hints?.tamilRoast && (
                      <div className="rounded-control border border-accent-strong/30 bg-accent-soft p-3 font-medium text-foreground">
                        <p className="mb-1 font-semibold text-accent-strong">Bugsy&apos;s Tamil Roast:</p>
                        <p>{hints.tamilRoast}</p>
                      </div>
                    )}

                    {!isSolved && !isForfeited && (
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/80 pt-2">
                        <span className="text-label text-muted">Still stuck after hints?</span>
                        <button
                          type="button"
                          onClick={() => setShowForfeitModal(true)}
                          className="focus-ring min-h-11 rounded-control px-1 text-small font-medium text-danger transition-colors hover:text-foreground sm:min-h-0"
                        >
                          Give up &amp; reveal solution (0 XP)
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Solution Status Bar (Only shown after solve or forfeit) */}
              {(isSolved || isForfeited) && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-surface p-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                        isSolved
                          ? 'border-success/30 bg-success/10 text-success'
                          : 'border-warning/30 bg-warning/10 text-warning'
                      }`}
                    >
                      {isSolved ? (
                        <Unlock size={18} aria-hidden="true" />
                      ) : (
                        <Flag size={18} aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <p className="text-small font-semibold text-foreground">
                        {isSolved ? 'Official solution unlocked!' : 'Solution revealed (forfeited)'}
                      </p>
                      <p className="text-label text-muted">
                        {isSolved ? 'Compare your algorithm with the reference solution.' : 'Reviewed with 0 XP awarded.'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveWorkspaceTab('solution')}
                    className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                  >
                    View solution
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              )}

              {problem.miniQuizQuestion && (
                <div className="mb-4 mt-10 rounded-card border border-line bg-surface p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-display text-section font-semibold text-foreground">
                    Quick Brain Check
                  </h3>
                  <p className="mb-6 text-body text-foreground">{problem.miniQuizQuestion.question}</p>
                  <div className="flex flex-col gap-3">
                    {problem.miniQuizQuestion.options.map((opt: string, idx: number) => {
                      const isCorrect = idx === problem.miniQuizQuestion!.correctAnswerIndex;
                      const isSelected = quizAnswered === idx;
                      
                      let btnClass = "border-line bg-surface-raised text-foreground hover:bg-surface";
                      if (quizAnswered !== null) {
                        if (isCorrect) btnClass = "border-success/50 bg-success/10 text-success";
                        else if (isSelected && !isCorrect) btnClass = "border-danger/50 bg-danger/10 text-danger";
                        else btnClass = "border-line bg-background text-faint opacity-50";
                      }

                      return (
                        <motion.button
                          key={idx}
                          disabled={quizAnswered !== null}
                          onClick={() => setQuizAnswered(idx)}
                          animate={
                            quizAnswered !== null
                              ? isSelected
                                ? isCorrect
                                  ? { scale: [1, 1.1, 1], transition: { duration: 0.3 } }
                                  : { x: [-10, 10, -10, 10, 0], transition: { duration: 0.4 } }
                                : {}
                              : {}
                          }
                          className={`focus-ring inline-flex items-center justify-between gap-2 rounded-control border px-5 py-3 text-left font-medium transition-colors ${btnClass}`}
                        >
                          <span>{opt}</span>
                          {quizAnswered !== null && isCorrect && (
                            <CheckCircle2 size={16} className="shrink-0 text-success" aria-hidden="true" />
                          )}
                          {quizAnswered !== null && isSelected && !isCorrect && (
                            <XCircle size={16} className="shrink-0 text-danger" aria-hidden="true" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                  
                  {quizAnswered !== null && (
                    <div className="mt-6 text-center animate-in fade-in slide-in-from-bottom-2 duration-300 flex flex-col items-center gap-4">
                      <p className={`text-section font-semibold ${quizAnswered === problem.miniQuizQuestion.correctAnswerIndex ? 'text-success' : 'text-danger'}`}>
                        {quizAnswered === problem.miniQuizQuestion.correctAnswerIndex
                          ? 'Big brain energy! Now go run that code.'
                          : 'Not quite! Check the hint and try again.'}
                      </p>
                      
                      {quizAnswered === problem.miniQuizQuestion.correctAnswerIndex && (
                        <ReactionMedia
                          src={getResultGif(true, humorPref)}
                          alt="Success Meme"
                          className="w-64 rounded-card border border-success/30"
                        />
                      )}

                      {quizAnswered !== problem.miniQuizQuestion.correctAnswerIndex && (
                        <ReactionMedia
                          src={getResultGif(false, humorPref)}
                          alt="Fail Meme"
                          className="w-64 rounded-card border border-danger/40"
                        />
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            /* Solution Workspace View */
            <div className="py-2 space-y-6">
              {!isSolved && !isForfeited ? (
                /* Locked Solution Card */
                <div className="my-4 flex flex-col items-center rounded-card border border-line bg-surface p-6 text-center sm:p-8">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface-raised text-muted">
                    <Lock size={24} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-section font-semibold text-foreground">Solution locked</h3>
                  <p className="mt-2 max-w-md text-small text-muted">
                    Pass all test cases to unlock the official solution and breakdown.
                  </p>

                    <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                      <button
                        type="button"
                        onClick={() => setActiveWorkspaceTab('problem')}
                        className={buttonClasses({ variant: 'primary' })}
                      >
                        <ChevronLeft size={15} aria-hidden="true" />
                        Back to Challenge
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForfeitModal(true)}
                        className={buttonClasses({ variant: 'danger' })}
                      >
                        <Flag size={15} aria-hidden="true" />
                        I give up (reveal solution)
                      </button>
                    </div>
                    <p className="mt-3 text-label text-muted">
                      Giving up reveals the code immediately, but awards 0 XP for this challenge.
                    </p>
                </div>
              ) : (
                /* Unlocked Solution Display */
                <div className="space-y-6 animate-in fade-in duration-300">
                  {isSolved ? (
                    <div className="flex items-start gap-3 rounded-card border border-success/30 bg-success/10 p-4 text-small text-success">
                      <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-foreground">Challenge passed! Compare your approach with the reference solution.</p>
                        <p className="mt-0.5 text-label text-muted">Full XP awarded. Study the breakdown below to optimize your solution.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3 rounded-card border border-warning/30 bg-warning/10 p-4 text-small text-warning">
                      <Flag size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-foreground">Challenge Forfeited (0 XP Awarded).</p>
                        <p className="mt-0.5 text-label text-muted">Study the official solution and breakdown, then try solving similar problems without peeking!</p>
                      </div>
                    </div>
                  )}

                  {/* Reference Code Box */}
                  <div className="overflow-hidden rounded-card border border-line bg-surface">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-background/80 px-4 py-3 sm:px-5">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden="true" />
                        <span className="font-mono text-label font-medium text-foreground">
                          Official Reference Solution ({LANGUAGES[normalizeSupportedLanguage(activeLang)]?.label || activeLang})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopySolution}
                        className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                      >
                        {copiedSolution ? (
                          <Check size={14} aria-hidden="true" />
                        ) : (
                          <Copy size={14} aria-hidden="true" />
                        )}
                        <span>{copiedSolution ? 'Copied' : 'Copy code'}</span>
                      </button>
                    </div>

                    <pre className="overflow-x-auto bg-background p-4 font-mono text-small leading-relaxed text-foreground sm:p-5">
                      <code>{refSolution.code}</code>
                    </pre>
                  </div>

                  {/* Breakdown Explanation */}
                  <div className="rounded-card border border-line bg-surface p-5 sm:p-6">
                    <h4 className="mb-3 flex items-center gap-2 font-display text-base font-semibold text-foreground">
                      <Lightbulb size={16} className="text-warning" aria-hidden="true" />
                      Logic Breakdown &amp; Approach
                    </h4>
                    <p className="text-small leading-relaxed text-foreground">
                      {refSolution.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Left Bottom: Execution Output, Test Cases & Roast */}
        <div 
          data-testid="terminal-wrapper"
          role="region"
          aria-live="polite"
          aria-label="Execution output and test results"
          className={`overflow-y-auto border-t border-line bg-background p-4 transition-colors sm:p-5 md:p-6 ${
            mobileTab === 'output' ? 'block flex-1' : 'hidden lg:block lg:h-[46%] shrink-0'
          } ${
            testResults && testResults.passed === testResults.total
              ? 'border border-success/30'
              : ''
          }`}
        >
          <h3 className="mb-4 border-b border-line pb-2 font-display text-section font-semibold text-foreground">Test cases, output &amp; roast</h3>
          
          <div className="mb-4">
            <AiRoastControls
              humorPref={humorPref}
              onHumorPrefChange={async (val) => {
                setHumorPref(val);
                try { localStorage.setItem('guest_humor', val); } catch {}
                const supabaseClient = createClient();
                const { data: { user } } = await supabaseClient.auth.getUser();
                if (user) {
                  await supabaseClient.from('profiles').update({ humor_preference: val }).eq('id', user.id);
                }
              }}
              language={activeLang}
              showAiMode={false}
            />
          </div>

          {/* Beginner Friendly Guidance Tip */}
          {beginnerTip && (
            <div className="mb-6 flex items-start gap-2.5 rounded-card border border-warning/30 bg-warning/10 p-4 text-small text-foreground">
              <Lightbulb size={16} className="mt-0.5 shrink-0 text-warning" aria-hidden="true" />
              <div>
                <p className="font-semibold text-warning">{beginnerTip.title}</p>
                <p className="mt-1 leading-relaxed text-foreground">{beginnerTip.hint}</p>
              </div>
            </div>
          )}

          {testResults ? (
            <div className="space-y-4">
              <div
                role="status"
                aria-live="polite"
                className={`flex flex-col justify-between gap-4 rounded-card border p-4 md:flex-row md:items-center ${
                  testResults.passed === testResults.total
                    ? 'border-success/30 bg-success/10 text-success'
                    : 'border-danger/40 bg-danger/10 text-danger'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {testResults.passed === testResults.total ? (
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-body font-semibold">
                    {testResults.passed === testResults.total
                      ? successMsg
                      : `Failed: ${testResults.passed} / ${testResults.total} tests passed.`}
                  </span>
                </div>
                {testResults.passed === testResults.total && nextProblem && (
                  <div className="flex flex-col items-start gap-2 md:items-end">
                    <span className="text-label font-medium text-muted">{nudgeMsg}</span>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Link
                        href={`/problems/${nextProblem.id}`}
                        className={buttonClasses({ variant: 'primary', size: 'sm' })}
                      >
                        Next Level
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </motion.div>
                  </div>
                )}
              </div>
              <ul className="custom-scrollbar mt-4 max-h-40 space-y-2 overflow-y-auto pr-1">
                {testResults.log.map((l, i) => (
                  <li key={i} className={`rounded-control border p-3 font-mono text-small ${l.includes('PASS') ? 'border-success/30 bg-success/5 text-foreground' : 'border-danger/40 bg-danger/5 text-foreground'}`}>
                    {l}
                  </li>
                ))}
              </ul>
              {suiteResults && suiteResults.length > 0 && (
                <div className="space-y-2 pt-2">
                  {suiteResults.map((res, idx) => (
                    <div
                      key={res.index ?? idx}
                      className={`rounded-control border p-3 font-mono text-small ${
                        res.passed
                          ? 'border-success/30 bg-success/10 text-foreground'
                          : 'border-danger/40 bg-danger/10 text-foreground'
                      }`}
                    >
                      <div className="mb-1 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          {res.passed ? (
                            <CheckCircle2 size={14} className="text-success" aria-hidden="true" />
                          ) : (
                            <XCircle size={14} className="text-danger" aria-hidden="true" />
                          )}
                          Case {idx + 1}: {res.passed ? 'PASS' : 'FAIL'}
                        </span>
                        <span className="text-muted">{res.runtimeMs}ms</span>
                      </div>
                      {!res.passed && (
                        <div className="space-y-0.5 text-muted">
                          <div>Expected: {res.expectedOutput}</div>
                          <div>Got: {res.actualOutput || res.stderr || '(empty)'}</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : rawOutput ? (
            <div className="custom-scrollbar max-h-40 overflow-y-auto whitespace-pre-wrap break-words rounded-card border border-danger/40 bg-danger/10 p-4 font-mono text-small text-danger">
              {rawOutput}
            </div>
          ) : (
            <div className="rounded-card border border-dashed border-line bg-surface/60 p-6 text-center text-small italic text-muted">
              Run your code to see the test results and roast here!
            </div>
          )}
          
          {(isRoasting || roastError || roastData) && (
            <div className="mt-6 border-t border-line pt-6">
              {isRoasting && (
                <div className="flex items-center justify-center py-4 text-accent-strong">
                  <Spinner label={roastStatus === 'Roasting...' ? loadingMsg : roastStatus} />
                </div>
              )}
              {roastError && (
                <div role="alert" className="rounded-control border border-danger/40 bg-danger/10 p-4 text-small text-danger">
                  {roastError}
                </div>
              )}
              {roastData && !isRoasting && (
                 <RoastCard 
                   roast={roastData.roast}
                   fix={roastData.fix}
                   hint={roastData.hint}
                   mood={roastData.mood}
                   gifUrl={roastData.gifUrl}
                   output={rawOutput || undefined}
                   language={activeLang}
                   source={roastData.source}
                   hideMedia
                   onDismiss={() => clearRoast()}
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
          />
        </div>
      </div>

      {/* Right Panel: Write Program (Code Editor) */}
      <div className={`h-auto w-full flex-col lg:w-1/2 ${mobileTab === 'editor' ? 'flex' : 'hidden lg:flex'}`}>
        <motion.div 
          data-testid="editor-wrapper"
          animate={
            testResults && testResults.passed !== testResults.total 
              ? { x: [-8, 8, -6, 6, -3, 3, 0] } 
              : { x: 0 }
          }
          transition={{ duration: 0.35 }}
          className={`flex flex-1 flex-col bg-surface p-4 transition-colors duration-300 sm:p-6 ${
            mobileTab === 'editor' ? 'min-h-[60dvh] lg:min-h-0' : 'h-full'
          } ${
            testResults && testResults.passed !== testResults.total
              ? 'border-l border-danger/50'
              : 'border-l border-line'
          }`}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
              <h3 className="flex items-center gap-1.5 font-mono text-label font-medium text-muted">
                <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
                {activeLang === 'javascript' ? 'index.js' : LANGUAGES[normalizeSupportedLanguage(activeLang)].fileName}
              </h3>
              <span className="hidden items-center gap-1 whitespace-nowrap rounded-control border border-line bg-background px-2 py-0.5 font-mono text-label text-muted lg:inline-flex">
                <kbd>Ctrl/Cmd</kbd>+<kbd>Enter</kbd>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetCode}
                className={buttonClasses({ variant: 'ghost', size: 'sm' })}
                title="Reset code back to original starter template"
                aria-label="Reset code to default"
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleRunSampleTests}
                disabled={isSubmitting || isRunningSamples || isRoasting}
                className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                aria-label="Run sample tests"
              >
                {isRunningSamples ? 'Running…' : 'Run Sample'}
              </button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                onClick={handleSubmit}
                disabled={isSubmitting || isRunningSamples || isRoasting}
                className={buttonClasses({ variant: 'primary', size: 'sm' })}
                aria-label="Run automated test cases and roast"
              >
                {isSubmitting || isRoasting ? 'Compiling…' : 'Submit & roast'}
              </motion.button>
            </div>
          </div>

          <MobileSymbolBar
            onInsert={(sym) => {
              const el = textareaRef.current;
              if (!el) {
                setCode((prev: string) => prev + sym);
                return;
              }
              const start = el.selectionStart ?? code.length;
              const end = el.selectionEnd ?? code.length;
              const next = code.slice(0, start) + sym + code.slice(end);
              setCode(next);
              requestAnimationFrame(() => {
                el.focus();
                el.setSelectionRange(start + sym.length, start + sym.length);
              });
            }}
          />
          
          <textarea
            ref={textareaRef}
            value={code}
            onChange={handleCodeChange}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            aria-label="Code editor"
            className="focus-ring min-h-[320px] w-full flex-1 resize-none rounded-card border border-line bg-background p-4 font-mono text-small text-foreground"
          />
        </motion.div>
      </div>
    </div>
    
    {/* Forfeit Confirmation Modal */}
    <AnimatePresence>
      {showForfeitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forfeit-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="relative flex w-full max-w-lg flex-col items-center rounded-panel border border-line bg-surface p-6 text-center shadow-pop md:p-8"
          >
            <div className="mb-4">
              <Bugsy mood="dizzy" size={64} />
            </div>

            <h3 id="forfeit-dialog-title" className="font-display text-section font-semibold text-foreground">Wait! Give Up Already?</h3>

            {/* Humor Quote */}
            <div className="my-5 w-full rounded-card border border-line bg-background p-4 text-small leading-relaxed">
              {humorPref === 'tamil' ? (
                <p className="font-medium italic text-accent-strong">
                  &ldquo;Enna thala, 2 nimishathula surrender aayitiya? Exam hall-la bit adikkura maari solution-ah paaka poriya? Appa kattina fees-ku konjam kooda yosikka maatiya da?!&rdquo;
                </p>
              ) : (
                <p className="font-medium italic text-warning">
                  &ldquo;Giving up already? StackOverflow is weeping. Revealing the solution will forfeit XP for this challenge.&rdquo;
                </p>
              )}
            </div>

            <p className="mb-6 text-small text-muted">
              Revealing the solution will mark this challenge as completed, but with <strong className="text-danger">0 XP</strong> added to your profile and leaderboard ranking.
            </p>

            <div className="flex w-full flex-col items-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setShowForfeitModal(false)}
                className={buttonClasses({ variant: 'secondary', className: 'w-full sm:flex-1' })}
              >
                Never Mind, I&apos;ll Keep Trying!
              </button>
              <button
                type="button"
                onClick={handleConfirmForfeit}
                className={buttonClasses({ variant: 'danger', className: 'w-full sm:flex-1' })}
              >
                Yes, Show Solution (0 XP)
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

    {showMilestone && milestoneData && (
      <MilestoneCelebration
        milestone={milestoneData.milestone}
        type={milestoneData.type}
        onDismiss={() => setShowMilestone(false)}
      />
    )}
    </>
    </PageShell>
  );
}
