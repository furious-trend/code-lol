'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { BEZIER } from '@/lib/cinematic/ease';
import { CinematicType } from '@/components/CinematicType';

const HERO_LINES = [
  ['WRITE', 'CODE.'],
  ['FACE', 'THE', 'CRITIC.'],
];

export function HomeHeroClient({ resumeBanner }: { resumeBanner: React.ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-as-playhead camera push out of Scene 01
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.78, 1], [1, 0.85, 0.15]);

  // Cinematic 3D pointer camera parallax (settled spring)
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, { stiffness: 120, damping: 24 });
  const rotateY = useSpring(rawTiltY, { stiffness: 120, damping: 24 });

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    rawTiltX.set(-ny * 3.5);
    rawTiltY.set(nx * 4.5);
  };

  const handlePointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      style={{ perspective: '1200px' }}
      className="relative w-full min-h-[calc(100vh-5rem)] flex flex-col justify-center items-start text-left py-10 sm:py-16"
    >
      {/* Subtle Evidence-Board Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,242,235,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,242,235,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <motion.div
        style={{ y: heroY, scale: heroScale, opacity: heroOpacity, rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="w-full flex flex-col items-start origin-top"
      >
        {/* Top Row: Split-Flap Studio Slate + Slamming Stamp */}
        <div className="w-full flex flex-wrap items-center justify-between gap-4 mb-7 z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: BEZIER.outOfCut }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full smoked-glass"
          >
            <Image
              src="/logo.png"
              alt="CodeLOL Logo"
              width={20}
              height={20}
              className="w-5 h-5 rounded-full border border-white/15"
              priority
            />
            <CinematicType
              effect="split-flap"
              duration={900}
              ease="roll"
              className="credit-label text-[#8E8E93]"
            >
              SCENE 01 // THE ARENA · DIRECTED BY CODE-LOL
            </CinematicType>
          </motion.div>

          {/* Slamming Evidence Stamp */}
          <motion.div
            initial={{ scale: 1.9, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: -3 }}
            transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 0.55 }}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1 border-2 border-[#FF2E3B] text-[#FF2E3B] font-display text-lg tracking-widest uppercase rounded-md bg-[#FF2E3B]/10 shadow-[0_0_24px_rgba(255,46,59,0.2)] select-none"
          >
            LIVE STUDIO · NO MERCY
          </motion.div>
        </div>

        {/* Bebas Neue Condensed Poster Typography + Slit-Scan & Highlighter Swipe */}
        <h1 className="font-display text-6xl sm:text-8xl lg:text-[6.75rem] leading-[0.88] text-[#F5F2EB] mb-5 z-10 max-w-5xl">
          {HERO_LINES.map((line, lineIdx) => (
            <span key={lineIdx} className="flex flex-wrap gap-x-3 sm:gap-x-5 overflow-hidden pb-1.5">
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
                      ease: BEZIER.outOfCut,
                      delay,
                    }}
                    className={isCritic ? 'relative inline-block text-[#08080A] px-3' : 'inline-block'}
                  >
                    {isCritic && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.55, ease: BEZIER.intoCut, delay: 0.5 }}
                        className="absolute inset-0 bg-[#E5B84B] -z-10 origin-left rounded-md -rotate-1"
                      />
                    )}
                    {lineIdx === 0 && wordIdx === 0 ? (
                      <CinematicType effect="slit-scan" duration={720} ease="outOfCut">
                        {word}
                      </CinematicType>
                    ) : (
                      word
                    )}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h1>

        {/* Handwritten Director Annotation with Blur-Resolve */}
        <motion.p
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: BEZIER.arrive, delay: 0.58 }}
          className="font-hand text-sm sm:text-base text-[#E5B84B] mb-5 z-10 -rotate-1"
        >
          <CinematicType effect="blur-resolve" duration={780} delay={350} ease="outOfCut">
            one take. real compilation. instant verdict.
          </CinematicType>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: BEZIER.arrive, delay: 0.38 }}
          className="text-base sm:text-xl text-[#8E8E93] leading-relaxed max-w-2xl mb-7 font-normal z-10"
        >
          An atmospheric coding theater where real compilation meets on-device AI critiques, regional meme reactions, and live multiplayer showdowns.
        </motion.p>

        {resumeBanner}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: BEZIER.settle, delay: 0.48 }}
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

        {/* Cinematic Odometer Counters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: BEZIER.settle, delay: 0.65 }}
          className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6 z-10"
        >
          <div className="px-4 py-2.5 rounded-2xl smoked-glass flex items-baseline gap-2.5">
            <span className="tabular-nums font-display text-2xl sm:text-3xl text-[#F5F2EB]">
              <CinematicType effect="odometer" duration={950} delay={450} ease="roll">
                700
              </CinematicType>
              +
            </span>
            <span className="credit-label">PROBLEMS</span>
          </div>
          <div className="px-4 py-2.5 rounded-2xl smoked-glass flex items-baseline gap-2.5">
            <span className="tabular-nums font-display text-2xl sm:text-3xl text-[#F5F2EB]">
              <CinematicType effect="odometer" duration={850} delay={550} ease="roll">
                8
              </CinematicType>
            </span>
            <span className="credit-label">LANGUAGES</span>
          </div>
          <a
            href="https://www.instagram.com/code_lol_official?bqrl=d3hzdGYzYW92c3hq"
            target="_blank"
            rel="noopener noreferrer"
            className="credit-label px-4 py-3 rounded-2xl smoked-glass hover:text-[#E5B84B] transition-colors"
          >
            @code_lol_official
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
