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
      if (daily.lastDate) {
        setStreak(daily.streak);
      } else if (daily.streak > initialStreak) {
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

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="sm:col-span-1 lg:col-span-2 bg-[#13151a] border border-white/[0.08] hover:border-[#a855f7]/35 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-[#a1a6b3]">Day streak</span>
          <div className="text-3xl font-semibold text-[#f59e0b] tabular-nums tracking-tight mt-1">
            {streak}
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs font-medium text-[#a1a6b3]">Completed</span>
          <div className="text-3xl font-semibold text-[#22c55e] tabular-nums tracking-tight mt-1">
            {problemsCompleted}
          </div>
        </div>
      </div>

      {/* 7-day mini activity squares */}
      <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-white/[0.08]">
        <span className="text-[11px] font-mono text-[#6c7280]">7d activity</span>
        <div className="flex items-center gap-1.5">
          {days.map((d, idx) => {
            const active = streak > 0 && idx >= Math.max(0, 7 - Math.min(streak, 7));
            return (
              <span
                key={idx}
                title={d}
                className={`w-3.5 h-3.5 rounded-[4px] border ${
                  active
                    ? 'bg-[#a855f7] border-[#a855f7]'
                    : 'bg-[#0e1014] border-white/[0.08]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
