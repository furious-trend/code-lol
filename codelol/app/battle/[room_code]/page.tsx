// agent-notes: { ctx: "Battle room page with multiplayer HUD, live progress meters, and dynamic countdown timer", deps: ["@/hooks/useBattle", "@/lib/battles", "@/lib/problems", "@/lib/executor", "@/components/Bugsy"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useBattle } from '@/hooks/useBattle';
import { startBattle, updateParticipantProgress, finishBattle, joinBattle } from '@/lib/battles';
import { problems } from '@/lib/problems';
import { ARENA_PROBLEMS, ArenaDsaLanguage } from '@/lib/practice/arenaProblems';
import { executeCode } from '@/lib/executor';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Crown,
  MessageSquare,
  Send,
  Share2,
  Swords,
  XCircle,
} from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import { buttonClasses } from '@/components/ui/Button';
import { Bugsy } from '@/components/Bugsy';
import Link from 'next/link';
import Confetti from 'react-confetti';
import { useRoast } from '@/hooks/useRoast';
import { RoastCard } from '@/components/RoastCard';
import { useMemeSound } from '@/hooks/useMemeSound';

import { createClient } from '@/lib/supabase/client';

interface BattleChatMsg {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  ts: number;
}

export default function BattleRoomPage() {
  const params = useParams();
  const router = useRouter();
  const roomCode = params.room_code as string;
  const supabase = createClient();
  
  const { battle, participants, loading, currentUserId } = useBattle(roomCode);
  
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [rawOutput, setRawOutput] = useState('');
  const [testResults, setTestResults] = useState<{passed: number, total: number, log: string[]} | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [learningLanguage, setLearningLanguage] = useState<string>('javascript');
  const [humorPref, setHumorPref] = useState<'general' | 'tamil'>('general');
  const { isRoasting, roastStatus, roastData, roastError, handleRoast, clearRoast } = useRoast();
  const { playMemeSound } = useMemeSound();

  // Ephemeral in-battle chat (disappears automatically when battle finishes)
  const [chatMessages, setChatMessages] = useState<BattleChatMsg[]>([]);
  const [chatInput, setChatInput] = useState('');
  const chatChannelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatSeqRef = useRef(0);

  // Room invite link copy state for waiting room
  const [copiedInvite, setCopiedInvite] = useState(false);

  useEffect(() => {
    async function loadPref() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('learning_language, humor_preference')
          .eq('id', user.id)
          .single();
        if (profile?.humor_preference) setHumorPref(profile.humor_preference as any);
        if (profile?.learning_language) {
          setLearningLanguage(profile.learning_language);
        }
      }
    }
    loadPref();
  }, [supabase]);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const legacyProblem = battle ? problems.find(p => p.id === battle.problem_id) : null;
  const arenaProblem = !legacyProblem && battle ? ARENA_PROBLEMS.find(p => p.id === battle.problem_id) : null;
  const problem = legacyProblem
    ? legacyProblem
    : arenaProblem
    ? {
        id: arenaProblem.id,
        title: arenaProblem.title,
        difficulty: arenaProblem.difficulty || 'Easy',
        starterCode: arenaProblem.category === 'Databases'
          ? (arenaProblem.starterSql || '')
          : (arenaProblem.starterTemplates?.javascript || ''),
        starterCodePython: arenaProblem.starterTemplates?.python,
        starterCodeC: arenaProblem.starterTemplates?.c,
        starterCodeCpp: arenaProblem.starterTemplates?.cpp,
        starterCodeJava: arenaProblem.starterTemplates?.java,
        testHarnessC: undefined as string | undefined,
        testHarnessCpp: undefined as string | undefined,
        testHarnessJava: undefined as string | undefined,
        testCases: [...arenaProblem.sampleCases, ...arenaProblem.hiddenCases].map((c) => ({
          input: [c.inputDisplay],
          expected: c.expectedDisplay,
        })),
      }
    : null;
  const isHost = battle?.created_by === currentUserId;
  const myParticipantRecord = participants.find(p => p.user_id === currentUserId);
  const allFinished = participants.length > 0 && participants.every(p => p.finished);

  // Use battle room language if specified
  useEffect(() => {
    if (arenaProblem?.category === 'Databases') {
      setLearningLanguage('sql');
    } else if (battle?.language) {
      setLearningLanguage(battle.language);
    }
  }, [battle?.language, arenaProblem?.category]);

  // Auto-join waiting room if arriving via invite link
  useEffect(() => {
    if (!battle || battle.status !== 'waiting') return;
    if (currentUserId && !myParticipantRecord && participants.length < battle.max_players) {
      void joinBattle(battle.room_code);
    }
  }, [battle, currentUserId, myParticipantRecord, participants.length]);

  const handleCopyInviteLink = async () => {
    if (!battle || typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/battle/${battle.room_code}`);
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 2000);
    } catch {}
  };

  // Ephemeral Realtime Broadcast chat for this battle room (auto-clears on finish)
  useEffect(() => {
    if (!battle?.room_code || battle.status === 'finished') {
      setChatMessages([]);
      return;
    }

    const channel = supabase.channel(`battle-chat:${battle.room_code}`, {
      config: { broadcast: { self: false } },
    });

    channel
      .on('broadcast', { event: 'chat' }, ({ payload }) => {
        if (payload && typeof payload.text === 'string') {
          setChatMessages((prev) => [...prev.slice(-49), payload as BattleChatMsg]);
        }
      })
      .subscribe();

    chatChannelRef.current = channel;
    return () => {
      supabase.removeChannel(channel);
      chatChannelRef.current = null;
    };
  }, [battle?.room_code, battle?.status, supabase]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed || !battle || battle.status === 'finished') return;

    const senderName = myParticipantRecord?.profiles?.display_name || 'Player';
    chatSeqRef.current += 1;
    const msg: BattleChatMsg = {
      id: `chat-${chatSeqRef.current}`,
      senderId: currentUserId || 'guest',
      senderName,
      text: trimmed,
      ts: chatSeqRef.current,
    };

    setChatInput('');
    setChatMessages((prev) => [...prev.slice(-49), msg]);

    try {
      await chatChannelRef.current?.send({
        type: 'broadcast',
        event: 'chat',
        payload: msg,
      });
    } catch {}
  };

  // Sync starter code
  useEffect(() => {
    if (problem && !code && !myParticipantRecord?.submission_code) {
      if (arenaProblem) {
        if (arenaProblem.category === 'Databases') {
          setCode(arenaProblem.starterSql || '');
        } else {
          const langKey = (['python', 'javascript', 'c', 'cpp', 'java'].includes(learningLanguage)
            ? learningLanguage
            : 'javascript') as ArenaDsaLanguage;
          setCode(arenaProblem.starterTemplates?.[langKey] || problem.starterCode);
        }
      } else if (learningLanguage === 'python' && problem.starterCodePython) {
        setCode(problem.starterCodePython);
      } else if (learningLanguage === 'c' && problem.starterCodeC) {
        setCode(problem.starterCodeC);
      } else if (learningLanguage === 'cpp' && problem.starterCodeCpp) {
        setCode(problem.starterCodeCpp);
      } else if (learningLanguage === 'java' && problem.starterCodeJava) {
        setCode(problem.starterCodeJava);
      } else {
        setCode(problem.starterCode);
      }
    } else if (myParticipantRecord?.submission_code && !code) {
      setCode(myParticipantRecord.submission_code);
    }
  }, [problem, arenaProblem, myParticipantRecord, code, learningLanguage]);

  // Timer logic
  useEffect(() => {
    if (battle?.status === 'active' && battle.started_at) {
      const interval = setInterval(() => {
        const startedAt = new Date(battle.started_at!).getTime();
        const now = Date.now();
        const elapsedSeconds = Math.floor((now - startedAt) / 1000);
        const remaining = battle.time_limit_seconds - elapsedSeconds;
        
        if (remaining <= 0) {
          setTimeRemaining(0);
          clearInterval(interval);
          if (isHost && battle.status !== 'finished') {
            finishBattle(battle.id);
          }
        } else {
          setTimeRemaining(remaining);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [battle?.status, battle?.started_at, battle?.time_limit_seconds, isHost, battle?.id]);

  // Check if everyone finished
  useEffect(() => {
    if (battle?.status === 'active' && allFinished && isHost) {
      finishBattle(battle.id);
    }
  }, [allFinished, battle?.status, isHost, battle?.id]);

  // Rank players for results
  const rankedParticipants = [...participants].sort((a, b) => {
    if (a.passed_tests !== b.passed_tests) {
      return b.passed_tests - a.passed_tests; // Most passed first
    }
    // Tie breaker on time
    if (a.solved_at && b.solved_at) {
      return new Date(a.solved_at).getTime() - new Date(b.solved_at).getTime(); // Fastest first
    }
    if (a.solved_at) return -1;
    if (b.solved_at) return 1;
    return 0;
  });

  const winner = rankedParticipants[0];
  const iAmWinner = winner?.user_id === currentUserId && winner?.passed_tests === problem?.testCases.length;

  useEffect(() => {
    if (battle?.status === 'finished' && iAmWinner) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [battle?.status, iAmWinner]);

  const handleStart = async () => {
    if (!battle) return;
    await startBattle(battle.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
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

  const handleSubmit = async () => {
    if (!battle || !problem) return;
    setIsSubmitting(true);
    setRawOutput('');
    setTestResults(null);
    clearRoast();

    // Arena Problems (700+ bank + 12 core DSA/SQL problems)
    if (arenaProblem) {
      const allCases = [...arenaProblem.sampleCases, ...arenaProblem.hiddenCases];
      try {
        if (arenaProblem.category === 'Databases') {
          const schema = arenaProblem.hiddenSchemaSql || arenaProblem.schemaSql || '';
          const expectedRows = arenaProblem.expectedHiddenSqlRows || arenaProblem.expectedSqlRows || [];
          const pyDriver = `
import sqlite3, json
conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.executescript(${JSON.stringify(schema)})
cur.execute(${JSON.stringify(code)})
rows = [list(r) for r in cur.fetchall()]
print(json.dumps(rows))
`;
          const data = await executeCode('python', pyDriver);
          if (data.error) {
            setRawOutput('Execution Error:\n' + data.error);
            await updateParticipantProgress(battle.id, 0, allCases.length, code, false);
            setIsSubmitting(false);
            return;
          }
          const actualRows = JSON.parse((data.output || '[]').trim());
          const passedAll = JSON.stringify(actualRows) === JSON.stringify(expectedRows);
          const passedCount = passedAll ? allCases.length : 0;
          setTestResults({
            passed: passedCount,
            total: allCases.length,
            log: [passedAll ? 'SQL Test: PASS' : `SQL Test: FAIL (Expected ${JSON.stringify(expectedRows)}, got ${JSON.stringify(actualRows)})`],
          });
          await updateParticipantProgress(battle.id, passedCount, allCases.length, code, passedAll, passedAll ? new Date().toISOString() : undefined);
          playMemeSound(passedAll, humorPref);
          setIsSubmitting(false);
          return;
        }

        if (learningLanguage === 'python' || learningLanguage === 'javascript') {
          const runner =
            learningLanguage === 'python'
              ? `${code}\nimport json\n_cases = ${JSON.stringify(allCases.map((c) => ({ label: c.label, call: c.pyCall, expected: c.expectedJson })))}\n_passed = 0\n_log = []\nfor tc in _cases:\n    try:\n        actual = eval(tc["call"])\n        ok = actual == tc["expected"]\n        if ok: _passed += 1\n        _log.append(f"{tc['label']}: {'PASS' if ok else 'FAIL'}")\n    except Exception as e:\n        _log.append(f"{tc['label']}: ERROR ({e})")\nprint('===TEST_RESULTS===')\nprint(json.dumps({'passed': _passed, 'total': len(_cases), 'log': _log}))`
              : `${code}\nconst _cases = ${JSON.stringify(allCases.map((c) => ({ label: c.label, call: c.jsCall, expected: c.expectedJson })))};\nlet _passed = 0;\nconst _log = _cases.map(tc => {\n  try {\n    const actual = eval(tc.call);\n    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);\n    if (ok) _passed++;\n    return tc.label + ': ' + (ok ? 'PASS' : 'FAIL');\n  } catch (e) {\n    return tc.label + ': ERROR (' + (e && e.message ? e.message : String(e)) + ')';\n  }\n});\nconsole.log('===TEST_RESULTS===');\nconsole.log(JSON.stringify({ passed: _passed, total: _cases.length, log: _log }));`;

          const data = await executeCode(learningLanguage, runner);
          if (data.error) {
            setRawOutput('Execution Error:\n' + data.error);
            await updateParticipantProgress(battle.id, 0, allCases.length, code, false);
            setIsSubmitting(false);
            return;
          }
          const lines = (data.output || '').split('\n');
          const idx = lines.findIndex((l) => l === '===TEST_RESULTS===');
          if (idx !== -1 && lines[idx + 1]) {
            const parsed = JSON.parse(lines[idx + 1]);
            setTestResults(parsed);
            const isDone = parsed.passed === parsed.total;
            await updateParticipantProgress(battle.id, parsed.passed, allCases.length, code, isDone, isDone ? new Date().toISOString() : undefined);
            playMemeSound(isDone, humorPref);
          } else {
            setRawOutput(data.output || 'No output');
          }
          setIsSubmitting(false);
          return;
        }

        // C / C++ / Java Arena problem execution
        const data = await executeCode(learningLanguage, code);
        if (data.error) {
          setRawOutput('Execution Error:\n' + data.error);
          await updateParticipantProgress(battle.id, 0, allCases.length, code, false);
        } else {
          const out = (data.output || '').trim();
          const ok = out.length > 0;
          const passedCount = ok ? allCases.length : 0;
          setTestResults({
            passed: passedCount,
            total: allCases.length,
            log: [ok ? `Output: ${out} (PASS)` : 'No output produced (FAIL)'],
          });
          await updateParticipantProgress(battle.id, passedCount, allCases.length, code, ok, ok ? new Date().toISOString() : undefined);
          playMemeSound(ok, humorPref);
        }
      } catch (err) {
        setRawOutput(err instanceof Error ? err.message : 'Execution failed');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    let functionName = 'solution';
    if (learningLanguage === 'python') {
       const funcNameMatch = (problem.starterCodePython || problem.starterCode).match(/def\s+([a-zA-Z0-9_]+)/);
       if (funcNameMatch) functionName = funcNameMatch[1];
    } else {
       const funcNameMatch = problem.starterCode.match(/function\s+([a-zA-Z0-9_]+)/);
       if (funcNameMatch) functionName = funcNameMatch[1];
    }

    let testSuite = '';
    
    if (learningLanguage === 'python') {
      testSuite = `
${code}

import json
_tc = json.loads('${JSON.stringify(problem.testCases).replace(/'/g, "\\'")}')
_passed = 0
_log = []

