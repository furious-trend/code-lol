// agent-notes: { ctx: "Shared Problems/Practice two-mode switcher for /problems and /practice", deps: ["next/link", "lucide-react"], state: "active", last: "sato@2026-12-20" }
'use client';

import Link from 'next/link';
import { BookOpen, Code2 } from 'lucide-react';

const MODES = [
  {
    id: 'problems' as const,
    href: '/problems',
    label: 'Problems',
    description: 'Arena drills',
    Icon: Code2,
  },
  {
    id: 'practice' as const,
    href: '/practice',
    label: 'Practice',
    description: 'Curriculum track',
    Icon: BookOpen,
  },
];

export interface ModeSwitcherProps {
  active: 'problems' | 'practice';
  className?: string;
}

export function ModeSwitcher({ active, className = '' }: ModeSwitcherProps) {
  return (
    <nav aria-label="Problems and Practice modes" className={className}>
      <ul className="inline-flex w-full items-stretch gap-1 rounded-card border border-line bg-surface p-1 sm:w-auto">
        {MODES.map(({ id, href, label, description, Icon }) => {
          const isActive = active === id;
          return (
            <li key={id} className="flex-1">
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`focus-ring flex min-h-11 items-center gap-2.5 rounded-control px-3 py-2 text-left transition-colors ${
                  isActive
                    ? 'bg-accent-soft text-accent-strong'
                    : 'text-muted hover:bg-surface-raised hover:text-foreground'
                }`}
              >
                <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-small font-semibold leading-tight">{label}</span>
                  <span className="block text-label text-muted">{description}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
