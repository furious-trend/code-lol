// agent-notes: { ctx: "Learn workspace sidebar with topic search, chapter tree and learned state", deps: ["lucide-react", "@/lib/lessons/unifiedTopics"], state: "active", last: "sato@2026-12-20" }
'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { UnifiedTopic } from '@/lib/lessons/unifiedTopics';
import { Search, X, CheckCircle2, ChevronDown, ChevronRight, BookOpen } from 'lucide-react';

interface LibrarySidebarProps {
  language: string;
  topics: UnifiedTopic[];
  activeTopicId: string;
  onSelectTopic: (topicId: string) => void;
  learnedTopicIds: Set<string>;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  className?: string;
}

const languageTitles: Record<string, { title: string; monogram: string }> = {
  python: { title: 'Python library', monogram: 'Py' },
  javascript: { title: 'JavaScript library', monogram: 'JS' },
  typescript: { title: 'TypeScript library', monogram: 'TS' },
  c: { title: 'C library', monogram: 'C' },
  cpp: { title: 'C++ library', monogram: 'C++' },
  java: { title: 'Java library', monogram: 'Jv' },
  rust: { title: 'Rust library', monogram: 'Rs' },
  sql: { title: 'SQL library', monogram: 'SQL' },
};

export function LibrarySidebar({
  language,
  topics,
  activeTopicId,
  onSelectTopic,
  learnedTopicIds,
  isOpenMobile = false,
  onCloseMobile,
  className = '',
}: LibrarySidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});
  const asideRef = useRef<HTMLElement>(null);
  const onCloseRef = useRef(onCloseMobile);

  useEffect(() => {
    onCloseRef.current = onCloseMobile;
  }, [onCloseMobile]);

  useEffect(() => {
    if (!isOpenMobile) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const node = asideRef.current;
    const focusable = node?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])');
    focusable?.[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current?.();
        return;
      }
      if (event.key === 'Tab') {
        const items = node?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])');
        if (!items || items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      (previouslyFocused && document.contains(previouslyFocused)
        ? previouslyFocused
        : document.querySelector<HTMLElement>('[aria-label="Toggle library menu"]')
      )?.focus();
    };
  }, [isOpenMobile]);

  const langInfo = languageTitles[language.toLowerCase()] || {
    title: `${language.toUpperCase()} library`,
    monogram: language.slice(0, 2).toUpperCase(),
  };

  const filteredTopics = useMemo(() => {
    if (!searchQuery.trim()) return topics;
    const query = searchQuery.toLowerCase();
    return topics.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.chapter.toLowerCase().includes(query) ||
        t.tier.toLowerCase().includes(query)
    );
  }, [topics, searchQuery]);

  const groupedChapters = useMemo(() => {
    const map = new Map<string, { title: string; tier: string; topics: UnifiedTopic[] }>();
    filteredTopics.forEach((topic) => {
      if (!map.has(topic.chapter)) {
        map.set(topic.chapter, {
          title: topic.chapter,
          tier: topic.tier,
          topics: [],
        });
      }
      map.get(topic.chapter)!.topics.push(topic);
    });
    return Array.from(map.values());
  }, [filteredTopics]);

  const toggleChapter = (chapterTitle: string) => {
    setCollapsedChapters((prev) => ({
      ...prev,
      [chapterTitle]: !prev[chapterTitle],
    }));
  };

  return (
    <>
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => onCloseMobile?.()}
          aria-hidden="true"
        />
      )}
      <aside
      ref={asideRef}
      role={isOpenMobile ? 'dialog' : undefined}
      aria-modal={isOpenMobile ? 'true' : undefined}
      aria-label="Library topics"
      className={`
        h-[calc(100dvh-4rem)] w-72 shrink-0 flex-col border-r border-line bg-surface transition-colors duration-200 sm:w-80
        sticky top-16 z-30
        ${isOpenMobile ? 'fixed bottom-0 left-0 top-16 z-50 flex shadow-pop' : 'hidden lg:flex'}
        ${className}
      `}
    >
      {/* Sidebar Header */}
      <div className="border-b border-line bg-background/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-7 min-w-7 items-center justify-center rounded-control border border-line bg-surface-raised px-1.5 font-mono text-label font-medium text-accent-strong"
            >
              {langInfo.monogram}
            </span>
            <span className="truncate font-display text-base font-semibold text-foreground">{langInfo.title}</span>
          </div>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="focus-ring inline-flex min-h-11 min-w-11 items-center justify-center rounded-control text-muted transition-colors hover:bg-surface-raised hover:text-foreground lg:hidden"
              aria-label="Close navigation"
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter library topics..."
            aria-label="Filter library topics"
            className="focus-ring w-full rounded-control border border-line bg-background py-2 pl-9 pr-9 text-small text-foreground placeholder:text-faint"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="focus-ring absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-control text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
              aria-label="Clear filter"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Chapters & Topics List */}
      <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto px-2.5 py-3 text-small">
        {groupedChapters.length === 0 ? (
          <div className="px-3 py-6 text-center text-small text-muted">
            No topics match &ldquo;{searchQuery}&rdquo;
          </div>
        ) : (
          groupedChapters.map((chapter) => {
            const isCollapsed = collapsedChapters[chapter.title] && !searchQuery;
            return (
              <div key={chapter.title} className="space-y-1">
                <button
                  type="button"
                  onClick={() => toggleChapter(chapter.title)}
                  aria-expanded={!isCollapsed}
                  className="focus-ring group flex min-h-11 w-full items-center justify-between rounded-control px-2 py-1.5 text-left text-label font-medium text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
                >
                  <span className="truncate pr-2">{chapter.title}</span>
                  <span className="shrink-0 text-muted transition-colors group-hover:text-foreground">
                    {isCollapsed ? (
                      <ChevronRight size={14} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={14} aria-hidden="true" />
                    )}
                  </span>
                </button>

                {!isCollapsed && (
                  <ul className="space-y-0.5 pl-1">
                    {chapter.topics.map((topic) => {
                      const isActive = topic.id === activeTopicId;
                      const isLearned = learnedTopicIds.has(topic.id);

                      return (
                        <li key={topic.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectTopic(topic.id);
                              onCloseMobile?.();
                            }}
                            aria-current={isActive ? 'page' : undefined}
                            className={`
                              focus-ring flex min-h-11 w-full items-center justify-between gap-2 rounded-control px-2.5 py-1.5 text-left text-small transition-colors
                              ${
                                isActive
                                  ? 'bg-accent-soft font-semibold text-accent-strong'
                                  : 'text-muted hover:bg-surface-raised hover:text-foreground'
                              }
                            `}
                          >
                            <span className="truncate">{topic.title}</span>

                            {isLearned && (
                              <span
                                data-testid={`learned-${topic.id}`}
                                className="ml-1.5 shrink-0 text-success"
                                title="Completed"
                              >
                                <CheckCircle2 size={14} aria-hidden="true" />
                                <span className="sr-only">Completed</span>
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer Stats */}
      <div className="flex items-center justify-between border-t border-line bg-background/60 p-3 text-label text-muted">
        <span className="flex items-center gap-1.5">
          <BookOpen size={14} className="text-accent-strong" aria-hidden="true" />
          <span>{topics.length} topics</span>
        </span>
        <span className="font-medium text-success">{learnedTopicIds.size} completed</span>
      </div>
    </aside>
    </>
  );
}
