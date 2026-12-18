'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const HERO_LINES = [
  ['WRITE', 'CODE.'],
  ['FACE', 'THE', 'CRITIC.'],
];

export function HomeHeroClient({ resumeBanner }: { resumeBanner: React.ReactNode }) {
  return (
    <section className="relative w-full min-h-[calc(100vh-5rem)] flex flex-col justify-center items-start text-left py-10 sm:py-16">
      {/* Subtle Ambient Spotlight Behind Headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 -left-10 w-[340px] sm:w-[540px] h-[260px] rounded-full bg-[#6366F1]/15 blur-[110px]"
      />

      {/* Movie-Credit Micro-Label */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full smoked-glass mb-7 z-10"
      >
        <Image
          src="/logo.png"
          alt="CodeLOL Logo"
          width={20}
          height={20}
          className="w-5 h-5 rounded-full border border-white/15"
          priority
        />
        <span className="credit-label text-[#8E8E93]">
          SCENE 01 // THE ARENA · DIRECTED BY CODE-LOL
        </span>
      </motion.div>

      {/* Poster-Scale Kinetic Typography */}
      <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.75rem] font-extrabold tracking-[-0.03em] leading-[0.94] text-[#F5F2EB] mb-6 z-10 max-w-5xl">
        {HERO_LINES.map((line, lineIdx) => (
          <span key={lineIdx} className="flex flex-wrap gap-x-3 sm:gap-x-5 overflow-hidden pb-2">
            {line.map((word, wordIdx) => {
              const isCritic = word.includes('CRITIC');
              const delay = lineIdx * 0.14 + wordIdx * 0.07;
              return (
                <motion.span
                  key={word + wordIdx}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                    delay,
                  }}
                  className={
                    isCritic
                      ? 'inline-block text-[#E5B84B] drop-shadow-[0_0_28px_rgba(229,184,75,0.28)]'
                      : 'inline-block'
                  }
                >
                  {word}
                </motion.span>
              );
            })}
          </span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
        className="text-base sm:text-xl text-[#8E8E93] leading-relaxed max-w-2xl mb-8 font-normal z-10"
      >
        An atmospheric coding theater where real compilation meets on-device AI critiques, regional meme reactions, and live multiplayer showdowns.
      </motion.p>

      {resumeBanner}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.48 }}
        className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-2 z-10"
      >
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
          <Link
            href="/playground"
            className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F5F2EB] hover:bg-[#E5B84B] text-[#08080A] font-bold py-3.5 px-7 rounded-full transition-colors text-sm sm:text-base shadow-[0_0_32px_rgba(229,184,75,0.18)]"
          >
            <span>Enter The Studio</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
          <Link
            href="/learn"
            className="w-full sm:w-auto inline-flex items-center justify-center smoked-glass hover:border-[#E5B84B]/40 text-[#F5F2EB] font-semibold py-3.5 px-6 rounded-full transition-colors text-sm sm:text-base"
          >
            Start learning
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
          <Link
            href="/battle"
            className="w-full sm:w-auto inline-flex items-center justify-center smoked-glass hover:border-[#FF2E3B]/50 text-[#F5F2EB] font-semibold py-3.5 px-6 rounded-full transition-colors text-sm sm:text-base"
          >
            Battle Arena
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="mt-10 flex flex-wrap items-center gap-3 font-mono text-xs text-[#8E8E93] z-10"
      >
        <span className="credit-label px-3 py-1 rounded-full smoked-glass">NOW PLAYING · 8 LANGUAGES</span>
        <span className="credit-label px-3 py-1 rounded-full smoked-glass">700+ PROBLEMS</span>
        <a
          href="https://www.instagram.com/code_lol_official?bqrl=d3hzdGYzYW92c3hq"
          target="_blank"
          rel="noopener noreferrer"
          className="credit-label px-3 py-1 rounded-full smoked-glass hover:text-[#E5B84B] transition-colors"
        >
          @code_lol_official
        </a>
      </motion.div>
    </section>
  );
}
