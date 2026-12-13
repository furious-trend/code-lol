'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';

const QUICK_ROUTES = [
  { label: 'Learn Python', group: 'Languages', href: '/learn?lang=python', keywords: 'python py learn' },
  { label: 'Learn JavaScript', group: 'Languages', href: '/learn?lang=javascript', keywords: 'javascript js learn' },
  { label: 'Learn TypeScript', group: 'Languages', href: '/learn?lang=typescript', keywords: 'typescript ts learn' },
  { label: 'Learn Rust', group: 'Languages', href: '/learn?lang=rust', keywords: 'rust rs learn' },
  { label: 'Learn C', group: 'Languages', href: '/learn?lang=c', keywords: 'c learn' },
  { label: 'Learn C++', group: 'Languages', href: '/learn?lang=cpp', keywords: 'cpp c++ learn' },
  { label: 'Learn Java', group: 'Languages', href: '/learn?lang=java', keywords: 'java learn' },
  { label: 'Learn SQL', group: 'Languages', href: '/learn?lang=sql', keywords: 'sql database learn' },
  { label: 'Practice Templates', group: 'Workspaces', href: '/practice', keywords: 'practice templates' },
  { label: 'DSA & SQL Problems', group: 'Workspaces', href: '/problems', keywords: 'problems dsa algorithms' },
  { label: 'Battle Arena', group: 'Workspaces', href: '/battle', keywords: 'battle multiplayer 1v1' },
  { label: 'Leaderboard', group: 'Workspaces', href: '/leaderboard', keywords: 'ranks leaderboard' },
  { label: 'Playground', group: 'Workspaces', href: '/playground', keywords: 'playground sandbox' },
  { label: 'Friends', group: 'Workspaces', href: '/friends', keywords: 'friends social' },
  { label: 'Settings', group: 'Account', href: '/settings', keywords: 'settings profile humor' },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
        type="button"
        onClick={() => setOpen(true)}
        className="hidden lg:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#13151a] hover:bg-[#191c23] border border-white/[0.08] text-xs text-[#a1a6b3] hover:text-[#f4f4f6] transition-colors cursor-pointer"
        aria-label="Quick search"
      >
        <Search size={13} strokeWidth={1.75} aria-hidden="true" />
        <span>Jump</span>
        <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#0c0d10] border border-white/10 text-[#6c7280]">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#13151a] border border-white/[0.14] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-white/[0.08]">
              <Search size={16} strokeWidth={1.75} className="text-[#a1a6b3]" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to language, problems, or workspace"
                className="flex-1 bg-transparent text-sm text-[#f4f4f6] placeholder:text-[#6c7280] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[#a1a6b3] hover:text-[#f4f4f6] p-1"
                aria-label="Close search"
              >
                <X size={16} strokeWidth={1.75} />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-[#6c7280]">No matching destinations</div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleSelect(item.href)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-[#f4f4f6] hover:bg-[#191c23] transition-colors text-left cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] font-mono text-[#6c7280]">{item.group}</span>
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
