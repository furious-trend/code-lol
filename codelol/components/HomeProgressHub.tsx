// agent-notes: { ctx: "Home page Progress Hub showing live Day Streak and Problems Completed count", deps: ["@/lib/progress"], state: "active", last: "antigravity@2026-12-10" }
'use client';

import { useState, useEffect } from 'react';
import { getDailyWorkoutState } from '@/lib/progress';

interface HomeProgressHubProps {
  initialStreak: number;
  initialProblemsCompleted: number;
}

function getLocalSolvedCount(): number {
  if (typeof window === 'undefined') return 0;
  const solved = new Set<string>();
  const keys = ['codelol_arena_solved', 'completedProblems', 'completedProblems_python'];
  for (const key of keys) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          for (const id of arr) solved.add(String(id));
        }
      }
    } catch {}
  }
  return solved.size;
}

export function HomeProgressHub({
  initialStreak,
  initialProblemsCompleted,
}: HomeProgressHubProps) {
  const [streak, setStreak] = useState(initialStreak);
  const [problemsCompleted, setProblemsCompleted] = useState(initialProblemsCompleted);

  useEffect(() => {
    const sync = () => {
      const daily = getDailyWorkoutState();
      if (daily.streak > initialStreak) {
        setStreak(daily.streak);
      }
      const localCount = getLocalSolvedCount();
      setProblemsCompleted(Math.max(initialProblemsCompleted, localCount));
    };

    sync();
    window.addEventListener('storage', sync);
    window.addEventListener('codelol-progress-update', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('codelol-progress-update', sync);
    };
  }, [initialStreak, initialProblemsCompleted]);

  return (
    <div className="bg-zinc-900/90 border border-zinc-800/90 rounded-3xl p-6 sm:p-8 shadow-xl col-span-1 md:col-span-2 relative overflow-hidden backdrop-blur-xl group hover:border-zinc-700 transition-all">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400"></div>
      <div className="h-full flex flex-col justify-center gap-6">
        <div className="flex items-center justify-between">
          <h3 className="text-blue-400 font-extrabold uppercase tracking-widest text-xs flex items-center gap-1.5">
            <span>📊</span> Your Progress Hub
          </h3>
          <span className="text-xs text-zinc-500 font-mono">Synced live</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-950/80 rounded-2xl p-6 flex flex-col items-center justify-center border border-zinc-800 relative group overflow-hidden shadow-inner">
            <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-orange-400 to-red-500 z-10">
              {streak}
            </span>
            <span className="text-zinc-400 font-medium mt-2 z-10 flex items-center gap-1">
              Day Streak {streak > 0 && <span className="animate-pulse">🔥</span>}
            </span>
          </div>
          <div className="bg-zinc-950/80 rounded-2xl p-6 flex flex-col items-center justify-center border border-zinc-800 shadow-inner">
            <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-emerald-500">
              {problemsCompleted}
            </span>
            <span className="text-zinc-400 font-medium mt-2 text-center">Problems Completed 🏆</span>
          </div>
        </div>
      </div>
    </div>
  );
}
