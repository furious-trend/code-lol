// agent-notes: { ctx: "Shared page container with width variants and rhythm", deps: [], state: active, last: "sato@2026-12-20" }
import type { ReactNode } from 'react';

type PageShellVariant = 'narrow' | 'default' | 'wide';

const WIDTHS: Record<PageShellVariant, string> = {
  narrow: 'max-w-2xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
};

export interface PageShellProps {
  variant?: PageShellVariant;
  /** Full-height workspace on desktop; mobile flows naturally above the bottom nav. */
  fill?: boolean;
  className?: string;
  children: ReactNode;
}

export function PageShell({ variant = 'default', fill = false, className = '', children }: PageShellProps) {
  return (
    <div
      className={`mx-auto w-full ${WIDTHS[variant]} px-4 sm:px-6 lg:px-8 py-6 sm:py-10 ${
        fill ? 'flex flex-col lg:min-h-[calc(100dvh-4rem)]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
