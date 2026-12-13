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
  try {
    const raw = localStorage.getItem('codelol_arena_solved');
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        for (const id of arr) solved.add(String(id));
      }
    }
  } catch {}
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
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 col-span-1 md:col-span-2">
      <div className="bg-[#13151a] border border-white/[0.08] rounded-xl p-6 flex flex-col justify-between">
        <span className="text-xs font-medium text-[#a1a6b3]">Day streak</span>
        <span className="text-4xl font-semibold text-[#f4f4f6] tabular-nums tracking-tight mt-3 mb-1">
          {streak}
        </span>
        <span className="text-xs font-mono text-[#6c7280]">
          {streak > 0 ? 'Active today' : 'Start today'}
        </span>
      </div>

      <div className="bg-[#13151a] border border-white/[0.08] rounded-xl p-6 flex flex-col justify-between">
        <span className="text-xs font-medium text-[#a1a6b3]">Problems completed</span>
        <span className="text-4xl font-semibold text-[#f4f4f6] tabular-nums tracking-tight mt-3 mb-1">
          {problemsCompleted}
        </span>
        <span className="text-xs font-mono text-[#6c7280]">Across 8 languages</span>
      </div>
    </div>
  );
}
