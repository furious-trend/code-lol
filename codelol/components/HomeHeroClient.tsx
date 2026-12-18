'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const HERO_WORDS = ['Write', 'code.', 'Get', 'roasted', '(or', 'praised).'];

export function HomeHeroClient({ resumeBanner }: { resumeBanner: React.ReactNode }) {
  return (
    <section className="w-full pt-4 sm:pt-10 pb-6 flex flex-col items-start text-left max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border-[1.5px] border-[#0D0D0D] shadow-[3px_3px_0_#0D0D0D] mb-6"
      >
        <Image
          src="/logo.png"
          alt="CodeLOL Logo"
          width={22}
          height={22}
          className="w-5 h-5 rounded-full"
          priority
        />
        <span className="text-xs font-bold text-[#0D0D0D] tracking-tight flex items-center gap-1.5">
          <Sparkles size={13} className="text-[#2D5BFF]" aria-hidden="true" />
          Creative Coding Studio · 8 Languages
        </span>
      </motion.div>

      <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold tracking-[-0.03em] leading-[0.94] text-[#0D0D0D] mb-6 flex flex-wrap gap-x-3 sm:gap-x-4 gap-y-1">
        {HERO_WORDS.map((word, idx) => {
          const isRoast = word === 'roasted';
          const isPraised = word.includes('praised');
          return (
            <motion.span
              key={word + idx}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 22,
                delay: idx * 0.055,
              }}
              className={
                isRoast
                  ? 'inline-block px-3 py-0.5 rounded-2xl bg-[#FF4D4D] text-white -rotate-1'
                  : isPraised
                  ? 'inline-block px-3 py-0.5 rounded-2xl bg-[#C8FF00] text-[#0D0D0D] rotate-1 border-[1.5px] border-[#0D0D0D]'
                  : 'inline-block'
              }
            >
              {word}
            </motion.span>
          );
        })}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className="text-base sm:text-xl text-[#52525B] leading-relaxed max-w-2xl mb-7 font-medium"
      >
        A playful coding studio where real compilation meets instant AI comedy, regional meme reactions, and multiplayer code battles.
      </motion.p>

      {resumeBanner}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.42 }}
        className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-2"
      >
        <Link
          href="/playground"
          className="group inline-flex items-center justify-center gap-2 bg-[#C8FF00] hover:bg-[#b8eb00] border-[1.5px] border-[#0D0D0D] shadow-[4px_4px_0_#0D0D0D] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#0D0D0D] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0_#0D0D0D] text-[#0D0D0D] font-bold py-3.5 px-7 rounded-full transition-all text-sm sm:text-base"
        >
          <span>Open Playground</span>
          <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
        <Link
          href="/learn"
          className="inline-flex items-center justify-center bg-[#0D0D0D] hover:bg-[#2D5BFF] text-white font-semibold py-3.5 px-6 rounded-full transition-colors text-sm sm:text-base"
        >
          Start learning
        </Link>
        <Link
          href="/battle"
          className="inline-flex items-center justify-center bg-white hover:bg-[#FFD600] border-[1.5px] border-[#0D0D0D] text-[#0D0D0D] font-semibold py-3.5 px-6 rounded-full transition-colors text-sm sm:text-base"
        >
          Battle Arena
        </Link>
      </motion.div>

      <div className="mt-7 flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#52525B]">
        <span className="px-3 py-1 rounded-full bg-white border border-[#0D0D0D]/15 font-semibold text-[#0D0D0D]">700+ Problems</span>
        <span className="px-3 py-1 rounded-full bg-white border border-[#0D0D0D]/15 font-semibold text-[#0D0D0D]">8 Languages</span>
        <a
          href="https://www.instagram.com/code_lol_official?bqrl=d3hzdGYzYW92c3hq"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 rounded-full bg-[#FFD600]/40 border border-[#0D0D0D]/20 text-[#0D0D0D] font-semibold hover:bg-[#FFD600] transition-colors"
        >
          @code_lol_official
        </a>
      </div>
    </section>
  );
}
