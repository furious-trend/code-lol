'use client';

// agent-notes: { ctx: "Desktop nav links with aria-current and mobile bottom nav mount", deps: ["next/link", "next/navigation", "framer-motion", "./CommandPalette", "./MobileBottomNav"], state: "active", last: "sato@2026-12-20" }
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { CommandPalette } from './CommandPalette';
import { MobileBottomNav } from './MobileBottomNav';
import { isNavActive } from '@/lib/navigation';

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

  return (
    <>
      {/* Desktop navigation (lg+ only so narrower windows never crowd) */}
      <div className="hidden items-center gap-0.5 text-sm font-medium lg:flex xl:gap-1.5">
        {navLinks.map((link) => {
          const active = isNavActive(pathname, link.path);
          return (
            <Link
              key={link.path}
              href={getLocalizedPath(link.path)}
              aria-current={active ? 'page' : undefined}
              className={`focus-ring relative whitespace-nowrap rounded-control px-2 py-1.5 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                active
                  ? 'bg-surface-raised text-foreground'
                  : 'text-muted hover:bg-surface hover:text-foreground'
              }`}
            >
              {link.name}
              {active && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-accent"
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
