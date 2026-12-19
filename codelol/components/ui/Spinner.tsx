// agent-notes: { ctx: "Accessible token-colored loading spinner", deps: ["lucide-react"], state: active, last: "sato@2026-12-20" }
import { Loader2 } from 'lucide-react';

export interface SpinnerProps {
  label?: string;
  className?: string;
}

export function Spinner({ label = 'Loading', className = '' }: SpinnerProps) {
  return (
    <div role="status" aria-live="polite" className={`flex items-center justify-center gap-2 text-muted ${className}`}>
      <Loader2 className="h-5 w-5 animate-spin text-accent-strong" aria-hidden="true" />
      <span className="text-small">{label}</span>
    </div>
  );
}
