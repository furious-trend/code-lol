// agent-notes: { ctx: "Battle lobby page with token host and join panels, real problem counts and validated 6-char lobby code", deps: ["@/lib/battles", "@/lib/practice/arenaProblems", "@/components/ui/PageShell"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, DoorOpen, Swords } from 'lucide-react';
import { createBattle, joinBattle, sendBattleInvite } from '@/lib/battles';
import { ARENA_PROBLEMS, ArenaCategory } from '@/lib/practice/arenaProblems';
import { PageShell } from '@/components/ui/PageShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { buttonClasses } from '@/components/ui/Button';

const BATTLE_TRACKS: ArenaCategory[] = [
  'Data Structures',
  'Algorithms',
  'Debugging',
  'Interview Prep',
  'Math & Number Theory',
  'Logic & Puzzles',
  'Databases',
];

const SELECT_CLASSES =
  'focus-ring min-h-11 w-full rounded-control border border-line bg-background px-3 py-2.5 text-small font-medium text-foreground transition-colors hover:border-line-strong';

const FIELD_LABEL_CLASSES = 'mb-1.5 block text-label font-medium text-muted';

export default function BattleLobbyPage() {
  const router = useRouter();
  const [roomCode, setRoomCode] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<ArenaCategory>('Data Structures');
  const [selectedProblem, setSelectedProblem] = useState(ARENA_PROBLEMS[0].id);
  const [maxPlayers, setMaxPlayers] = useState(2);
  const [timeLimit, setTimeLimit] = useState(1800); // 30 mins
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');

  const trackCounts = useMemo(() => {
    const counts = new Map<ArenaCategory, number>();
    for (const problem of ARENA_PROBLEMS) {
      counts.set(problem.category, (counts.get(problem.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const trackProblems = useMemo(() => {
    return ARENA_PROBLEMS.filter((p) => p.category === selectedTrack).map((p) => ({
      id: p.id,
      label: `#${p.number} ${p.title} (${p.difficulty || 'Easy'})`,
    }));
  }, [selectedTrack]);

  const [isCreating, setIsCreating] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState('');
  const [joinError, setJoinError] = useState('');
  const [inviteFriendId, setInviteFriendId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const inviteParam = new URLSearchParams(window.location.search).get('invite');
      if (inviteParam) setInviteFriendId(inviteParam);
    }
  }, []);

  const trimmedRoomCode = roomCode.trim();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setError('');

    const battle = await createBattle(selectedProblem, maxPlayers, timeLimit, selectedLanguage);
    if (battle) {
      if (inviteFriendId) {
        const chosen = trackProblems.find((p) => p.id === selectedProblem);
        await sendBattleInvite(inviteFriendId, battle.room_code, chosen?.label || selectedProblem);
      }
      router.push(`/battle/${battle.room_code}`);
    } else {
      setError("We couldn't create that lobby. Try again in a moment.");
      setIsCreating(false);
    }
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (trimmedRoomCode.length !== 6) {
      setJoinError('Enter the 6-character lobby code');
      return;
    }

    setIsJoining(true);
    setJoinError('');
    setError('');

    const success = await joinBattle(trimmedRoomCode);
    if (success) {
      router.push(`/battle/${trimmedRoomCode.toUpperCase()}`);
    } else {
      setJoinError("We couldn't join that room. Check the code or wait for a free seat.");
      setIsJoining(false);
    }
  };

  return (
    <PageShell variant="default">
      <PageHeader
        title="Battle arena"
        description="Challenge friends or rivals to real-time speed coding face-offs with live test progress."
      />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Create Battle */}
        <section className="flex flex-col rounded-panel border border-line bg-surface p-5 shadow-card sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-accent-strong/40 bg-accent-soft text-accent-strong">
              <Swords size={18} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-section font-semibold text-foreground">Create battle</h2>
              <p className="text-small text-muted">Configure the rules and host an arena</p>
            </div>
          </div>

          <form onSubmit={handleCreate} className="flex flex-1 flex-col gap-5">
            <div>
              <label htmlFor="battle-track" className={FIELD_LABEL_CLASSES}>
                Problem track
              </label>
              <select
                id="battle-track"
                value={selectedTrack}
                onChange={(e) => {
                  const nextTrack = e.target.value as ArenaCategory;
                  setSelectedTrack(nextTrack);
                  const first = ARENA_PROBLEMS.find((p) => p.category === nextTrack);
                  if (first) setSelectedProblem(first.id);
                  if (nextTrack === 'Databases') {
                    setSelectedLanguage('sql');
                  } else if (selectedLanguage === 'sql') {
                    setSelectedLanguage('javascript');
                  }
                }}
                className={SELECT_CLASSES}
              >
                {BATTLE_TRACKS.map((t) => (
                  <option key={t} value={t}>
                    {t} — {trackCounts.get(t) ?? 0} problems
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="battle-problem" className={FIELD_LABEL_CLASSES}>
                Problem challenge
              </label>
              <select
                id="battle-problem"
                value={selectedProblem}
                onChange={(e) => setSelectedProblem(e.target.value)}
                className={SELECT_CLASSES}
              >
                {trackProblems.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="battle-language" className={FIELD_LABEL_CLASSES}>
                  Language
                </label>
                <select
                  id="battle-language"
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className={SELECT_CLASSES}
                >
                  <option value="javascript">JavaScript (JS)</option>
                  <option value="typescript">TypeScript (TS)</option>
                  <option value="python">Python 3</option>
                  <option value="c">C (GCC)</option>
                  <option value="cpp">C++ (G++)</option>
                  <option value="java">Java 17</option>
                  <option value="rust">Rust</option>
                  <option value="sql">SQL (SQLite)</option>
                </select>
              </div>

              <div>
                <label htmlFor="battle-players" className={FIELD_LABEL_CLASSES}>
                  Players
                </label>
                <select
                  id="battle-players"
                  value={maxPlayers}
                  onChange={(e) => setMaxPlayers(Number(e.target.value))}
                  className={SELECT_CLASSES}
                >
                  <option value={2}>Duel (2 players)</option>
                  <option value={3}>Trio (3 players)</option>
                  <option value={4}>Squad (4 players)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="battle-time-limit" className={FIELD_LABEL_CLASSES}>
                Time limit
              </label>
              <select
                id="battle-time-limit"
                value={timeLimit}
                onChange={(e) => setTimeLimit(Number(e.target.value))}
                className={SELECT_CLASSES}
              >
                <option value={180}>3 minutes (Blitz)</option>
                <option value={300}>5 minutes (Standard)</option>
                <option value={600}>10 minutes (Deep think)</option>
                <option value={1800}>30 minutes (Marathon)</option>
              </select>
            </div>

            <div className="mt-auto pt-2">
              <button
                type="submit"
                disabled={isCreating}
                className={buttonClasses({ variant: 'primary', className: 'w-full' })}
              >
                {isCreating ? 'Generating room...' : 'Host battle'}
              </button>
            </div>
          </form>
        </section>

        {/* Join Battle */}
        <section className="flex flex-col rounded-panel border border-line bg-surface p-5 shadow-card sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-line-strong bg-surface-raised text-foreground">
              <DoorOpen size={18} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-section font-semibold text-foreground">Join battle</h2>
              <p className="text-small text-muted">Enter a code to jump into battle</p>
            </div>
          </div>

          <form onSubmit={handleJoin} className="flex flex-1 flex-col gap-5">
            <div className="flex flex-1 flex-col justify-center">
              <label htmlFor="battle-room-code" className={`${FIELD_LABEL_CLASSES} text-center`}>
                Room code
              </label>
              <input
                id="battle-room-code"
                type="text"
                placeholder="e.g. XY7Z9A"
                value={roomCode}
                onChange={(e) => {
                  setRoomCode(e.target.value.toUpperCase());
                  if (joinError) setJoinError('');
                }}
                maxLength={6}
                autoComplete="off"
                spellCheck={false}
                aria-invalid={Boolean(joinError)}
                aria-describedby={joinError ? 'battle-room-code-help battle-join-error' : 'battle-room-code-help'}
                className={`focus-ring w-full rounded-control border bg-background px-4 py-4 text-center font-mono text-title font-semibold uppercase tracking-[0.25em] text-foreground placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-faint ${joinError ? 'border-danger' : 'border-line'}`}
              />
              <p id="battle-room-code-help" className="mt-2 text-center font-mono text-label text-muted">
                6-character lobby code
              </p>
              {joinError && (
                <p
                  id="battle-join-error"
                  role="alert"
                  className="mt-2 flex items-center justify-center gap-1.5 text-small font-medium text-danger"
                >
                  <AlertCircle size={14} className="shrink-0" aria-hidden="true" />
                  <span>{joinError}</span>
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isJoining || trimmedRoomCode.length < 6}
                className={buttonClasses({ variant: 'primary', className: 'w-full' })}
              >
                {isJoining ? 'Joining room...' : 'Enter battle'}
              </button>
            </div>
          </form>
        </section>
      </div>

      {error && (
        <div
          role="alert"
          className="mx-auto mt-6 flex max-w-xl items-start gap-2 rounded-control border border-danger/40 bg-danger/10 px-4 py-3 text-small font-medium text-danger"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </PageShell>
  );
}
