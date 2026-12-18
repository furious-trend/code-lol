'use client';

import { useEffect, useRef } from 'react';
import { typeFx, type TypeFxOptions } from '@/lib/cinematic/type-fx';
import { EASE, type EaseName } from '@/lib/cinematic/ease';

interface CinematicTypeProps {
  children: string;
  effect: string;
  duration?: number;
  delay?: number;
  ease?: EaseName;
  options?: TypeFxOptions;
  className?: string;
  as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3';
  keepTime?: boolean;
}

let defaultsApplied = false;

export function CinematicType({
  children,
  effect,
  duration = 750,
  delay = 0,
  ease = 'outOfCut',
  options,
  className = '',
  as: Tag = 'span',
  keepTime = false,
}: CinematicTypeProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let timerId = 0;
    let fx: ReturnType<typeof typeFx> | null = null;

    try {
      if (!defaultsApplied) {
        typeFx.defaults({ font: 'inherit', weight: 'inherit' });
        defaultsApplied = true;
      }

      fx = typeFx(el, effect, { font: 'inherit', weight: 'inherit', ...options });
      fx.p = 0;

      const easeFn = EASE[ease] ?? EASE.outOfCut;

      const start = () => {
        const t0 = performance.now();
        const tick = (now: number) => {
          if (!fx) return;
          const elapsed = now - t0;
          const raw = Math.min(1, Math.max(0, elapsed / Math.max(1, duration)));
          fx.p = easeFn(raw);
          if (keepTime) {
            fx.t = elapsed / 1000;
          }
          if (raw < 1 || keepTime) {
            rafId = requestAnimationFrame(tick);
          }
        };
        rafId = requestAnimationFrame(tick);
      };

      if (delay > 0) {
        timerId = window.setTimeout(start, delay);
      } else {
        start();
      }
    } catch {
      // Fallback gracefully to static DOM text in restricted/test environments
    }

    return () => {
      if (timerId) window.clearTimeout(timerId);
      if (rafId) cancelAnimationFrame(rafId);
      try {
        fx?.destroy();
      } catch {
        // Ignore cleanup errors on unmounted nodes
      }
    };
  }, [children, effect, duration, delay, ease, keepTime, options]);

  return (
    <Tag ref={ref as React.RefObject<never>} className={className}>
      {children}
    </Tag>
  );
}
