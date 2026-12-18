// agent-notes: { ctx: "IMAX Noir Screening Room Roast/Appreciation Card with live theater mood shift", deps: ["@/lib/moodToGif", "@/components/Bugsy", "@/components/AtmosphericCanvas", "framer-motion"], state: active, last: "antigravity@2026-12-18" }
'use client';

import { useEffect } from 'react';
import { RoastMood } from '@/lib/moodToGif';
import { Bugsy } from './Bugsy';
import { ReactionMedia } from './ReactionMedia';
import { dispatchTheaterMood } from './AtmosphericCanvas';
import { motion } from 'framer-motion';
import { BEZIER } from '@/lib/cinematic/ease';
import { CinematicType } from '@/components/CinematicType';

interface RoastCardProps {
  roast: string;
  fix: string;
  mood: RoastMood;
  gifUrl: string;
  output?: string;
  language?: string;
  source?: 'browser-ai' | 'server-fallback';
  verdict?: 'praise' | 'roast';
  onDismiss: () => void;
  onReplayAudio?: () => void;
}

export function RoastCard({
  roast,
  fix,
  mood,
  gifUrl,
  output,
  source,
  verdict,
  onDismiss,
  onReplayAudio,
}: RoastCardProps) {
  const isAppreciation = verdict === 'praise' || (!fix && mood === 'happy');

  useEffect(() => {
    dispatchTheaterMood(isAppreciation ? 'praise' : 'roast');
    return () => {
      dispatchTheaterMood('neutral');
    };
  }, [isAppreciation, roast, gifUrl]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, ease: BEZIER.outOfCut }}
      className="flex flex-col sm:flex-row gap-4 items-start w-full"
    >
      {/* Bugsy Avatar */}
      <div className="hidden sm:flex flex-col items-center gap-2 pt-3 shrink-0">
        <Bugsy size={74} mood={isAppreciation ? 'happy' : 'laughing'} />
      </div>

      {/* Private Screening Room Card */}
      <div
        className={`relative flex flex-col smoked-glass rounded-3xl overflow-hidden flex-1 min-h-[150px] w-full ${
          isAppreciation
            ? 'border-[#E5B84B]/45 shadow-[0_0_50px_rgba(229,184,75,0.16)]'
            : 'border-[#FF2E3B]/45 shadow-[0_0_50px_rgba(255,46,59,0.16)]'
        }`}
      >
        <div
          className={`border-b border-white/[0.08] p-3 px-4 flex items-center justify-between shrink-0 ${
            isAppreciation ? 'bg-[#E5B84B]/12' : 'bg-[#FF2E3B]/12'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="sm:hidden">
              <Bugsy size={24} mood={isAppreciation ? 'happy' : 'laughing'} />
            </span>
            <span
              className={`credit-label ${
                isAppreciation ? 'text-[#E5B84B]' : 'text-[#FF2E3B]'
              }`}
            >
              <span aria-hidden="true">{isAppreciation ? '★ ' : '🔥 '}</span>
              {isAppreciation ? 'NOW PLAYING // APPLAUSE' : 'NOW PLAYING // ROAST'}
            </span>
            {source === 'browser-ai' && (
              <span
                className="text-[10px] px-2 py-0.5 rounded-full border border-white/15 bg-white/[0.06] text-[#F5F2EB] font-mono"
                aria-label="On-device AI"
              >
                <span aria-hidden="true">🧠 on-device AI</span>
              </span>
            )}
          </div>
          <div className="flex gap-3">
            {onReplayAudio && (
              <button
                onClick={onReplayAudio}
                aria-label="Replay audio"
                className="text-xs text-[#E5B84B] hover:text-[#F5F2EB] transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span aria-hidden="true">🔊</span> Replay
              </button>
            )}
            <button
              onClick={() => {
                dispatchTheaterMood('neutral');
                onDismiss();
              }}
              aria-label="Dismiss roast"
              className="text-xs font-semibold px-3 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-[#F5F2EB] transition-colors cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>

        <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-5 relative">
          {/* Slamming Verdict Stamp (cinematic-skill signature beat) */}
          <motion.div
            initial={{ scale: 2.1, opacity: 0, rotate: -14 }}
            animate={{ scale: 1, opacity: 0.9, rotate: -5 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18, delay: 0.12 }}
            className={`self-end px-3 py-0.5 border-2 rounded font-display text-base tracking-widest uppercase select-none pointer-events-none ${
              isAppreciation
                ? 'border-[#E5B84B] text-[#E5B84B] bg-[#E5B84B]/10'
                : 'border-[#FF2E3B] text-[#FF2E3B] bg-[#FF2E3B]/10'
            }`}
          >
            {isAppreciation ? 'PASSED' : 'ROASTED'}
          </motion.div>

          {output && (
            <div className="p-3.5 bg-[#08080A]/90 border border-white/[0.08] rounded-2xl">
              <span className="credit-label text-[#8E8E93] block mb-1.5">
                Execution Output (scroll to see more)
              </span>
              <pre className="text-xs sm:text-sm text-[#F5F2EB] font-mono whitespace-pre-wrap break-words max-h-36 overflow-y-auto custom-scrollbar">
                {output}
              </pre>
            </div>
          )}

          {roast && (
            <p className="font-display text-lg sm:text-xl font-bold text-[#F5F2EB] leading-snug text-center px-1 tracking-wide">
              &quot;
              <CinematicType effect="blur-resolve" duration={560} ease="outOfCut">
                {roast}
              </CinematicType>
              &quot;
            </p>
          )}

          {gifUrl && (
            <div
              className={`w-full rounded-2xl overflow-hidden border bg-[#08080A] flex justify-center ${
                isAppreciation
                  ? 'border-[#E5B84B]/35 shadow-[0_0_32px_rgba(229,184,75,0.14)]'
                  : 'border-[#FF2E3B]/35 shadow-[0_0_32px_rgba(255,46,59,0.14)]'
              }`}
            >
              <ReactionMedia
                src={gifUrl}
                alt="Bugsy reacting to your code"
                className="w-full h-auto object-contain max-h-[300px]"
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
