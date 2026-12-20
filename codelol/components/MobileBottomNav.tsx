'use client';

// agent-notes: { ctx: "Mobile bottom navigation with More sheet for secondary destinations", deps: ["next/link", "next/navigation", "lucide-react", "@/lib/navigation"], state: "active", last: "sato@2026-12-20" }
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Code2,
  Home,
  ListChecks,
  LogIn,
  MoreHorizontal,
  Settings,
  Swords,
  Terminal,
  Trophy,
  X,
  type LucideIcon,
} from 'lucide-react';
import { isImmersiveRoute, isNavActive, MOBILE_PRIMARY_HREFS, MORE_NAV_ITEMS, NAV_ITEMS } from '@/lib/navigation';

const ICONS: Record<string, LucideIcon> = {
  Home,
  BookOpen,
  Code2,
  Swords,
  Trophy,
  Terminal,
  Settings,
};

const MORE_ICONS: Record<string, LucideIcon> = {
  '/playground': Terminal,
  '/leaderboard': Trophy,
  '/quiz': ListChecks,
  '/practice': Code2,
  '/lessons': BookOpen,
  '/settings': Settings,
};

const TABS = MOBILE_PRIMARY_HREFS.map((href) => {
  const item = NAV_ITEMS.find((nav) => nav.href === href)!;
  return {
    ...item,
    Icon: ICONS[item.icon] ?? Home,
  };
});

const MORE_LINKS = [
  ...MORE_NAV_ITEMS.map((item) => ({
    ...item,
    Icon: MORE_ICONS[item.href] ?? ICONS[item.icon] ?? Home,
  })),
  { href: '/lessons', label: 'Lessons library', icon: 'BookOpen' as const, Icon: BookOpen },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moreOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
        triggerRef.current?.focus();
      }
      if (event.key === 'Tab') {
        const focusable = sheetRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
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
    const firstLink = sheetRef.current?.querySelector<HTMLElement>('a[href]');
    firstLink?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [moreOpen]);

  if (isImmersiveRoute(pathname)) return null;

  const moreActive =
    MORE_LINKS.some((item) => isNavActive(pathname, item.href)) || pathname?.startsWith('/quiz');

  const closeSheet = () => {
    setMoreOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <div className="grid grid-cols-5">
          {TABS.map(({ href, label, Icon }) => {
            const active = isNavActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`focus-ring flex min-h-[56px] flex-col items-center justify-center gap-1 text-label font-medium transition-colors ${
                  active ? 'text-accent-strong' : 'text-muted hover:text-foreground'
                }`}
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={moreOpen}
            className={`focus-ring flex min-h-[56px] flex-col items-center justify-center gap-1 text-label font-medium transition-colors ${
              moreActive ? 'text-accent-strong' : 'text-muted hover:text-foreground'
            }`}
          >
            <MoreHorizontal size={18} strokeWidth={1.75} aria-hidden="true" />
            <span>More</span>
          </button>
        </div>
      </nav>

      {moreOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/60"
            onClick={closeSheet}
          />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="More destinations"
            className="absolute inset-x-0 bottom-0 rounded-t-panel border-t border-line bg-surface p-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] shadow-pop"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-display text-section font-semibold text-foreground">More</p>
              <button
                type="button"
                onClick={closeSheet}
                aria-label="Close menu"
                className="focus-ring inline-flex min-h-11 min-w-11 items-center justify-center rounded-control p-2 text-muted hover:bg-surface-raised hover:text-foreground"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <ul className="grid grid-cols-2 gap-2">
              {MORE_LINKS.map(({ href, label, Icon }) => {
                const active = isNavActive(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={closeSheet}
                      aria-current={active ? 'page' : undefined}
                      className={`focus-ring flex min-h-11 items-center gap-2 rounded-control border px-3 py-2 text-sm transition-colors ${
                        active
                          ? 'border-accent-strong/50 bg-accent-soft text-accent-strong'
                          : 'border-line bg-background text-foreground hover:border-line-strong hover:bg-surface-raised'
                      }`}
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>{label}</span>
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/login"
                  onClick={closeSheet}
                  className="focus-ring flex min-h-11 items-center gap-2 rounded-control border border-line bg-background px-3 py-2 text-sm text-foreground transition-colors hover:border-line-strong hover:bg-surface-raised"
                >
                  <LogIn size={16} aria-hidden="true" />
                  <span>Log in</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
