'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { BEZIER } from '@/lib/cinematic/ease';
import { CinematicType } from '@/components/CinematicType';
import { Hero3DStage } from '@/components/Hero3DStage';

export function HomeHeroClient({ resumeBanner }: { resumeBanner: React.ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.82, 1], [1, 0.9, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[calc(100vh-5.5rem)] flex items-center py-6 sm:py-10"
    >
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center"
      >
        {/* Left Column: Architectural Typography & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: BEZIER.outOfCut }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full smoked-glass mb-6"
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
              duration={820}
              ease="roll"
              className="credit-label text-[#8E8E93]"
            >
              CODELOL STUDIO // 3D ARENA
            </CinematicType>
          </motion.div>

          <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] font-bold leading-[1.02] tracking-[-0.04em] text-[#F5F2EB] mb-5">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: BEZIER.outOfCut, delay: 0.08 }}
              className="block"
            >
              <CinematicType effect="blur-resolve" duration={680} ease="outOfCut">
                Write Code.
              </CinematicType>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: BEZIER.outOfCut, delay: 0.18 }}
              className="block"
            >
              Face The{' '}
              <span className="bg-gradient-to-r from-[#E5B84B] via-[#F5E0A3] to-[#E5B84B] bg-clip-text text-transparent">
                Critic.
              </span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: BEZIER.arrive, delay: 0.28 }}
            className="text-base sm:text-lg text-[#8E8E93] leading-relaxed max-w-xl mb-7 font-normal"
          >
            Real multi-language compilation paired with on-device AI critiques, regional meme reactions, and live multiplayer coding battles.
          </motion.p>

          {resumeBanner}

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: BEZIER.settle, delay: 0.36 }}
            className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-1"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/playground"
                className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F5F2EB] hover:bg-[#E5B84B] text-[#08080A] font-bold py-3.5 px-7 rounded-full transition-colors text-sm sm:text-base shadow-[0_0_36px_rgba(229,184,75,0.22)]"
              >
                <span>Enter The Studio</span>
                <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/learn"
                className="w-full sm:w-auto inline-flex items-center justify-center smoked-glass hover:border-[#E5B84B]/45 text-[#F5F2EB] font-semibold py-3.5 px-6 rounded-full transition-colors text-sm sm:text-base"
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

          {/* Sleek Telemetry Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: BEZIER.settle, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <div className="px-4 py-2 rounded-2xl smoked-glass flex items-baseline gap-2">
              <span className="tabular-nums font-display text-xl sm:text-2xl font-bold text-[#F5F2EB]">
                <CinematicType effect="odometer" duration={900} delay={350} ease="roll">
                  700
                </CinematicType>
                +
              </span>
              <span className="credit-label">PROBLEMS</span>
            </div>
            <div className="px-4 py-2 rounded-2xl smoked-glass flex items-baseline gap-2">
              <span className="tabular-nums font-display text-xl sm:text-2xl font-bold text-[#F5F2EB]">
                <CinematicType effect="odometer" duration={800} delay={450} ease="roll">
                  8
                </CinematicType>
              </span>
              <span className="credit-label">LANGUAGES</span>
            </div>
            <a
              href="https://www.instagram.com/code_lol_official?bqrl=d3hzdGYzYW92c3hq"
              target="_blank"
              rel="noopener noreferrer"
              className="credit-label px-4 py-2.5 rounded-2xl smoked-glass hover:text-[#E5B84B] transition-colors"
            >
              @code_lol_official
            </a>
          </motion.div>
        </div>

        {/* Right Column: Live Interactive Three.js 3D Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: BEZIER.outOfCut, delay: 0.15 }}
          className="lg:col-span-5 relative rounded-3xl smoked-glass border border-white/[0.1] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        >
          {/* Top specular hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent z-20"
          />

          {/* Cinema HUD Corner Telemetry */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between z-20">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/10 font-mono text-[10px] tracking-widest uppercase text-[#E5B84B]">
              <Sparkles size={11} />
              3D CORE // LIVE
            </span>
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#8E8E93] bg-black/40 px-2.5 py-1 rounded-full border border-white/10">
              ACES FILMIC
            </span>
          </div>

          <Hero3DStage />

          <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#8E8E93]">
              MOVE CURSOR TO ORBIT
            </span>
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#8E8E93]">
              WEBGL 2.0
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
