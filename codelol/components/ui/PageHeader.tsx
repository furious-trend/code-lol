// agent-notes: { ctx: "Shared page title block with optional meta and actions", deps: [], state: active, last: "sato@2026-12-20" }
import type { ReactNode } from 'react';

export interface PageHeaderProps {
  title: string;
  description?: string;
  /** Real state only (e.g. "Step 1 of 3"), never decorative eyebrows. */
  meta?: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({ title, description, meta, actions, className = '' }: PageHeaderProps) {
  return (
    <header className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="min-w-0 space-y-2">
        {meta ? <p className="font-mono text-label text-muted">{meta}</p> : null}
        <h1 className="font-display text-title font-bold text-foreground">{title}</h1>
        {description ? <p className="max-w-2xl text-body text-muted">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}
