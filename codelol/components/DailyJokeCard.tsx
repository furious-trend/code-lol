// agent-notes: { ctx: "Daily joke card with client-side shuffle and copy to clipboard", deps: ["@/lib/jokes", "framer-motion"], state: "active", last: "sato@2026-10-31" }
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getRandomJoke, getJokeOfTheDay } from '@/lib/jokes';

interface DailyJokeCardProps {
  initialJoke: string;
}

export function DailyJokeCard({ initialJoke }: DailyJokeCardProps) {
  const [currentJoke, setCurrentJoke] = useState(initialJoke);
  const [copied, setCopied] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);

  // Ensure the joke updates automatically whenever the user's local calendar day changes
  useEffect(() => {
    setCurrentJoke(getJokeOfTheDay());
  }, []);

  const handleShuffle = () => {
    setIsShuffling(true);
    setTimeout(() => {
      let next = getRandomJoke();
      while (next === currentJoke && next.length > 1) {
        next = getRandomJoke();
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
    <div className="sm:col-span-1 lg:col-span-2 bg-[#13151a] border border-white/[0.08] hover:border-[#a855f7]/35 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono uppercase tracking-wider text-[#d8b4fe]">
            Roast &amp; Humor Feed
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={handleShuffle}
              type="button"
              className="px-2 py-1 rounded-md text-[#a1a6b3] hover:text-[#f4f4f6] hover:bg-[#191c23] transition-colors text-xs flex items-center gap-1 cursor-pointer"
              title="Shuffle joke"
            >
              <svg className={`w-3.5 h-3.5 ${isShuffling ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="hidden sm:inline">Shuffle</span>
            </button>
            <button
              onClick={handleCopy}
              type="button"
              className="p-1.5 rounded-md text-[#a1a6b3] hover:text-[#f4f4f6] hover:bg-[#191c23] transition-colors text-xs cursor-pointer"
              title="Copy joke"
            >
              {copied ? 'Copied' : (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
              )}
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
            className="text-sm leading-relaxed text-[#f4f4f6]"
          >
            {currentJoke}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-end mt-6 pt-4 border-t border-zinc-800/60">
        <span className="text-2xl group-hover:scale-125 transition-transform duration-300 cursor-default">😂</span>
      </div>
    </div>
  );
}

