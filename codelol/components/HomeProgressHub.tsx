// agent-notes: { ctx: "Home page Progress Hub in IMAX Noir smoked-glass style", deps: ["@/lib/progress"], state: "active", last: "antigravity@2026-12-18" }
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
    <div className="sm:col-span-1 lg:col-span-2 smoked-glass hover:border-[#E5B84B]/35 rounded-3xl p-6 flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="credit-label">Day streak</span>
          <div className="font-display text-4xl font-extrabold text-[#E5B84B] tabular-nums tracking-tight mt-1">
            {streak}
          </div>
        </div>
        <div className="text-right">
          <span className="credit-label">Completed</span>
          <div className="font-display text-4xl font-extrabold text-[#F5F2EB] tabular-nums tracking-tight mt-1">
            {problemsCompleted}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1.5 pt-3 border-t border-white/[0.08]">
        <span className="text-[11px] font-mono text-[#8E8E93]">7d activity</span>
        <div className="flex items-center gap-1.5">
          {days.map((d, idx) => {
            const active = streak > 0 && idx >= Math.max(0, 7 - Math.min(streak, 7));
            return (
              <span
                key={idx}
                title={d}
                className={`w-3.5 h-3.5 rounded-[4px] border ${
                  active
                    ? 'bg-[#E5B84B] border-[#E5B84B] shadow-[0_0_8px_rgba(229,184,75,0.4)]'
                    : 'bg-white/[0.03] border-white/[0.08]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
