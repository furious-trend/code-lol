'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Code2, Swords, Trophy } from 'lucide-react';

const MOBILE_TABS = [
  { name: 'Home', path: '/', Icon: Home },
  { name: 'Learn', path: '/learn', Icon: BookOpen },
  { name: 'Problems', path: '/problems', Icon: Code2 },
  { name: 'Battle', path: '/battle', Icon: Swords },
  { name: 'Ranks', path: '/leaderboard', Icon: Trophy },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();
  if (pathname === '/login') return null;

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-[#0D0D0D]/12 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5">
        {MOBILE_TABS.map(({ name, path, Icon }) => {
          const active = path === '/' ? pathname === '/' : pathname.startsWith(path);
          return (
            <Link
              key={name}
              href={path}
              className={`min-h-[56px] flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
                active ? 'text-[#2D5BFF]' : 'text-[#52525B] hover:text-[#0D0D0D]'
              }`}
            >
              <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>{name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
