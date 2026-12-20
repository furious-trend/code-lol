'use client';
// agent-notes: { ctx: "Leaderboard page for global and per-problem rankings with fallback querying", deps: ["@/lib/supabase/client", "@/lib/problems", "@/lib/practice/arenaProblems", "@/components/ui/PageShell"], state: "active", last: "sato@2026-12-20" }

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Crown, RefreshCw, Trophy } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ARENA_PROBLEMS } from '@/lib/practice/arenaProblems';
import { PageShell } from '@/components/ui/PageShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import { buttonClasses } from '@/components/ui/Button';

const LEADERBOARD_ERROR_COPY = 'Rankings are taking a breather.';

interface GlobalUserScore {
  id: string;
  display_name: string;
  rank_points: number;
}

interface ProblemCompletion {
  user_id: string;
  problem_id: string;
  solve_time_ms: number;
  time_complexity: string;
  space_complexity: string;
  points_awarded: number;
  profiles: { display_name: string };
}

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState<'global' | 'problem'>('global');
  const [selectedProblemId, setSelectedProblemId] = useState<string>(ARENA_PROBLEMS[0]?.id || '');
  
  const [globalUsers, setGlobalUsers] = useState<GlobalUserScore[]>([]);
  const [problemCompletions, setProblemCompletions] = useState<ProblemCompletion[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryNonce, setRetryNonce] = useState(0);
  const supabase = useMemo(() => createClient(), []);
  const problemOptions = useMemo(
    () =>
      ARENA_PROBLEMS.map((p) => (
        <option key={p.id} value={p.id}>
          #{p.number} [{p.category}] {p.title} ({p.difficulty || 'Easy'})
        </option>
      )),
    []
  );

  useEffect(() => {
    if (error) console.error('Leaderboard fetch failed:', error);
  }, [error]);

  useEffect(() => {
    let isMounted = true;
    
    const fetchGlobal = async () => {
      setLoading(true);
      setError('');
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('id, display_name, rank_points')
          .order('rank_points', { ascending: false })
          .limit(100);

        if (isMounted) {
          if (error) setError(error.message);
          else setGlobalUsers(data || []);
        }
      } catch (err) {
        if (isMounted) setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    const fetchProblem = async () => {
      setLoading(true);
      setError('');
      try {
        const { data, error } = await supabase
          .from('problem_completions')
          .select(`
            user_id,
            problem_id,
            solve_time_ms,
            time_complexity,
            space_complexity,
            points_awarded,
            profiles ( display_name )
          `)
          .eq('problem_id', selectedProblemId)
          .order('points_awarded', { ascending: false })
          .limit(100);

        if (!error && data) {
          if (isMounted) setProblemCompletions((data as any) || []);
          return;
        }

        // Resilient fallback: If PostgREST relationship join or solve_time_ms column failed
        if (error) {
          let completionsRes: any = await supabase
            .from('problem_completions')
            .select('user_id, problem_id, solve_time_ms, time_complexity, space_complexity, points_awarded')
            .eq('problem_id', selectedProblemId)
            .order('points_awarded', { ascending: false })
            .limit(100);

          if (completionsRes.error) {
            completionsRes = await supabase
              .from('problem_completions')
              .select('user_id, problem_id, time_complexity, space_complexity, points_awarded')
              .eq('problem_id', selectedProblemId)
              .order('points_awarded', { ascending: false })
              .limit(100);
          }

          if (!completionsRes.error && completionsRes.data) {
            const rawCompletions = completionsRes.data as any[];
            const userIds = Array.from(new Set(rawCompletions.map(c => c.user_id).filter(Boolean)));
            const profileMap: Record<string, string> = {};

            if (userIds.length > 0) {
              const { data: profs } = await supabase
                .from('profiles')
                .select('id, display_name')
                .in('id', userIds);

              if (profs) {
                profs.forEach((p: any) => {
                  profileMap[p.id] = p.display_name;
                });
              }
            }

            const formatted = rawCompletions.map(c => ({
              ...c,
              solve_time_ms: c.solve_time_ms ?? 0,
              profiles: { display_name: profileMap[c.user_id] || 'Unknown User' }
            }));

            if (isMounted) {
              setProblemCompletions(formatted);
              return;
            }
          }

          if (isMounted) setError(error.message);
        }
      } catch (err) {
        if (isMounted) setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    if (activeTab === 'global') {
      fetchGlobal();
    } else {
      fetchProblem();
    }

    return () => { isMounted = false; };
  }, [activeTab, selectedProblemId, supabase, retryNonce]);

  // Realtime subscriptions
  useEffect(() => {
    const fetchGlobalData = () => {
      supabase
        .from('profiles')
        .select('id, display_name, rank_points')
        .order('rank_points', { ascending: false })
        .limit(100)
        .then(({ data }) => {
          if (data) setGlobalUsers(data);
        });
    };

    const fetchProblemData = async () => {
      const { data, error } = await supabase
        .from('problem_completions')
        .select(`
          user_id,
          problem_id,
          solve_time_ms,
          time_complexity,
          space_complexity,
          points_awarded,
          profiles ( display_name )
        `)
        .eq('problem_id', selectedProblemId)
        .order('points_awarded', { ascending: false })
        .limit(100);

      if (!error && data) {
        setProblemCompletions((data as any) || []);
        return;
      }

      // Fallback
      let completionsRes: any = await supabase
        .from('problem_completions')
        .select('user_id, problem_id, solve_time_ms, time_complexity, space_complexity, points_awarded')
        .eq('problem_id', selectedProblemId)
        .order('points_awarded', { ascending: false })
        .limit(100);

      if (completionsRes.error) {
        completionsRes = await supabase
          .from('problem_completions')
          .select('user_id, problem_id, time_complexity, space_complexity, points_awarded')
          .eq('problem_id', selectedProblemId)
          .order('points_awarded', { ascending: false })
          .limit(100);
      }

      if (!completionsRes.error && completionsRes.data) {
        const rawCompletions = completionsRes.data as any[];
        const userIds = Array.from(new Set(rawCompletions.map(c => c.user_id).filter(Boolean)));
        const profileMap: Record<string, string> = {};

        if (userIds.length > 0) {
          const { data: profs } = await supabase
            .from('profiles')
            .select('id, display_name')
            .in('id', userIds);

          if (profs) {
            profs.forEach((p: any) => {
              profileMap[p.id] = p.display_name;
            });
          }
        }

        const formatted = rawCompletions.map(c => ({
          ...c,
          solve_time_ms: c.solve_time_ms ?? 0,
          profiles: { display_name: profileMap[c.user_id] || 'Unknown User' }
        }));

        setProblemCompletions(formatted);
      }
    };

    const channel = supabase.channel('leaderboard-updates')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, () => {
        if (activeTab === 'global') {
          fetchGlobalData();
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'problem_completions' }, () => {
        if (activeTab === 'problem') {
          fetchProblemData();
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeTab, selectedProblemId, supabase]);

  return (
    <PageShell variant="default">
      <PageHeader
        title="Leaderboard"
        description="Battle through algorithmic gauntlets, outpace rival developers, and climb the rankings."
      />

      {/* Tabs */}
      <div role="tablist" aria-label="Leaderboard scope" className="mt-6 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'global'}
          onClick={() => setActiveTab('global')}
          className={buttonClasses({
            variant: activeTab === 'global' ? 'primary' : 'secondary',
            className: 'min-w-[9rem]',
          })}
        >
          Global
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'problem'}
          onClick={() => setActiveTab('problem')}
          className={buttonClasses({
            variant: activeTab === 'problem' ? 'primary' : 'secondary',
            className: 'min-w-[9rem]',
          })}
        >
          Per-Problem
        </button>
      </div>

      {activeTab === 'problem' && (
        <div className="mb-8 mt-5 flex flex-col items-center gap-2">
          <label htmlFor="leaderboard-problem" className="text-label font-medium text-muted">
            Select challenge arena
          </label>
          <select
            id="leaderboard-problem"
            value={selectedProblemId}
            onChange={(e) => setSelectedProblemId(e.target.value)}
            className="focus-ring min-h-11 w-full max-w-md cursor-pointer rounded-control border border-line bg-surface px-3 py-2 text-small font-medium text-foreground transition-colors hover:border-line-strong"
          >
            {problemOptions}
          </select>
        </div>
      )}

      <div className="mt-8">
        {loading ? (
          <div
            data-testid="leaderboard-loading"
            className="flex min-h-[240px] flex-col items-center justify-center gap-4"
          >
            <Spinner label="Loading rankings" />
          </div>
        ) : error ? (
          <div className="mx-auto max-w-md">
            <EmptyState
              title={LEADERBOARD_ERROR_COPY}
              description="We couldn't load the standings right now. Check your connection and try again."
              icon={<AlertCircle size={26} />}
              action={
                <button
                  type="button"
                  onClick={() => setRetryNonce((n) => n + 1)}
                  className={buttonClasses({ variant: 'primary', size: 'sm' })}
                >
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>Retry</span>
                </button>
              }
            />
          </div>
        ) : (activeTab === 'global' ? globalUsers.length === 0 : problemCompletions.length === 0) ? (
          <div className="mx-auto max-w-lg">
            <EmptyState
              title="No players found"
              description="The arena is empty. Be the first to solve a problem and claim the podium."
              icon={<Trophy size={26} />}
              action={
                <Link href="/problems" className={buttonClasses({ variant: 'primary', size: 'sm' })}>
                  Browse problems
                </Link>
              }
            />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Podium for global when >= 3 users */}
            {activeTab === 'global' && globalUsers.length >= 3 && (
              <div className="mx-auto grid max-w-3xl grid-cols-1 items-end gap-3 pt-4 sm:grid-cols-3 sm:gap-4">
                {/* 2nd Place */}
                <div className="order-2 flex flex-col items-center rounded-card border border-line-strong bg-surface p-4 text-center shadow-card sm:order-1 md:p-5">
                  <span className="font-mono text-label font-medium text-muted">Rank 2</span>
                  <h3 className="mt-1 max-w-full truncate font-display text-base font-semibold text-foreground">
                    {globalUsers[1].display_name}
                  </h3>
                  <div className="mt-2 font-mono text-section font-semibold tabular-nums text-foreground">
                    {globalUsers[1].rank_points || 0}
                  </div>
                  <span className="text-label text-muted">Points</span>
                </div>

                {/* 1st Place */}
                <div className="order-1 flex flex-col items-center rounded-card border border-accent-strong/50 bg-accent-soft p-5 text-center shadow-card sm:order-2 md:p-6">
                  <Crown size={20} className="text-accent-strong" aria-hidden="true" />
                  <span className="mt-1 flex items-center gap-1.5 font-mono text-label font-medium text-accent-strong">
                    <span>Rank 1</span>
                    <span>Champion</span>
                  </span>
                  <h3 className="mt-1 max-w-full truncate font-display text-section font-bold text-foreground">
                    {globalUsers[0].display_name}
                  </h3>
                  <div className="mt-2 font-mono text-title font-bold tabular-nums text-accent-strong">
                    {globalUsers[0].rank_points || 0}
                  </div>
                  <span className="text-label text-muted">Points</span>
                </div>

                {/* 3rd Place */}
                <div className="order-3 flex flex-col items-center rounded-card border border-warning/40 bg-warning/10 p-4 text-center shadow-card md:p-5">
                  <span className="font-mono text-label font-medium text-warning">Rank 3</span>
                  <h3 className="mt-1 max-w-full truncate font-display text-base font-semibold text-foreground">
                    {globalUsers[2].display_name}
                  </h3>
                  <div className="mt-2 font-mono text-section font-semibold tabular-nums text-foreground">
                    {globalUsers[2].rank_points || 0}
                  </div>
                  <span className="text-label text-muted">Points</span>
                </div>
              </div>
            )}

            {/* List rows */}
            <div className="space-y-3">
              {activeTab === 'global' ? (
                (globalUsers.length >= 3 ? globalUsers.slice(3) : globalUsers).map((user, idx) => {
                  const actualRank = globalUsers.length >= 3 ? idx + 4 : idx + 1;
                  return (
                    <div
                      key={user.id}
                      className={`flex items-center justify-between gap-4 rounded-card border p-4 transition-colors sm:p-5 ${
                        actualRank === 1
                          ? 'border-accent-strong/50 bg-accent-soft'
                          : actualRank === 2
                            ? 'border-line-strong bg-surface'
                            : actualRank === 3
                              ? 'border-warning/40 bg-warning/10'
                              : 'border-line bg-surface hover:border-line-strong'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control border font-mono text-label font-semibold tabular-nums ${
                            actualRank === 1
                              ? 'border-accent-strong/50 bg-surface text-accent-strong'
                              : actualRank === 2
                                ? 'border-line-strong bg-surface-raised text-foreground'
                                : actualRank === 3
                                  ? 'border-warning/40 bg-surface text-warning'
                                  : 'border-line bg-background text-muted'
                          }`}
                        >
                          #{actualRank}
                        </div>
                        <div className="truncate text-body font-semibold text-foreground">
                          {user.display_name}
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end">
                        <span className="font-mono text-section font-semibold tabular-nums text-foreground">
                          {user.rank_points || 0}
                        </span>
                        <span className="text-label text-muted">Points</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                problemCompletions.map((comp, index) => (
                  <div
                    key={`${comp.user_id}-${index}`}
                    className={`flex flex-col justify-between gap-4 rounded-card border p-4 transition-colors sm:flex-row sm:items-center sm:p-5 ${
                      index === 0
                        ? 'border-accent-strong/50 bg-accent-soft'
                        : index === 1
                          ? 'border-line-strong bg-surface'
                          : index === 2
                            ? 'border-warning/40 bg-warning/10'
                            : 'border-line bg-surface hover:border-line-strong'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control border font-mono text-label font-semibold tabular-nums ${
                          index === 0
                            ? 'border-accent-strong/50 bg-surface text-accent-strong'
                            : index === 1
                              ? 'border-line-strong bg-surface-raised text-foreground'
                              : index === 2
                                ? 'border-warning/40 bg-surface text-warning'
                                : 'border-line bg-background text-muted'
                        }`}
                      >
                        #{index + 1}
                      </div>
                      <div className="truncate text-body font-semibold text-foreground">
                        {comp.profiles?.display_name || 'Unknown User'}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:justify-end sm:gap-6">
                      <div className="flex flex-col">
                        <span className="font-mono text-small font-semibold text-foreground">
                          {comp.solve_time_ms ? (comp.solve_time_ms / 1000).toFixed(1) + 's' : 'N/A'}
                        </span>
                        <span className="text-label text-muted">Time</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-small font-semibold text-accent-strong">
                          {comp.time_complexity || 'O(?)'} time
                        </span>
                        <span className="text-label text-muted">Complexity</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-small font-semibold text-success">
                          {comp.points_awarded || 0}
                        </span>
                        <span className="text-label text-muted">Score</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}
