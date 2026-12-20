// agent-notes: { ctx: "Flat CodeLOL wordmark with terminal caret, no gradients", deps: ["next/link"], state: active, last: "sato@2026-12-20" }
import Link from 'next/link';

const SIZES = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-2xl',
} as const;

export interface WordmarkProps {
  href?: string;
  size?: keyof typeof SIZES;
  className?: string;
}

export function Wordmark({ href, size = 'md', className = '' }: WordmarkProps) {
  const mark = (
    <span className={`inline-flex items-center gap-1.5 font-display font-bold tracking-tight text-foreground ${SIZES[size]} ${className}`}>
      <span>Code</span>
      <span className="text-accent-strong">LOL</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1.05em] w-[0.45em] rounded-[2px] bg-accent"
      />
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="focus-ring inline-flex min-h-11 items-center rounded-md">
        {mark}
      </Link>
    );
  }

  return mark;
}
