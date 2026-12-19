// agent-notes: { ctx: "Learn workspace header with library language, humor, progress and cross-links", deps: ["next/link", "lucide-react", "@/lib/humorLanguages"], state: "active", last: "sato@2026-12-20" }
'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, Code2, Menu, Sparkles } from 'lucide-react';
import { HUMOR_LANGUAGES, normalizeHumorPreference } from '@/lib/humorLanguages';
import type { HumorPreference } from '@/lib/python/types';

export const LIBRARY_LANGUAGES = [
  { id: 'python', label: 'Python', monogram: 'Py' },
  { id: 'javascript', label: 'JavaScript', monogram: 'JS' },
  { id: 'typescript', label: 'TypeScript', monogram: 'TS' },
  { id: 'c', label: 'C', monogram: 'C' },
  { id: 'cpp', label: 'C++', monogram: 'C++' },
  { id: 'java', label: 'Java', monogram: 'Jv' },
  { id: 'rust', label: 'Rust', monogram: 'Rs' },
  { id: 'sql', label: 'SQL', monogram: 'SQL' },
] as const;

interface LibraryHeaderProps {
  activeLanguage: string;
  onLanguageChange: (lang: string) => void;
  humorPref: HumorPreference;
  onHumorPrefChange: (pref: HumorPreference) => void;
  completedCount: number;
  totalCount: number;
  onToggleMobileSidebar: () => void;
  className?: string;
}

const SELECT_CLASSES =
  'focus-ring min-h-11 rounded-control border border-line bg-background px-3 py-1.5 text-small font-medium text-foreground sm:min-h-9';

const SHORTCUT_CLASSES =
  'focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-control px-2.5 text-small font-medium text-muted transition-colors hover:bg-surface-raised hover:text-foreground sm:min-h-9';

export function LibraryHeader({
  activeLanguage,
  onLanguageChange,
  humorPref,
  onHumorPrefChange,
  completedCount,
  totalCount,
  onToggleMobileSidebar,
  className = '',
}: LibraryHeaderProps) {
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const currentLang = LIBRARY_LANGUAGES.find((l) => l.id === activeLanguage) || LIBRARY_LANGUAGES[0];

  return (
    <header className={`flex flex-col gap-3 border-b border-line pb-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-control border border-line bg-surface px-3 text-small font-medium text-foreground transition-colors hover:bg-surface-raised lg:hidden"
            aria-label="Toggle library menu"
          >
            <Menu size={16} aria-hidden="true" />
            <span>Index</span>
          </button>
          <h1 className="font-display text-section font-semibold text-foreground">Learn</h1>
          <span className="hidden font-mono text-label text-muted sm:inline">Library workspace</span>
        </div>

        <nav aria-label="Learn shortcuts" className="flex flex-wrap items-center gap-1">
          <Link href="/practice" className={SHORTCUT_CLASSES}>
            <Code2 size={15} aria-hidden="true" />
            <span>Practice</span>
          </Link>
          <Link href="/lessons" className={SHORTCUT_CLASSES}>
            <BookOpen size={15} aria-hidden="true" />
            <span>Library</span>
          </Link>
          <Link href="/quiz" className={SHORTCUT_CLASSES}>
            <Sparkles size={15} aria-hidden="true" />
            <span>Quiz</span>
          </Link>
        </nav>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex h-7 min-w-7 items-center justify-center rounded-control border border-line bg-surface-raised px-1.5 font-mono text-label font-medium text-accent-strong"
          >
            {currentLang.monogram}
          </span>
          <select
            aria-label="Library language"
            value={activeLanguage}
            onChange={(e) => onLanguageChange(e.target.value)}
            className={`${SELECT_CLASSES} cursor-pointer`}
          >
            {LIBRARY_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        <select
          aria-label="Explanation and humor language"
          value={humorPref}
          onChange={(e) => onHumorPrefChange(normalizeHumorPreference(e.target.value))}
          className={`${SELECT_CLASSES} max-w-[160px] cursor-pointer truncate sm:max-w-none`}
        >
          {HUMOR_LANGUAGES.map((lang) => (
            <option key={lang.id} value={lang.id}>
              {lang.nativeLabel}
            </option>
          ))}
        </select>

        <div className="ml-auto flex items-center gap-2 rounded-control border border-line bg-surface px-3 py-1.5 text-label text-muted">
          <BookOpen size={14} className="text-accent-strong" aria-hidden="true" />
          <span>
            {completedCount}/{totalCount} <span className="font-medium text-success">{percent}%</span>
          </span>
        </div>
      </div>
    </header>
  );
}
