// agent-notes: { ctx: "Home progress strip showing live streak, solved count and problem bank size", deps: ["@/lib/progress", "lucide-react", "@/components/ui/Card"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, Flame, Library } from 'lucide-react';
import { getDailyWorkoutState } from '@/lib/progress';
import { cardClasses } from '@/components/ui/Card';

interface HomeProgressHubProps {
  initialStreak: number;
  initialProblemsCompleted: number;
  totalBankProblems: number;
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
  totalBankProblems,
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
  const activeDays = Math.min(Math.max(streak, 0), 7);

  const stats = [
    {
      label: 'Day streak',
      value: streak,
      icon: Flame,
    },
    {
      label: 'Problems solved',
      value: problemsCompleted,
      icon: CheckCircle2,
    },
    {
      label: 'Problems in bank',
      value: totalBankProblems,
      icon: Library,
    },
  ];

  return (
    <div className={cardClasses({ className: 'flex h-full flex-col justify-between gap-4 p-5 sm:p-6' })}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-line bg-background text-accent-strong"
            >
              <Icon size={16} strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-mono text-label text-muted">{label}</p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-foreground">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
        <span className="font-mono text-label text-muted">Recent streak days</span>
        <div className="flex items-center gap-1.5" role="img" aria-label={`${activeDays} of the last 7 days active`}>
          {days.map((d, idx) => {
            const active = idx >= 7 - activeDays;
            return (
              <span
                key={idx}
                aria-hidden="true"
                title={d}
                className={`h-3 w-3 rounded-[3px] border ${
                  active
                    ? 'border-accent bg-accent'
                    : 'border-line bg-background'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
