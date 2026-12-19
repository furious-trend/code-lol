// agent-notes: { ctx: "Resume learning banner reading last visited topic or problem from localStorage", deps: ["lucide-react", "next/link"], state: "active", last: "sato@2026-12-20" }
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

interface LastVisitedItem {
  id: string;
  title: string;
  chapter?: string;
  language: string;
  url: string;
}

export function ResumeLearningBanner() {
  const [lastItem, setLastItem] = useState<LastVisitedItem | null>(null);

  useEffect(() => {
    try {
      const savedTopic = localStorage.getItem('codelol_last_visited_topic');
      if (savedTopic) {
        const parsed = JSON.parse(savedTopic);
        if (parsed && parsed.url && parsed.title) {
          setLastItem(parsed);
          return;
        }
      }
      const savedProblem = localStorage.getItem('codelol_last_visited_problem');
      if (savedProblem) {
        const parsed = JSON.parse(savedProblem);
        if (parsed && parsed.url && parsed.title) {
          setLastItem(parsed);
        }
      }
    } catch {}
  }, []);

  if (!lastItem) return null;

  return (
    <div className="mx-auto w-full max-w-2xl px-2">
      <Link
        href={lastItem.url}
        className="focus-ring group flex items-center justify-between gap-3 rounded-card border border-line bg-surface px-4 py-3 text-foreground shadow-card transition-colors hover:border-line-strong hover:bg-surface-raised"
        aria-label={`Resume learning: ${lastItem.title}`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-line bg-background text-accent-strong">
            <Sparkles size={16} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="min-w-0 text-left">
            <div className="flex items-center gap-1.5 font-mono text-label text-muted">
              <span>Continue where you left off</span>
              <span aria-hidden="true">·</span>
              <span className="text-foreground">{lastItem.language}</span>
            </div>
            <div className="truncate text-small font-semibold text-foreground">
              {lastItem.title}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-small font-medium text-accent-strong">
          <span className="hidden sm:inline">Resume</span>
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </div>
      </Link>
    </div>
  );
}
