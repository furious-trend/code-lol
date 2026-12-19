// agent-notes: { ctx: "Empty state block with optional action and mascot slot", deps: [], state: active, last: "sato@2026-12-20" }
import type { ReactNode } from 'react';

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, icon, className = '' }: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-line bg-surface/60 px-6 py-10 text-center ${className}`}
    >
      {icon ? <div className="text-muted" aria-hidden="true">{icon}</div> : null}
      <h2 className="font-display text-section font-semibold text-foreground">{title}</h2>
      {description ? <p className="max-w-md text-small text-muted">{description}</p> : null}
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}
