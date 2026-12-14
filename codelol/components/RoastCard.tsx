// agent-notes: { ctx: "Comic speech-bubble card displaying Bugsy, roast, fix, and gif with dynamic language support", deps: ["@/lib/moodToGif", "@/components/Bugsy"], state: active, last: "dani@2026-11-27" }
import { RoastMood } from '@/lib/moodToGif';
import Editor from '@monaco-editor/react';
import { Bugsy } from './Bugsy';
import { motion } from 'framer-motion';

interface RoastCardProps {
  roast: string;
  fix: string;
  mood: RoastMood;
  gifUrl: string;
  output?: string;
  language?: string;
  source?: 'browser-ai' | 'server-fallback';
  onDismiss: () => void;
  onReplayAudio?: () => void;
}

export function RoastCard({ roast, fix, gifUrl, output, language = 'javascript', source, onDismiss, onReplayAudio }: RoastCardProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start w-full motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 duration-500">
      
      {/* Bugsy Avatar */}
      <div className="hidden sm:flex flex-col items-center gap-2 pt-4">
        <Bugsy size={80} mood={fix ? 'laughing' : 'happy'} />
      </div>

      {/* Speech Bubble Card */}
      <div className="relative flex flex-col border-2 border-amber-500/50 rounded-2xl overflow-hidden bg-zinc-900/90 shadow-[4px_4px_0px_0px_rgba(245,158,11,0.3)] flex-1 min-h-[150px] -rotate-1 hover:rotate-0 transition-transform duration-300 w-full">
        
        {/* Speech Bubble Tail (Desktop) */}
        <div className="absolute hidden sm:block top-8 -left-3 w-4 h-4 bg-zinc-900 border-l-2 border-t-2 border-amber-500/50 -rotate-45" />

        <div className="bg-amber-950/30 border-b-2 border-amber-500/20 p-2 px-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="sm:hidden"><Bugsy size={24} mood={fix ? 'laughing' : 'happy'} /></span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              {/* Critical fix: hide decorative emoji from AT (Dani #3) */}
              <span aria-hidden="true">{!fix ? '✅ ' : '🔥 '}</span>
              {!fix ? 'Bugsy Says...' : 'Roast Time!'}
            </span>
            {source && (
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-mono ${
                source === 'browser-ai'
                  ? 'border-purple-500/40 text-purple-400 bg-purple-900/20'
                  : 'border-zinc-600 text-zinc-500'
              }`} aria-label={source === 'browser-ai' ? 'On-device AI' : 'Server AI'}>
                <span aria-hidden="true">{source === 'browser-ai' ? '🧠 on-device AI' : '☁ server'}</span>
              </span>
            )}
          </div>
          <div className="flex gap-4">
            {onReplayAudio && (
              /* Critical fix: clean accessible name, emoji aria-hidden (Dani #3) */
              <button
                onClick={onReplayAudio}
                aria-label="Replay audio"
                className="text-xs text-amber-400 hover:text-amber-200 transition-colors flex items-center gap-1"
              >
                <span aria-hidden="true">🔊</span> Replay
              </button>
            )}
            <button
              onClick={onDismiss}
              aria-label="Dismiss roast"
              className="text-xs text-amber-500 hover:text-amber-300 transition-colors font-bold"
            >
              Dismiss
            </button>
          </div>
        </div>
        
        <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-5">
          {output && (
            <div className="mt-2 p-3 bg-black border border-amber-500/20 rounded-xl">
              <span className="text-[10px] text-amber-400 font-mono uppercase block mb-1">Execution Output (scroll to see more)</span>
              <pre className="text-xs sm:text-sm text-zinc-300 font-mono whitespace-pre-wrap break-words max-h-36 overflow-y-auto custom-scrollbar">{output}</pre>
            </div>
          )}

          {roast && (
            <p className="text-xl font-bold text-white leading-relaxed text-center">
              &quot;{roast}&quot;
            </p>
          )}
          
          {gifUrl && (
            <div className="w-full rounded-xl overflow-hidden border-2 border-amber-500/20 bg-zinc-950 flex justify-center">
              {/* Important fix: contextual alt text, reduced-motion guard (Dani #4 & #5) */}
              <motion.img 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                src={gifUrl} 
                alt="Bugsy reacting to your code"
                className="w-full h-auto object-contain max-h-[300px]" 
                onError={(e) => {
                  const target = e.currentTarget;
                  const match = target.src.match(/\/gifs\/.+/);
                  if (match && target.src !== match[0]) {
                    target.src = match[0];
                  }
                }}
              />
            </div>
          )}
          
          {fix && (
            <details className="mt-2 group">
              <summary className="text-sm text-amber-400 font-bold cursor-pointer hover:text-amber-300 mb-2 list-none flex items-center gap-2 bg-amber-500/10 p-2 rounded-lg inline-flex">
                <span className="group-open:rotate-90 transition-transform text-xs" aria-hidden="true">▶</span>
                SEE THE FIX
              </summary>
              <div className="border-2 border-amber-500/20 rounded-xl overflow-hidden h-48 bg-zinc-950">
                <Editor
                  height="100%"
                  language={language}
                  theme="vs-dark"
                  value={fix}
                  options={{
                    readOnly: true,
                    minimap: { enabled: false },
                    fontSize: 13,
                    fontFamily: 'var(--font-geist-mono), monospace',
                    padding: { top: 12, bottom: 12 },
                    scrollBeyondLastLine: false,
                    roundedSelection: false,
                  }}
                />
              </div>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}
