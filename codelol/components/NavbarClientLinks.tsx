// agent-notes: { ctx: "Minimalist IMAX Noir client navigation links", deps: ["next/link", "next/navigation", "framer-motion"], state: active, last: "antigravity@2026-12-18" }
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
      <div className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-sm font-medium">
        {navLinks.map((link) => {
          const active = isLinkActive(link.path);
          return (
            <Link
              key={link.name}
              href={getLocalizedPath(link.path)}
              className={`group relative px-3 py-1.5 rounded-full transition-colors text-xs xl:text-sm font-medium whitespace-nowrap ${
                active
                  ? 'text-[#F5F2EB] bg-white/[0.08] border border-white/[0.12]'
                  : 'text-[#8E8E93] hover:text-[#F5F2EB]'
              }`}
            >
              <span>{link.name}</span>
              {active && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-[#E5B84B] rounded-full"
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
