// agent-notes: { ctx: "Milestone celebration modal with confetti, Bugsy mascot and dismiss action", deps: ["./Bugsy", "react-confetti", "framer-motion", "lucide-react", "@/components/ui/Button"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Bugsy } from './Bugsy';
import ReactConfetti from 'react-confetti';
import { buttonClasses } from '@/components/ui/Button';

interface MilestoneCelebrationProps {
  milestone: number;
  type: 'problem' | 'level';
  onDismiss: () => void;
}

export function MilestoneCelebration({ milestone, type, onDismiss }: MilestoneCelebrationProps) {
  const [windowDimension, setWindowDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWindowDimension({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="milestone-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {windowDimension.width > 0 && (
          <ReactConfetti
            width={windowDimension.width}
            height={windowDimension.height}
            recycle={false}
            numberOfPieces={500}
            gravity={0.2}
          />
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={onDismiss}
        />

        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="relative z-10 flex w-full max-w-sm flex-col items-center rounded-panel border border-warning/40 bg-surface p-8 pt-14 text-center shadow-pop"
        >
          <div className="absolute -top-12 left-1/2 -translate-x-1/2">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-warning/40 bg-surface">
              <Bugsy size={80} mood="happy" />
            </div>
          </div>

          <h2
            id="milestone-title"
            className="mb-2 font-display text-title font-bold text-warning"
          >
            Milestone Reached!
          </h2>
          <p className="mb-6 text-body text-muted">
            You&apos;ve completed{' '}
            <span className="font-semibold text-foreground">{milestone}</span> {type}s! Bugsy is
            extremely proud of you.
          </p>

          <button
            type="button"
            onClick={onDismiss}
            className={buttonClasses({ variant: 'primary', className: 'w-full' })}
          >
            <Sparkles size={16} aria-hidden="true" />
            <span>Keep Being Awesome</span>
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