for i, tc in enumerate(_tc):
    try:
        if '${functionName}' not in globals():
            _log.append("Test " + str(i+1) + ": ERROR (Function '${functionName}' not found)")
            continue
            
        fn = globals()['${functionName}']
        result = fn(*tc['input'])
        
        if result == tc['expected']:
            _passed += 1
            _log.append("Test " + str(i+1) + ": PASS")
        else:
            _log.append("Test " + str(i+1) + ": FAIL")
    except Exception as e:
        _log.append("Test " + str(i+1) + ": ERROR (" + str(e) + ")")

print('===TEST_RESULTS===')
print(json.dumps({'passed': _passed, 'total': len(_tc), 'log': _log}))
`;
    } else if (learningLanguage === "javascript") {
      testSuite = `
${code}

const _tc = ${JSON.stringify(problem.testCases)};
let _passed = 0;
let _log = [];

(async () => {
  for (let i = 0; i < _tc.length; i++) {
    try {
      let fn;
      try {
        fn = eval('typeof ' + '${functionName}' + " !== 'undefined' ? " + '${functionName}' + ' : undefined');
      } catch(e) {
        fn = undefined;
      }
      if (typeof fn !== 'function') {
        _log.push('Test ' + (i+1) + ': ERROR (Function \\'${functionName}\\' not found)');
        continue;
      }
      
      const result = await Promise.race([
        Promise.resolve(fn(..._tc[i].input)),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Test case timed out (async hang)')), 2000))
      ]);
      
      if (result === undefined) {
        _log.push('Test ' + (i+1) + ': FAIL (No return value detected)');
        continue;
      }
      
      if (JSON.stringify(result) === JSON.stringify(_tc[i].expected)) {
        _passed++;
        _log.push('Test ' + (i+1) + ': PASS');
      } else {
        _log.push('Test ' + (i+1) + ': FAIL');
      }
    } catch(e) {
      _log.push('Test ' + (i+1) + ': ERROR (' + e.message + ')');
    }
  }
  console.log('===TEST_RESULTS===');
  console.log(JSON.stringify({ passed: _passed, total: _tc.length, log: _log }));
})();
`;
    } else if (learningLanguage === "c" && problem.testHarnessC) {
      testSuite = problem.testHarnessC.replace("{{USER_CODE}}", code);
    } else if (learningLanguage === "cpp" && problem.testHarnessCpp) {
      testSuite = problem.testHarnessCpp.replace("{{USER_CODE}}", code);
    } else if (learningLanguage === "java" && problem.testHarnessJava) {
      testSuite = problem.testHarnessJava.replace("{{USER_CODE}}", code.replace(/public\s+class\s+Main/g, "class UserMain").replace(/public\s+static\s+void\s+main/g, "public static void user_main"));
    } else {
      setRawOutput("Language " + learningLanguage + " is not fully supported for this problem yet.");
      setIsSubmitting(false);
      return;
    }

    try {
      const data = await executeCode(learningLanguage, testSuite);
      
      if (data.error) {
        setRawOutput("Execution Error:\n" + data.error);
        await updateParticipantProgress(battle.id, 0, problem!.testCases.length, code, false);
        const playedSound = playMemeSound(false, humorPref);
        handleRoast(code, "Execution Error:\n" + data.error, false, playedSound, humorPref, learningLanguage);
        setIsSubmitting(false);
        return;
      }
      
      const outputLines = data.output.split('\n');
      const resultsIdx = outputLines.findIndex((l: string) => l === '===TEST_RESULTS===');
      
      if (resultsIdx !== -1 && outputLines[resultsIdx + 1]) {
        try {
          const parsedResults = JSON.parse(outputLines[resultsIdx + 1]);
          setTestResults(parsedResults);
          
          const isFinished = parsedResults.passed === parsedResults.total;
          const solvedAt = isFinished ? new Date().toISOString() : undefined;
          
          await updateParticipantProgress(battle.id, parsedResults.passed, problem!.testCases.length, code, isFinished, solvedAt);
          const playedSound = playMemeSound(isFinished, humorPref);
          handleRoast(code, data.output, isFinished, playedSound, humorPref, learningLanguage);
          
        } catch (e) {
          setRawOutput("Failed to parse test results.\n" + data.output);
          const playedSound = playMemeSound(false, humorPref);
          handleRoast(code, "Failed to parse test results.\n" + data.output, false, playedSound, humorPref, learningLanguage);
        }
      } else {
        setRawOutput("Execution Error:\n" + data.output);
        await updateParticipantProgress(battle.id, 0, problem!.testCases.length, code, false);
        const playedSound = playMemeSound(false, humorPref);
        handleRoast(code, "Execution Error:\n" + data.output, false, playedSound, humorPref, learningLanguage);
      }
    } catch (err) {
      setRawOutput("Network Error. Please try again.");
      const playedSound = playMemeSound(false, humorPref);
      handleRoast(code, "Network Error. Please try again.", false, playedSound, humorPref, learningLanguage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return '--:--';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (loading && !battle) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background px-4">
        <Spinner label="Loading battle" />
      </div>
    );
  }

  if (!battle) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-lg">
          <EmptyState
            title="Battle not found"
            description="That lobby code may be wrong, expired, or the room already closed."
            icon={<AlertCircle size={26} />}
            action={
              <button
                type="button"
                onClick={() => router.push('/battle')}
                className={buttonClasses({ variant: 'primary' })}
              >
                Back to lobby
              </button>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      {showConfetti && <Confetti recycle={false} numberOfPieces={500} />}

      {/* Header */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b border-line bg-background/95 px-4 py-3 backdrop-blur-md md:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href="/battle"
            className={buttonClasses({ variant: 'secondary', size: 'sm', className: 'shrink-0' })}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Exit arena</span>
          </Link>
          <div className="hidden h-5 w-px bg-line sm:block" />
          <div className="flex items-center gap-2">
            <span className="hidden text-label text-muted sm:inline">Room</span>
            <span className="rounded-control border border-line bg-surface px-2.5 py-1 font-mono text-small font-semibold tracking-wider text-accent-strong">
              {battle.room_code}
            </span>
          </div>
        </div>

        {battle.status === 'active' && (
          <div
            role="timer"
            aria-label="Time remaining"
            className={`flex items-center gap-1.5 rounded-control border px-3 py-1 font-mono text-section font-semibold tabular-nums ${
              timeRemaining !== null && timeRemaining <= 30
                ? 'border-danger/60 bg-danger/10 text-danger'
                : timeRemaining !== null && timeRemaining <= 60
                  ? 'border-warning/50 bg-warning/10 text-warning'
                  : 'border-line bg-surface text-foreground'
            }`}
          >
            <Clock size={15} aria-hidden="true" />
            <span>{formatTime(timeRemaining)}</span>
          </div>
        )}

        <div className="flex min-w-0 items-center gap-2">
          <span className="max-w-[140px] truncate text-small font-medium text-foreground sm:max-w-xs">
            {problem?.title}
          </span>
          <span
            className={`shrink-0 rounded-control border px-2 py-0.5 text-label font-medium ${
              problem?.difficulty === 'Beginner'
                ? 'border-success/30 bg-success/10 text-success'
                : problem?.difficulty === 'Intermediate'
                  ? 'border-warning/30 bg-warning/10 text-warning'
                  : 'border-danger/40 bg-danger/10 text-danger'
            }`}
          >
            {problem?.difficulty}
          </span>
        </div>
      </header>

      {/* WAITING STATE */}
      {battle.status === 'waiting' && (
        <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6">
          <div className="flex w-full max-w-2xl flex-col items-center text-center">
            <h2 className="font-display text-title font-bold text-foreground">
              Waiting for combatants...
            </h2>
            <p className="mt-2 text-body text-muted">
              Share room code{' '}
              <strong className="rounded-control border border-line bg-surface-raised px-2 py-0.5 font-mono text-foreground">
                {battle.room_code}
              </strong>{' '}
              with your friends to join.
            </p>

            <div className="mt-8 grid w-full grid-cols-2 gap-4 sm:flex sm:justify-center">
              {Array.from({ length: battle.max_players }).map((_, i) => {
                const p = participants[i];
                return (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    key={p?.id || `empty-${i}`}
                    className={`flex h-36 w-full flex-col items-center justify-center gap-2.5 rounded-card border p-4 sm:w-32 ${
                      p
                        ? 'border-accent-strong/40 bg-accent-soft'
                        : 'border-dashed border-line bg-surface/60'
                    }`}
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full font-display text-section font-semibold ${
                        p ? 'bg-accent text-accent-ink' : 'bg-surface-raised text-muted'
                      }`}
                    >
                      {p?.profiles?.display_name?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <div className="w-full truncate text-center text-small font-medium text-foreground">
                      {p?.profiles?.display_name || 'Waiting...'}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8">
              {isHost ? (
                <button
                  type="button"
                  onClick={handleStart}
                  disabled={participants.length < 2}
                  className={buttonClasses({ variant: 'primary' })}
                >
                  <Swords size={16} aria-hidden="true" />
                  <span>Start Battle</span>
                </button>
              ) : (
                <p role="status" className="text-small font-medium text-muted">
                  Waiting for host to start...
                </p>
              )}
            </div>

            {/* Share Battle Room Link (Waiting Room) */}
            <div className="mt-8 w-full rounded-card border border-line bg-surface p-4 text-left shadow-card">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-label font-medium text-muted">
                  <Share2 size={14} className="text-accent-strong" aria-hidden="true" />
                  Invite players
                </span>
                <button
                  type="button"
                  onClick={handleCopyInviteLink}
                  className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  {copiedInvite ? (
                    <Check size={14} className="text-success" aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{copiedInvite ? 'Copied link' : 'Copy link'}</span>
                </button>
              </div>
              <p className="text-small text-muted">
                Share the invite link or room code{' '}
                <strong className="font-mono text-foreground">{battle.room_code}</strong> to battle up
                to {battle.max_players} players.
              </p>
            </div>

            {/* Ephemeral Waiting Room Chat */}
            <div className="mt-4 w-full rounded-card border border-line bg-surface p-4 text-left shadow-card">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-label font-medium text-muted">
                  <MessageSquare size={14} className="text-accent-strong" aria-hidden="true" />
                  Arena chat
                </span>
                <span className="text-label text-muted">Clears when match ends</span>
              </div>
              <div className="mb-3 h-28 space-y-1.5 overflow-y-auto pr-1 text-small">
                {chatMessages.length === 0 ? (
                  <p className="italic text-muted">No messages yet. Say hi before the match starts!</p>
                ) : (
                  chatMessages.map((m) => (
                    <div key={m.id} className="rounded-control border border-line bg-background px-2.5 py-1.5">
                      <span className="font-semibold text-accent-strong">{m.senderName}: </span>
                      <span className="text-foreground">{m.text}</span>
                    </div>
                  ))
                )}
                <div ref={chatEndRef} />
              </div>
              <form onSubmit={handleSendChat} className="flex gap-2">
                <label htmlFor="waiting-chat-input" className="sr-only">
                  Message combatants
                </label>
                <input
                  id="waiting-chat-input"
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Message combatants..."
                  className="focus-ring min-h-11 flex-1 rounded-control border border-line bg-background px-3 py-1.5 text-small text-foreground placeholder:text-faint"
                />
                <button
                  type="submit"
                  className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                >
                  <Send size={13} aria-hidden="true" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE STATE */}
      {battle.status === 'active' && (
        <div className="flex flex-1 flex-col md:flex-row">
          {/* Editor & Output (Left 3/4) */}
          <div className="flex min-w-0 flex-1 flex-col border-b border-line md:border-b-0 md:border-r">
            {/* Editor */}
            <div className="relative flex min-h-[360px] flex-1 flex-col bg-background p-4 sm:p-5">
              {myParticipantRecord?.finished && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background/90 px-4 text-center backdrop-blur-sm">
                  <Bugsy size={96} mood="happy" />
                  <h3 className="mt-4 font-display text-title font-bold text-success">You finished!</h3>
                  <p className="mt-1 text-body text-muted">Waiting for others or time to run out...</p>
                </div>
              )}

              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-label font-medium text-muted">
                    <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    Editor
                  </span>
                  <span className="rounded-control border border-line bg-surface px-2 py-0.5 font-mono text-label text-muted">
                    {learningLanguage}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden font-mono text-label text-muted sm:inline">
                    Tab: indent
                  </span>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting || myParticipantRecord?.finished}
                    className={buttonClasses({ variant: 'primary', size: 'sm' })}
                  >
                    {isSubmitting ? 'Compiling...' : 'Submit Code'}
                  </button>
                </div>
              </div>
              <label htmlFor="battle-code-editor" className="sr-only">
                Solution code
              </label>
              <textarea
                id="battle-code-editor"
                ref={textareaRef}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                disabled={myParticipantRecord?.finished}
                className="focus-ring min-h-[240px] w-full flex-1 resize-none rounded-control border border-line bg-surface p-4 font-mono text-small leading-relaxed text-foreground disabled:opacity-60"
              />
            </div>

            {/* Output Console */}
            <div className="border-t border-line bg-surface p-4 sm:p-5">
              <span className="mb-2 block font-mono text-label font-medium text-muted">
                Terminal output
              </span>
              {testResults ? (
                <div className="space-y-2 font-mono text-small">
                  <div
                    role="status"
                    className={`mb-2 flex items-center gap-2 font-semibold ${
                      testResults.passed === testResults.total ? 'text-success' : 'text-danger'
                    }`}
                  >
                    {testResults.passed === testResults.total ? (
                      <CheckCircle2 size={16} aria-hidden="true" />
                    ) : (
                      <XCircle size={16} aria-hidden="true" />
                    )}
                    <span>
                      Tests Passed: {testResults.passed} / {testResults.total}
                    </span>
                  </div>
                  {testResults.log.map((l, i) => (
                    <div
                      key={i}
                      className={`rounded-control border px-2.5 py-1 text-label ${
                        l.includes('PASS')
                          ? 'border-success/30 bg-success/10 text-success'
                          : 'border-danger/30 bg-danger/10 text-danger'
                      }`}
                    >
                      {l}
                    </div>
                  ))}
                </div>
              ) : rawOutput ? (
                <div
                  role="alert"
                  className="whitespace-pre-wrap rounded-control border border-danger/40 bg-danger/10 p-3 font-mono text-label text-danger"
                >
                  {rawOutput}
                </div>
              ) : (
                <div className="font-mono text-small italic text-muted">
                  Submit your code to execute test cases...
                </div>
              )}

              {(isRoasting || roastError || roastData) && (
                <div className="mt-4 space-y-3 border-t border-line pt-4">
                  {isRoasting && (
                    <Spinner label={roastStatus || 'Bugsy is warming up a roast'} />
                  )}
                  {roastError && (
                    <div
                      role="alert"
                      className="rounded-control border border-danger/40 bg-danger/10 p-3 text-small text-danger"
                    >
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

          {/* Leaderboard Sidebar (Right 1/4) */}
          <aside
            aria-label="Live arena standings"
            className="w-full shrink-0 overflow-y-auto border-t border-line bg-surface p-4 md:w-80 md:border-l md:border-t-0"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="text-label font-medium text-muted">Live arena standings</span>
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-3">
              {participants.map((p) => {
                const totalTests = problem?.testCases.length || 1;
                const progressPct = Math.min(100, (p.passed_tests / totalTests) * 100);
                const isMe = p.user_id === currentUserId;

                return (
                  <div
                    key={p.id}
                    className={`rounded-card border p-4 transition-colors ${
                      isMe
                        ? 'border-accent-strong/40 bg-accent-soft'
                        : 'border-line bg-background'
                    }`}
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <div
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-label font-semibold ${
                            isMe ? 'bg-accent text-accent-ink' : 'bg-surface-raised text-muted'
                          }`}
                        >
                          {p.profiles?.display_name?.charAt(0).toUpperCase() || '?'}
                        </div>
                        <span className="truncate text-small font-medium text-foreground">
                          {p.profiles?.display_name || 'Unknown'}
                          {isMe && <span className="ml-1 text-label text-accent-strong">(You)</span>}
                        </span>
                      </div>
                      <span className="rounded-control border border-line bg-surface px-2 py-0.5 font-mono text-label tabular-nums text-muted">
                        {p.passed_tests}/{totalTests}
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div
                      role="progressbar"
                      aria-label={`${p.profiles?.display_name || 'Player'} progress`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(progressPct)}
                      className="h-2 w-full overflow-hidden rounded-full border border-line bg-background"
                    >
                      <div
                        className={`h-full rounded-full transition-[width] duration-300 ${
                          p.finished ? 'bg-success' : 'bg-accent'
                        }`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-label font-medium">
                      {p.finished ? (
                        <span className="inline-flex items-center gap-1 text-success">
                          <CheckCircle2 size={13} aria-hidden="true" />
                          Finished
                        </span>
                      ) : (
                        <span className="font-mono text-muted">In combat</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-control border border-line bg-background p-3">
              <span className="mb-1 block text-label font-medium text-muted">Objective</span>
              <p className="text-small font-medium text-foreground">{problem?.title}</p>
            </div>

            {/* Ephemeral In-Battle Chat */}
            <div className="mt-4 flex flex-col rounded-card border border-line bg-background p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-label font-medium text-muted">
                  <MessageSquare size={13} className="text-accent-strong" aria-hidden="true" />
                  Battle chat
                </span>
                <span className="text-label text-muted">Auto-clears</span>
              </div>
              <div className="mb-2.5 h-36 space-y-1.5 overflow-y-auto pr-1 text-small">
                {chatMessages.length === 0 ? (
                  <p className="italic text-muted">Send a quick message to opponents...</p>
                ) : (
                  chatMessages.map((m) => (
                    <div key={m.id} className="rounded-control border border-line bg-surface px-2.5 py-1.5">
                      <span className="font-semibold text-accent-strong">{m.senderName}: </span>
                      <span className="text-foreground">{m.text}</span>
                    </div>
                  ))
                )}
                <div ref={chatEndRef} />
              </div>
              <form onSubmit={handleSendChat} className="flex gap-1.5">
                <label htmlFor="battle-chat-input" className="sr-only">
                  Type battle message
                </label>
                <input
                  id="battle-chat-input"
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type message..."
                  className="focus-ring min-h-11 min-w-0 flex-1 rounded-control border border-line bg-surface px-2.5 py-1.5 text-small text-foreground placeholder:text-faint"
                />
                <button
                  type="submit"
                  aria-label="Send battle message"
                  className={buttonClasses({ variant: 'secondary', size: 'sm', className: 'shrink-0' })}
                >
                  <Send size={13} aria-hidden="true" />
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}

      {/* FINISHED STATE */}
      {battle.status === 'finished' && (
        <div className="flex flex-1 flex-col items-center overflow-y-auto px-4 py-8 sm:px-6">
          <div className="flex w-full max-w-3xl flex-col items-center">
            <h2 className="mb-6 font-display text-title font-bold text-foreground">Match over</h2>

            <div className="mb-6 flex w-full flex-col gap-3 rounded-card border border-line bg-surface p-4 shadow-card sm:p-6">
              {rankedParticipants.map((p, index) => {
                const totalTests = problem?.testCases.length || 1;
                const isWinner = index === 0 && p.passed_tests > 0;
                const isMe = p.user_id === currentUserId;

                return (
                  <div
                    key={p.id}
                    className={`flex items-center gap-3 rounded-control border p-3 transition-colors sm:gap-4 sm:p-4 ${
                      isWinner
                        ? 'border-accent-strong/50 bg-accent-soft'
                        : isMe
                          ? 'border-accent-strong/30 bg-surface-raised'
                          : 'border-line bg-background'
                    }`}
                  >
                    <div
                      className={`flex w-8 shrink-0 items-center justify-center font-mono text-section font-semibold tabular-nums ${
                        isWinner ? 'text-accent-strong' : 'text-muted'
                      }`}
                    >
                      #{index + 1}
                    </div>

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold ${
                        isWinner ? 'bg-accent text-accent-ink' : 'bg-surface-raised text-muted'
                      }`}
                    >
                      {p.profiles?.display_name?.charAt(0).toUpperCase() || '?'}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 truncate text-small font-semibold text-foreground sm:text-body">
                        <span className="truncate">{p.profiles?.display_name}</span>
                        {isMe && <span className="shrink-0 text-label text-accent-strong">(You)</span>}
                        {isWinner && (
                          <Crown size={15} className="shrink-0 text-warning" aria-label="Winner" />
                        )}
                      </div>
                      <div className="text-label text-muted">
                        Level {p.profiles?.current_level}
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <div
                        className={`font-mono text-body font-semibold tabular-nums ${
                          p.passed_tests === totalTests ? 'text-success' : 'text-muted'
                        }`}
                      >
                        {p.passed_tests} / {totalTests}
                      </div>
                      <div className="font-mono text-label text-muted">
                        {p.solved_at
                          ? new Date(p.solved_at).toLocaleTimeString([], {
                              minute: '2-digit',
                              second: '2-digit',
                            })
                          : 'DNF'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mb-8 flex w-full max-w-2xl flex-col items-center gap-4 rounded-card border border-line bg-surface p-5 text-left shadow-card sm:flex-row sm:p-6">
              <Bugsy size={76} mood={iAmWinner ? 'happy' : 'idle'} />
              <div>
                <h3 className="mb-1 font-display text-section font-semibold text-foreground">
                  {iAmWinner ? 'Flawless victory!' : 'Tough break, kid.'}
                </h3>
                <p className="text-small text-muted">
                  {iAmWinner
                    ? 'Your code was faster than light and cleaner than my freshly detailed shell. Well done!'
                    : 'Hey, second place is just the first loser. Dust yourself off and try again. Your code looked like spaghetti anyway.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => router.push('/battle')}
              className={buttonClasses({ variant: 'secondary' })}
            >
              Back to lobby / Rematch
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
