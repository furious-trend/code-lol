/* ease.ts — curves by job (ported from akseolabs-seo/cinematic-ui kit/ease.js) */

export type BezierTuple = [number, number, number, number];
export type EaseFn = (t: number) => number;

export function bezier(x1: number, y1: number, x2: number, y2: number): EaseFn {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const X = (s: number) => ((ax * s + bx) * s + cx) * s;
  const Y = (s: number) => ((ay * s + by) * s + cy) * s;
  const dX = (s: number) => (3 * ax * s + 2 * bx) * s + cx;

  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let s = t;
    for (let i = 0; i < 8; i++) {
      const err = X(s) - t;
      if (Math.abs(err) < 1e-6) return Y(s);
      const d = dX(s);
      if (Math.abs(d) < 1e-6) break;
      s -= err / d;
    }
    let lo = 0;
    let hi = 1;
    s = t;
    for (let i = 0; i < 40; i++) {
      const err = X(s) - t;
      if (Math.abs(err) < 1e-6) break;
      if (err > 0) hi = s;
      else lo = s;
      s = (lo + hi) / 2;
    }
    return Y(s);
  };
}

export const BEZIER = {
  inShot: [0.65, 0, 0.1, 1] as BezierTuple,
  intoCut: [0.8, 0, 0.1, 1] as BezierTuple,
  outOfCut: [0.05, 0.85, 0.3, 1] as BezierTuple,
  travel: [0.45, 0, 0.1, 1] as BezierTuple,
  arrive: [0.25, 0.8, 0.25, 1] as BezierTuple,
  settle: [0.22, 1, 0.36, 1] as BezierTuple,
  roll: [0.32, 0.72, 0, 1] as BezierTuple,
  fold: [0.4, 0, 0.2, 1] as BezierTuple,
  leave: [0.4, 0, 1, 1] as BezierTuple,
} as const;

export type EaseName = keyof typeof BEZIER;

export const EASE: Record<EaseName, EaseFn> = {
  inShot: bezier(...BEZIER.inShot),
  intoCut: bezier(...BEZIER.intoCut),
  outOfCut: bezier(...BEZIER.outOfCut),
  travel: bezier(...BEZIER.travel),
  arrive: bezier(...BEZIER.arrive),
  settle: bezier(...BEZIER.settle),
  roll: bezier(...BEZIER.roll),
  fold: bezier(...BEZIER.fold),
  leave: bezier(...BEZIER.leave),
};

export const EASE_CSS: Record<EaseName, string> = {
  inShot: `cubic-bezier(${BEZIER.inShot.join(', ')})`,
  intoCut: `cubic-bezier(${BEZIER.intoCut.join(', ')})`,
  outOfCut: `cubic-bezier(${BEZIER.outOfCut.join(', ')})`,
  travel: `cubic-bezier(${BEZIER.travel.join(', ')})`,
  arrive: `cubic-bezier(${BEZIER.arrive.join(', ')})`,
  settle: `cubic-bezier(${BEZIER.settle.join(', ')})`,
  roll: `cubic-bezier(${BEZIER.roll.join(', ')})`,
  fold: `cubic-bezier(${BEZIER.fold.join(', ')})`,
  leave: `cubic-bezier(${BEZIER.leave.join(', ')})`,
};

export function spring({ zeta = 0.7, omega = 15, duration = 0.5 } = {}): EaseFn {
  const raw = (s: number) => {
    if (zeta < 1) {
      const wd = omega * Math.sqrt(1 - zeta * zeta);
      return 1 - Math.exp(-zeta * omega * s) * (Math.cos(wd * s) + (zeta * omega / wd) * Math.sin(wd * s));
    }
    if (zeta === 1) return 1 - Math.exp(-omega * s) * (1 + omega * s);
    const r = omega * Math.sqrt(zeta * zeta - 1);
    const a = -zeta * omega + r;
    const b = -zeta * omega - r;
    return 1 - (a * Math.exp(b * s) - b * Math.exp(a * s)) / (a - b);
  };
  const end = raw(duration);
  return (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : raw(t * duration) / end);
}

export const SPRING = {
  grow: { zeta: 0.7, omega: 15, duration: 0.5 },
  settle: { zeta: 0.98, omega: 19, duration: 0.38 },
} as const;
