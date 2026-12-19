// agent-notes: { ctx: "Daily joke card with shuffle, clipboard copy status and token styling", deps: ["@/lib/jokes", "framer-motion", "lucide-react", "@/components/ui/Card"], state: "active", last: "sato@2026-12-20" }
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Quote, Shuffle } from 'lucide-react';
import { getRandomJoke } from '@/lib/jokes';
import { cardClasses } from '@/components/ui/Card';

interface DailyJokeCardProps {
  initialJoke: string;
}

export function DailyJokeCard({ initialJoke }: DailyJokeCardProps) {
  const [currentJoke, setCurrentJoke] = useState(initialJoke);
  const [copied, setCopied] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);

  const handleShuffle = () => {
    if (isShuffling) return;
    setIsShuffling(true);
    setTimeout(() => {
      let next = getRandomJoke();
      let attempts = 0;
      while (next === currentJoke && next.length > 1 && attempts < 5) {
        next = getRandomJoke();
        attempts += 1;
      }
      setCurrentJoke(next);
      setIsShuffling(false);
    }, 150);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentJoke);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className={cardClasses({ className: 'flex h-full flex-col justify-between gap-4 p-5 sm:p-6' })}>
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-label text-muted">
            <Quote size={14} strokeWidth={1.75} aria-hidden="true" />
            Roast &amp; humor feed
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={handleShuffle}
              type="button"
              aria-label="Shuffle joke"
              className="focus-ring inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-control px-2 text-small text-muted transition-colors hover:bg-surface-raised hover:text-foreground sm:min-h-9 sm:min-w-9"
            >
              <Shuffle size={14} strokeWidth={1.75} className={isShuffling ? 'animate-spin' : ''} aria-hidden="true" />
              <span className="hidden sm:inline">Shuffle</span>
            </button>
            <button
              onClick={handleCopy}
              type="button"
              aria-label={copied ? 'Joke copied' : 'Copy joke'}
              className="focus-ring inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-control px-2 text-small text-muted transition-colors hover:bg-surface-raised hover:text-foreground sm:min-h-9 sm:min-w-9"
            >
              {copied ? (
                <Check size={14} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={currentJoke}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="text-body text-foreground"
          >
            {currentJoke}
          </motion.p>
        </AnimatePresence>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? 'Joke copied to clipboard' : ''}
        </span>
      </div>
    </div>
  );
}
