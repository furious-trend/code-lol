// agent-notes: { ctx: "Button component with token variants and tactile primary", deps: [], state: active, last: "sato@2026-12-20" }
import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'md' | 'sm';

const BASE =
  'focus-ring inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-colors disabled:cursor-not-allowed disabled:border disabled:border-line disabled:bg-surface-raised disabled:text-faint disabled:opacity-100 disabled:shadow-none disabled:translate-y-0';

const SIZES: Record<ButtonSize, string> = {
  md: 'min-h-11 px-4 py-2 text-sm sm:min-h-10',
  sm: 'min-h-11 px-3 py-1.5 text-xs sm:min-h-9',
};

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-ink shadow-[inset_0_-2px_0_rgba(0,0,0,0.28)] hover:bg-accent-strong active:shadow-none active:translate-y-[1px]',
  secondary:
    'border border-line-strong bg-surface text-foreground hover:border-accent-strong/60 hover:bg-surface-raised',
  ghost: 'text-muted hover:bg-surface-raised hover:text-foreground',
  danger:
    'border border-danger/40 bg-danger/10 text-danger hover:bg-danger/20',
};

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className = '',
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return `${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${className}`;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}
