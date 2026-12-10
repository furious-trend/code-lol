// agent-notes: { ctx: "Navbar daily workout streak indicator based on programs and learning activity (not XP)", deps: ["@/lib/progress"], state: "active", last: "antigravity@2026-12-10" }
'use client';

import { useState, useEffect } from 'react';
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

    window.addEventListener('storage', syncProgress);
    window.addEventListener('codelol-progress-update', syncProgress);

    const interval = setInterval(syncProgress, 2000);

    return () => {
      window.removeEventListener('storage', syncProgress);
      window.removeEventListener('codelol-progress-update', syncProgress);
      clearInterval(interval);
    };
  }, []);

  const totalToday = todayPrograms + todayLearning;

  return (
    <div
      className="hidden sm:flex items-center gap-2.5 bg-zinc-900 border border-zinc-800 rounded-full py-1 px-3"
      title={`Daily Workout Streak: ${streak} day(s) • Today: ${todayPrograms} program(s), ${todayLearning} learning`}
    >
      <div className="flex items-center gap-1 text-amber-400 font-bold text-xs">
        <span>🔥</span>
        <span>{streak}d Streak</span>
      </div>
      <span className="text-zinc-700 text-xs">|</span>
      <div className="text-[11px] font-semibold text-zinc-400">
        {totalToday > 0 ? (
          <span className="text-emerald-400">{totalToday} today</span>
        ) : (
          <span>Workout today</span>
        )}
      </div>
    </div>
  );
}
