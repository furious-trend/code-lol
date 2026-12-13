// agent-notes: { ctx: "Dynamic resume learning banner rendering last-visited topic or problem from localStorage", deps: ["lucide-react", "next/link"], state: active, last: "antigravity@2026-11-24" }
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
    <div className="w-full max-w-2xl mx-auto px-2 animate-in fade-in slide-in-from-top-3 duration-500">
      <Link
        href={lastItem.url}
        className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#13151a] border border-white/[0.10] hover:border-[#a3e635]/50 hover:bg-[#191c23] text-[#f4f4f6] transition-colors cursor-pointer"
        aria-label={`Resume learning: ${lastItem.title}`}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-[#191c23] border border-white/[0.10] flex items-center justify-center text-[#a3e635] shrink-0">
            <Sparkles size={16} strokeWidth={1.5} className="text-[#a3e635]" />
          </div>
          <div className="text-left truncate">
            <div className="text-[11px] font-mono text-[#a1a6b3] flex items-center gap-1.5">
              <span>Continue where you left off</span>
              <span className="text-[#6c7280]">·</span>
              <span className="text-[#f4f4f6] font-medium">{lastItem.language.toUpperCase()}</span>
            </div>
            <div className="text-sm font-semibold text-[#f4f4f6] truncate">
              {lastItem.title}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#a3e635] shrink-0">
          <span className="hidden sm:inline">Resume</span>
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </div>
      </Link>
    </div>
  );
}
