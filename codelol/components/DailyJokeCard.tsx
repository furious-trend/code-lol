// agent-notes: { ctx: "Daily joke card displaying the automatically rotating Joke of the Day with no shuffle or copy buttons", deps: ["@/lib/jokes", "lucide-react", "@/components/ui/Card"], state: "active", last: "antigravity@2026-12-24" }
'use client';

import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import { getJokeOfTheDay } from '@/lib/jokes';
import { cardClasses } from '@/components/ui/Card';

interface DailyJokeCardProps {
  initialJoke: string;
}

export function DailyJokeCard({ initialJoke }: DailyJokeCardProps) {
  const [currentJoke, setCurrentJoke] = useState(initialJoke);

  useEffect(() => {
    setCurrentJoke(getJokeOfTheDay());
  }, []);

  return (
    <div className={cardClasses({ className: 'flex h-full flex-col justify-between gap-4 p-5 sm:p-6' })}>
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-label text-muted">
            <Quote size={14} strokeWidth={1.75} aria-hidden="true" />
            Joke of the Day
          </span>
        </div>

        <p className="text-body text-foreground">{currentJoke}</p>
      </div>
    </div>
  );
}
