// agent-notes: { ctx: "Card component and shared card class helpers", deps: [], state: active, last: "sato@2026-12-20" }
import type { HTMLAttributes } from 'react';

export function cardClasses({ interactive = false, className = '' }: { interactive?: boolean; className?: string } = {}) {
  const base = 'rounded-card border border-line bg-surface shadow-card';
  const interactiveClasses = interactive
    ? 'transition-colors hover:border-line-strong hover:bg-surface-raised'
    : '';
  return `${base} ${interactiveClasses} ${className}`;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({ interactive = false, className = '', ...props }: CardProps) {
  return <div className={cardClasses({ interactive, className })} {...props} />;
}
