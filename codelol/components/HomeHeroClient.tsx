'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { HeroCodePreview } from './HeroCodePreview';

export function HomeHeroClient({ resumeBanner }: { resumeBanner: React.ReactNode }) {
  const [humorMode, setHumorMode] = useState<'general' | 'tamil'>('general');

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-2 pb-4">
      <div className="lg:col-span-6 flex flex-col items-start text-left">
        {/* Brand Logo + Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <Image
            src="/logo.png"
            alt="CodeLOL Logo"
            width={44}
            height={44}
            className="w-11 h-11 rounded-xl border border-white/[0.14]"
            priority
          />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#a1a6b3] px-2.5 py-1 rounded-md bg-[#13151a] border border-white/[0.08]">
            CodeLOL Studio
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tighter leading-[1.05] text-[#f4f4f6] mb-4">
          CodeLOL
        </h1>
        <p className="text-base sm:text-lg text-[#a1a6b3] leading-relaxed max-w-xl mb-5">
          Learn to code with a smile. Laugh at bugs, survive AI roasts, and master programming logic.
        </p>

        {/* Live Humor Mode Switch */}
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#13151a] border border-white/[0.08] mb-5">
          {(['general', 'tamil'] as const).map((mode) => {
            const active = humorMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setHumorMode(mode)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-[#a1a6b3] hover:text-[#f4f4f6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="heroHumorPill"
                    className="absolute inset-0 rounded-lg bg-[#a855f7]"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {mode === 'general' ? 'General Humor' : 'Tamil / Tanglish'}
                </span>
              </button>
            );
          })}
        </div>

        {resumeBanner}

        <div className="flex flex-wrap items-center gap-3 mt-2">
          <Link
            href="/learn"
            className="bg-[#a855f7] hover:bg-[#9333ea] border-b-[3px] border-[#6b21a8] active:border-b-0 active:translate-y-[2px] text-white font-semibold py-2.5 px-5 rounded-lg transition-all text-sm"
          >
            Start learning
          </Link>
          <Link
            href="/problems"
            className="bg-[#13151a] hover:bg-[#191c23] border border-white/[0.14] text-[#f4f4f6] font-medium py-2.5 px-5 rounded-lg transition-colors text-sm"
          >
            Browse problems
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums text-[#a1a6b3]">
          <span className="px-2.5 py-1 rounded-md bg-[#13151a] border border-white/[0.08]">555 Lessons</span>
          <span className="px-2.5 py-1 rounded-md bg-[#13151a] border border-white/[0.08]">700+ Problems</span>
          <span className="px-2.5 py-1 rounded-md bg-[#13151a] border border-white/[0.08]">8 Languages</span>
        </div>
      </div>

      <div className="lg:col-span-6">
        <HeroCodePreview humorMode={humorMode} />
      </div>
    </section>
  );
}
