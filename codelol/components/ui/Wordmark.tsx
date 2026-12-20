// agent-notes: { ctx: "CodeLOL wordmark with user logo mark, no gradients", deps: ["next/link", "next/image"], state: active, last: "antigravity@2026-12-20" }
import Link from 'next/link';
import Image from 'next/image';

const SIZES = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-2xl',
} as const;

const LOGO_PX = {
  sm: 22,
  md: 28,
  lg: 34,
} as const;

export interface WordmarkProps {
  href?: string;
  size?: keyof typeof SIZES;
  className?: string;
}

export function Wordmark({ href, size = 'md', className = '' }: WordmarkProps) {
  const logoSize = LOGO_PX[size];
  const mark = (
    <span className={`inline-flex items-center gap-2 font-display font-bold tracking-tight text-foreground ${SIZES[size]} ${className}`}>
      <Image
        src="/logo.png"
        alt="CodeLOL"
        width={logoSize}
        height={logoSize}
        className="shrink-0 rounded-full border border-line-strong object-cover"
      />
      <span>
        <span>Code</span>
        <span className="text-accent-strong">LOL</span>
      </span>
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
