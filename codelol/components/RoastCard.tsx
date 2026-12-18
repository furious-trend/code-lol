// agent-notes: { ctx: "Hello Monday inspired elastic Roast/Appreciation Card", deps: ["@/lib/moodToGif", "@/components/Bugsy", "framer-motion"], state: active, last: "antigravity@2026-12-18" }
import { RoastMood } from '@/lib/moodToGif';
import { Bugsy } from './Bugsy';
import { ReactionMedia } from './ReactionMedia';
import { motion } from 'framer-motion';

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

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className="flex flex-col sm:flex-row gap-4 items-start w-full"
    >
      {/* Bugsy Avatar */}
      <div className="hidden sm:flex flex-col items-center gap-2 pt-3 shrink-0">
        <Bugsy size={76} mood={isAppreciation ? 'happy' : 'laughing'} />
      </div>

      {/* Editorial Speech Card */}
      <div
        className={`relative flex flex-col border-[1.5px] border-[#0D0D0D] rounded-3xl overflow-hidden bg-white flex-1 min-h-[150px] w-full transition-shadow ${
          isAppreciation
            ? 'shadow-[6px_6px_0_#C8FF00]'
            : 'shadow-[6px_6px_0_#FF4D4D]'
        }`}
      >
        <div
          className={`border-b-[1.5px] border-[#0D0D0D] p-2.5 px-4 flex items-center justify-between shrink-0 ${
            isAppreciation ? 'bg-[#C8FF00] text-[#0D0D0D]' : 'bg-[#FF4D4D] text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="sm:hidden">
              <Bugsy size={24} mood={isAppreciation ? 'happy' : 'laughing'} />
            </span>
            <span className="font-display text-xs font-extrabold uppercase tracking-wider">
              <span aria-hidden="true">{isAppreciation ? '✨ ' : '🔥 '}</span>
              {isAppreciation ? 'Bugsy Applauds!' : 'Roast Time!'}
            </span>
            {source === 'browser-ai' && (
              <span
                className="text-[10px] px-2 py-0.5 rounded-full border border-[#0D0D0D]/30 bg-white/90 text-[#0D0D0D] font-mono font-semibold"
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
                className="text-xs font-bold underline underline-offset-2 hover:opacity-80 transition-opacity flex items-center gap-1 cursor-pointer"
              >
                <span aria-hidden="true">🔊</span> Replay
              </button>
            )}
            <button
              onClick={onDismiss}
              aria-label="Dismiss roast"
              className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#0D0D0D] text-white hover:bg-[#2D5BFF] transition-colors cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>

        <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-4">
          {output && (
            <div className="p-3.5 bg-[#111114] border border-[#0D0D0D] rounded-2xl">
              <span className="text-[10px] text-[#C8FF00] font-mono font-bold uppercase block mb-1.5">
                Execution Output (scroll to see more)
              </span>
              <pre className="text-xs sm:text-sm text-[#F4F4F6] font-mono whitespace-pre-wrap break-words max-h-36 overflow-y-auto custom-scrollbar">
                {output}
              </pre>
            </div>
          )}

          {roast && (
            <p className="font-display text-lg sm:text-xl font-bold text-[#0D0D0D] leading-snug text-center px-1">
              &quot;{roast}&quot;
            </p>
          )}

          {gifUrl && (
            <div className="w-full rounded-2xl overflow-hidden border-[1.5px] border-[#0D0D0D] bg-[#111114] flex justify-center">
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
