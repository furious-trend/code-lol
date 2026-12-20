import React from 'react';
import Image from 'next/image';

export type BugsyMood = 'happy' | 'laughing' | 'dizzy' | 'thinking' | 'idle';

interface BugsyProps {
  mood?: BugsyMood;
  className?: string;
  size?: number;
}

const MOOD_RING: Record<BugsyMood, string> = {
  happy: 'border-success/60 shadow-[0_0_16px_rgba(34,197,94,0.2)]',
  laughing: 'border-accent/70 shadow-[0_0_16px_rgba(168,85,247,0.25)]',
  dizzy: 'border-danger/60 shadow-[0_0_16px_rgba(239,68,68,0.2)]',
  thinking: 'border-warning/60 shadow-[0_0_16px_rgba(245,158,11,0.2)]',
  idle: 'border-line-strong',
};

export function Bugsy({ mood = 'idle', className = '', size = 64 }: BugsyProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-surface ${MOOD_RING[mood]} ${className}`}
    >
      <Image
        src="/logo.png"
        alt="CodeLOL logo"
        width={size}
        height={size}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
