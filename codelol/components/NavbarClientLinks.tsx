// agent-notes: { ctx: "Minimalist client navigation links with magnetic hover underlines", deps: ["next/link", "next/navigation", "framer-motion"], state: active, last: "antigravity@2026-12-18" }
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { CommandPalette } from './CommandPalette';
import { MobileBottomNav } from './MobileBottomNav';

interface NavLinkItem {
  name: string;
  path: string;
}

interface NavbarClientLinksProps {
  navLinks: NavLinkItem[];
  activeLang?: string;
}

export function NavbarClientLinks({ navLinks, activeLang }: NavbarClientLinksProps) {
  const pathname = usePathname();

  const getLocalizedPath = (basePath: string) => {
    if (activeLang && basePath === '/learn') {
      return `${basePath}?lang=${activeLang}`;
    }
    return basePath;
  };

  const isLinkActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <>
      <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-medium">
        {navLinks.map((link) => {
          const active = isLinkActive(link.path);
          return (
            <Link
              key={link.name}
              href={getLocalizedPath(link.path)}
              className={`group relative px-2.5 xl:px-3 py-1.5 rounded-full transition-colors text-xs xl:text-sm font-semibold whitespace-nowrap ${
                active
                  ? 'text-[#0D0D0D] bg-[#C8FF00] border border-[#0D0D0D]'
                  : 'text-[#52525B] hover:text-[#0D0D0D]'
              }`}
            >
              <span>{link.name}</span>
              {!active && (
                <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-[#2D5BFF] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
              )}
              {active && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="sr-only"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
        <CommandPalette />
      </div>

      <MobileBottomNav />
    </>
  );
}
