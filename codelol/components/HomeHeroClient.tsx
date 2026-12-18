'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import memeManifest from '@/lib/memeManifest.json';
import { toPlayableMediaUrl } from '@/components/ReactionMedia';

const HERO_LINES = [
  ['Write', 'code.'],
  ['Get', 'roasted'],
  ['(or', 'praised).'],
];

const MARQUEE_ITEMS = [
  'PYTHON',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'RUST',
  'C++',
  'JAVA',
  'SQL',
  'LIVE COMPILER',
  'AI ROASTS',
  'MEME VIDEOS',
  '2–4P BATTLES',
];

export function HomeHeroClient({ resumeBanner }: { resumeBanner: React.ReactNode }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const blob1X = useTransform(springX, [-0.5, 0.5], [-28, 28]);
  const blob1Y = useTransform(springY, [-0.5, 0.5], [-20, 20]);
  const blob2X = useTransform(springX, [-0.5, 0.5], [24, -24]);
  const blob2Y = useTransform(springY, [-0.5, 0.5], [18, -18]);
  const badgeX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const badgeY = useTransform(springY, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative w-full pt-4 sm:pt-10 pb-4 flex flex-col items-start text-left">
      {/* Trending Ambient Looping Video Background */}
      {memeManifest.english.right[0] && (
        <div className="pointer-events-none absolute -inset-x-4 sm:-inset-x-8 -top-6 bottom-6 rounded-[2.5rem] overflow-hidden border border-[#0D0D0D]/10 z-0">
          <video
            src={toPlayableMediaUrl(memeManifest.english.right[0])}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="w-full h-full object-cover opacity-20 saturate-125 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/90 via-[#FAF9F6]/75 to-[#FAF9F6]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-transparent to-[#FAF9F6]/60" />
        </div>
      )}

      {/* Playful Hello Monday Kinetic Floating Geometry */}
      <div className="pointer-events-none absolute -top-6 right-0 sm:right-6 w-64 h-64 sm:w-80 sm:h-80 hidden sm:block select-none">
        <motion.div
          style={{ x: blob1X, y: blob1Y }}
          animate={{ rotate: [0, 8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-2 right-6 w-28 h-28 rounded-[2rem] bg-[#C8FF00] border-[1.5px] border-[#0D0D0D] shadow-[5px_5px_0_#0D0D0D] flex items-center justify-center font-mono text-2xl font-extrabold text-[#0D0D0D]"
        >
          {'{ ; }'}
        </motion.div>
        <motion.div
          style={{ x: blob2X, y: blob2Y }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-28 right-28 w-24 h-24 rounded-full bg-[#2D5BFF] border-[1.5px] border-[#0D0D0D] shadow-[5px_5px_0_#0D0D0D] flex items-center justify-center font-display text-xl font-extrabold text-white"
        >
          LOL
        </motion.div>
        <motion.div
          style={{ x: blob1X, y: blob2Y }}
          animate={{ rotate: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-44 right-4 w-16 h-16 rounded-2xl bg-[#FF4D4D] border-[1.5px] border-[#0D0D0D] shadow-[4px_4px_0_#0D0D0D] flex items-center justify-center text-2xl"
        >
          🔥
        </motion.div>
      </div>

      {/* Floating Studio Badge */}
      <motion.div
        style={{ x: badgeX, y: badgeY }}
        initial={{ opacity: 0, y: -14, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border-[1.5px] border-[#0D0D0D] shadow-[3px_3px_0_#0D0D0D] mb-7 z-10"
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

      {/* Masked Line-by-Line Kinetic Display Typography */}
      <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-[-0.03em] leading-[0.94] text-[#0D0D0D] mb-6 z-10 max-w-4xl">
        {HERO_LINES.map((line, lineIdx) => (
          <span key={lineIdx} className="flex flex-wrap gap-x-3 sm:gap-x-4 overflow-hidden pb-1.5">
            {line.map((word, wordIdx) => {
              const isRoast = word === 'roasted';
              const isPraised = word.includes('praised');
              const delay = lineIdx * 0.12 + wordIdx * 0.06;
              return (
                <motion.span
                  key={word + wordIdx}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    ease: [0.16, 1, 0.3, 1],
                    delay,
                  }}
                  whileHover={isRoast || isPraised ? { scale: 1.06, rotate: isRoast ? -3 : 3 } : undefined}
                  className={
                    isRoast
                      ? 'inline-block px-3.5 py-0.5 rounded-2xl bg-[#FF4D4D] text-white -rotate-1 cursor-default'
                      : isPraised
                      ? 'inline-block px-3.5 py-0.5 rounded-2xl bg-[#C8FF00] text-[#0D0D0D] rotate-1 border-[1.5px] border-[#0D0D0D] cursor-default'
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
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
        className="text-base sm:text-xl text-[#52525B] leading-relaxed max-w-2xl mb-7 font-medium z-10"
      >
        A playful coding studio where real compilation meets instant AI comedy, regional meme reactions, and multiplayer code battles.
      </motion.p>

      {resumeBanner}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.46 }}
        className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-2 z-10"
      >
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
          <Link
            href="/playground"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C8FF00] hover:bg-[#b8eb00] border-[1.5px] border-[#0D0D0D] shadow-[4px_4px_0_#0D0D0D] hover:shadow-[6px_6px_0_#0D0D0D] text-[#0D0D0D] font-bold py-3.5 px-7 rounded-full transition-all text-sm sm:text-base"
          >
            <span>Open Playground</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
          <Link
            href="/learn"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-[#0D0D0D] hover:bg-[#2D5BFF] text-white font-semibold py-3.5 px-6 rounded-full transition-colors text-sm sm:text-base"
          >
            Start learning
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
          <Link
            href="/battle"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-white hover:bg-[#FFD600] border-[1.5px] border-[#0D0D0D] text-[#0D0D0D] font-semibold py-3.5 px-6 rounded-full transition-colors text-sm sm:text-base"
          >
            Battle Arena
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-7 flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#52525B] z-10"
      >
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
      </motion.div>

      {/* Hello Monday Kinetic Marquee Ticker */}
      <div className="w-full mt-10 overflow-hidden border-y-[1.5px] border-[#0D0D0D] bg-[#0D0D0D] text-[#FAF9F6] py-3 rounded-2xl">
        <div className="animate-hm-marquee font-display text-sm sm:text-base font-extrabold tracking-wider">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-4 px-4 whitespace-nowrap">
              <span className={idx % 3 === 0 ? 'text-[#C8FF00]' : idx % 3 === 1 ? 'text-[#FFD600]' : 'text-white'}>
                {item}
              </span>
              <span className="text-[#FF4D4D]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
