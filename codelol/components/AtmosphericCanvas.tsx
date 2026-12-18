// agent-notes: { ctx: "Kumo-inspired 60fps volumetric mist canvas + 35mm film grain + radial theater vignette", deps: [], state: "active", last: "antigravity@2026-12-18" }
'use client';

import { useEffect, useRef } from 'react';

export type TheaterMood = 'neutral' | 'roast' | 'praise';

const MOOD_RGB: Record<TheaterMood, [number, number, number]> = {
  neutral: [99, 102, 241], // #6366F1 ethereal misty indigo
  roast: [255, 46, 59],    // #FF2E3B cinema crimson
  praise: [229, 184, 75],  // #E5B84B oscar gold
};

export function dispatchTheaterMood(mood: TheaterMood) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('codelol-mood-change', { detail: mood }));
  }
}

export function AtmosphericCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let pointerX = width * 0.5;
    let pointerY = height * 0.35;
    let smoothX = pointerX;
    let smoothY = pointerY;

    let targetRgb = MOOD_RGB.neutral;
    const currentRgb: [number, number, number] = [...MOOD_RGB.neutral];

    const clouds = [
      { bx: 0.22, by: 0.28, r: 0.42, sx: 0.00022, sy: 0.00017, phase: 0.0, alpha: 0.16 },
      { bx: 0.76, by: 0.36, r: 0.46, sx: 0.00018, sy: 0.00024, phase: 2.1, alpha: 0.14 },
      { bx: 0.48, by: 0.72, r: 0.5, sx: 0.00015, sy: 0.00019, phase: 4.2, alpha: 0.11 },
    ];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const handleMood = (e: Event) => {
      const custom = e as CustomEvent<TheaterMood>;
      if (custom.detail && MOOD_RGB[custom.detail]) {
        targetRgb = MOOD_RGB[custom.detail];
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('codelol-mood-change', handleMood);

    const drawFrame = (t: number) => {
      // Smoothly interpolate mood color & pointer parallax
      for (let i = 0; i < 3; i++) {
        currentRgb[i] += (targetRgb[i] - currentRgb[i]) * 0.04;
      }
      smoothX += (pointerX - smoothX) * 0.04;
      smoothY += (pointerY - smoothY) * 0.04;

      const r = Math.round(currentRgb[0]);
      const g = Math.round(currentRgb[1]);
      const b = Math.round(currentRgb[2]);

      ctx.clearRect(0, 0, width, height);

      const offsetX = (smoothX / Math.max(1, width) - 0.5) * 90;
      const offsetY = (smoothY / Math.max(1, height) - 0.5) * 70;
      const minDim = Math.max(width, height);

      for (const c of clouds) {
        const cx =
          width * c.bx +
          Math.sin(t * c.sx + c.phase) * width * 0.08 +
          offsetX * (c.phase === 0 ? 0.9 : -0.6);
        const cy =
          height * c.by +
          Math.cos(t * c.sy + c.phase) * height * 0.07 +
          offsetY * (c.phase === 0 ? 0.8 : -0.5);
        const radius = minDim * c.r;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${c.alpha})`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${c.alpha * 0.35})`);
        grad.addColorStop(1, 'rgba(8, 8, 10, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      animId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('codelol-mood-change', handleMood);
    };
  }, []);

  return (
    <>
      {/* Live 60fps Volumetric Mist / Light Veils */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 w-full h-full"
      />

      {/* Soft Radial Theater Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(4,4,6,0.78)_100%)]"
      />

      {/* Subtle 35mm Film Grain Overlay (SVG fractalNoise) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 w-full h-full opacity-[0.035] mix-blend-overlay"
      >
        <filter id="codelol-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#codelol-film-grain)" />
      </svg>
    </>
  );
}
