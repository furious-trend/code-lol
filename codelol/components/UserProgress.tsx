// agent-notes: { ctx: "Navbar daily workout streak indicator based on programs and learning activity (not XP)", deps: ["@/lib/progress", "lucide-react"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';
import { getDailyWorkoutState } from '@/lib/progress';

export function UserProgress() {
  const [streak, setStreak] = useState(0);
  const [todayPrograms, setTodayPrograms] = useState(0);
  const [todayLearning, setTodayLearning] = useState(0);

  useEffect(() => {
    const syncProgress = () => {
      const state = getDailyWorkoutState();
      setStreak(state.streak);
      setTodayPrograms(state.todayPrograms);
      setTodayLearning(state.todayLearning);
    };

    syncProgress();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') syncProgress();
    };

    window.addEventListener('storage', syncProgress);
    window.addEventListener('codelol-progress-update', syncProgress);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('storage', syncProgress);
      window.removeEventListener('codelol-progress-update', syncProgress);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const totalToday = todayPrograms + todayLearning;

  return (
    <div
      className="hidden items-center gap-2 rounded-control border border-line bg-surface px-3 py-1 sm:flex"
      title={`Daily Workout Streak: ${streak} day(s) • Today: ${todayPrograms} program(s), ${todayLearning} learning`}
    >
      <div className="flex items-center gap-1 font-mono text-label font-semibold text-warning">
        <Flame size={13} aria-hidden="true" />
        <span>{streak}d Streak</span>
      </div>
      <span className="h-3 w-px bg-line" aria-hidden="true" />
      <div className="text-label font-medium text-muted">
        {totalToday > 0 ? (
          <span className="text-success">{totalToday} today</span>
        ) : (
          <span>Workout today</span>
        )}
      </div>
    </div>
  );
}
