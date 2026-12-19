'use client';

// agent-notes: { ctx: "Global framer-motion reduced-motion wrapper", deps: ["framer-motion"], state: active, last: "sato@2026-12-20" }
import { MotionConfig } from 'framer-motion';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
