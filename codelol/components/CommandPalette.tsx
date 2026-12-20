'use client';

// agent-notes: { ctx: "Command palette with canonical destinations, token styling and focus rings", deps: ["next/navigation", "lucide-react", "@/lib/navigation"], state: "active", last: "sato@2026-12-20" }
import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/navigation';

const LANGUAGE_ROUTES = [
  { label: 'Learn Python', group: 'Languages', href: '/learn?lang=python', keywords: 'python py learn' },
  { label: 'Learn JavaScript', group: 'Languages', href: '/learn?lang=javascript', keywords: 'javascript js learn' },
  { label: 'Learn TypeScript', group: 'Languages', href: '/learn?lang=typescript', keywords: 'typescript ts learn' },
  { label: 'Learn Rust', group: 'Languages', href: '/learn?lang=rust', keywords: 'rust rs learn' },
  { label: 'Learn C', group: 'Languages', href: '/learn?lang=c', keywords: 'c learn' },
  { label: 'Learn C++', group: 'Languages', href: '/learn?lang=cpp', keywords: 'cpp c++ learn' },
  { label: 'Learn Java', group: 'Languages', href: '/learn?lang=java', keywords: 'java learn' },
  { label: 'Learn SQL', group: 'Languages', href: '/learn?lang=sql', keywords: 'sql database learn' },
];

const CANONICAL_KEYWORDS: Record<string, string> = {
  '/': 'home start',
  '/learn': 'learn lessons library',
  '/problems': 'problems dsa algorithms sql arena',
  '/battle': 'battle multiplayer duel arena',
  '/leaderboard': 'leaderboard ranks leaderboard',
  '/playground': 'playground sandbox editor',
};

const QUICK_ROUTES = [
  ...LANGUAGE_ROUTES,
  ...NAV_ITEMS.map((item) => ({
    label: item.label,
    group: 'Destinations',
    href: item.href,
    keywords: CANONICAL_KEYWORDS[item.href] ?? item.label.toLowerCase(),
  })),
  { label: 'Practice', group: 'Destinations', href: '/practice', keywords: 'practice templates review' },
  { label: 'Quiz', group: 'Destinations', href: '/quiz', keywords: 'quiz questions test' },
  { label: 'Lessons library', group: 'Destinations', href: '/lessons', keywords: 'lessons library topics' },
  { label: 'Settings', group: 'Account', href: '/settings', keywords: 'settings profile humor account' },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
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
        : trigger
      )?.focus();
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_ROUTES;
    return QUICK_ROUTES.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [query]);

  const handleSelect = (href: string) => {
    setOpen(false);
    setQuery('');
    router.push(href);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="focus-ring hidden min-h-10 items-center gap-2 rounded-control border border-line bg-surface px-2.5 py-1.5 text-small text-muted transition-colors hover:border-line-strong hover:bg-surface-raised hover:text-foreground lg:inline-flex"
        aria-label="Quick search"
      >
        <Search size={13} strokeWidth={1.75} aria-hidden="true" />
        <span>Jump</span>
        <kbd className="rounded-md border border-line bg-background px-1.5 py-0.5 font-mono text-label text-muted">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            className="w-full max-w-lg overflow-hidden rounded-card border border-line-strong bg-surface shadow-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
              <Search size={16} strokeWidth={1.75} className="text-muted" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a language, Problems, or workspace"
                aria-label="Search destinations"
                className="focus-ring flex-1 rounded-control bg-transparent px-1 text-sm text-foreground placeholder:text-faint"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="focus-ring rounded-control p-2 text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
                aria-label="Close search"
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-72 space-y-1 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-3 py-6 text-center text-small text-muted" role="status">
                  No matching destinations. Try a language, Problems, or Playground.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={`${item.group}-${item.href}-${item.label}`}
                    type="button"
                    onClick={() => handleSelect(item.href)}
                    className="focus-ring flex min-h-11 w-full items-center justify-between gap-3 rounded-control px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-surface-raised"
                  >
                    <span>{item.label}</span>
                    <span className="shrink-0 font-mono text-label text-muted">{item.group}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
