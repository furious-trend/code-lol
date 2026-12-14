// agent-notes: { ctx: "Client navigation links with active route glow pill and animated mobile drawer", deps: ["next/link", "next/navigation", "framer-motion"], state: "active", last: "sato@2026-10-31" }
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
      {/* Desktop Navigation (lg+ only so minimized windows < 1024px never crowd) */}
      <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 text-sm font-medium">
        {navLinks.map((link) => {
          const active = isLinkActive(link.path);
          return (
            <Link
              key={link.name}
              href={getLocalizedPath(link.path)}
              className={`relative px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors text-xs xl:text-sm font-medium whitespace-nowrap ${
                active
                  ? 'text-[#f4f4f6] bg-[#191c23] border border-white/[0.10]'
                  : 'text-[#a1a6b3] hover:text-[#f4f4f6] hover:bg-[#13151a]'
              }`}
            >
              {link.name}
              {active && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#a855f7] rounded-full"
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

