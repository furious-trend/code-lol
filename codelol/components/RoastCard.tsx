// agent-notes: { ctx: "Roast speech-bubble card showing Bugsy, roast, output and reaction media in workbench tokens", deps: ["@/lib/moodToGif", "@/components/Bugsy", "./ReactionMedia", "lucide-react"], state: "active", last: "antigravity@2026-12-22" }
import { CheckCircle2, Flame, Volume2 } from 'lucide-react';
import { RoastMood } from '@/lib/moodToGif';
import { Bugsy } from './Bugsy';
import { ReactionMedia } from './ReactionMedia';

interface RoastCardProps {
  roast: string;
  fix: string;
  hint?: string;
  mood: RoastMood;
  gifUrl: string;
  output?: string;
  language?: string;
  source?: 'browser-ai' | 'server-fallback';
  hideMedia?: boolean;
  onDismiss: () => void;
  onReplayAudio?: () => void;
}

export function RoastCard({ roast, fix, hint, gifUrl, output, source, hideMedia = false, onDismiss, onReplayAudio }: RoastCardProps) {
  return (
    <div className="flex w-full flex-col items-start gap-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500 sm:flex-row">
      {/* Bugsy Avatar */}
      <div className="hidden flex-col items-center gap-2 pt-4 sm:flex">
        <Bugsy size={80} mood={fix ? 'laughing' : 'happy'} />
      </div>

      {/* Speech Bubble Card */}
      <div className="relative flex min-h-[150px] w-full flex-1 flex-col overflow-hidden rounded-card border border-warning/40 bg-surface shadow-card">
        {/* Speech Bubble Tail (Desktop) */}
        <div
          aria-hidden="true"
          className="absolute -left-2 top-8 hidden h-4 w-4 -rotate-45 border-l border-t border-warning/40 bg-surface sm:block"
        />

        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-warning/30 bg-warning/10 px-4 py-2">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="sm:hidden">
              <Bugsy size={24} mood={fix ? 'laughing' : 'happy'} />
            </span>
            <span className="inline-flex items-center gap-1.5 font-display text-small font-semibold text-warning">
              {!fix ? (
                <CheckCircle2 size={14} aria-hidden="true" />
              ) : (
                <Flame size={14} aria-hidden="true" />
              )}
              {!fix ? 'Bugsy Says...' : 'Roast Time!'}
            </span>
            {source === 'browser-ai' && (
              <span
                className="rounded-control border border-accent-strong/40 bg-accent-soft px-1.5 py-0.5 font-mono text-label text-accent-strong"
                aria-label="On-device AI"
              >
                On-device AI
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {onReplayAudio && (
              <button
                type="button"
                onClick={onReplayAudio}
                aria-label="Replay audio"
                className="focus-ring inline-flex min-h-9 items-center gap-1 rounded-control px-1.5 text-label font-medium text-warning transition-colors hover:bg-warning/10"
              >
                <Volume2 size={13} aria-hidden="true" />
                <span className="hidden sm:inline">Replay</span>
              </button>
            )}
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss roast"
              className="focus-ring inline-flex min-h-9 items-center rounded-control px-2 text-label font-medium text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
            >
              Dismiss
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">
          {output && (
            <div className="rounded-control border border-line bg-background p-3">
              <span className="mb-1 block font-mono text-label font-medium text-warning">
                Execution Output (scroll to see more)
              </span>
              <pre className="custom-scrollbar max-h-36 overflow-y-auto whitespace-pre-wrap break-words font-mono text-small text-foreground">
                {output}
              </pre>
            </div>
          )}

          {roast && (
            <p className="text-center font-display text-section font-semibold leading-snug text-foreground">
              &quot;{roast}&quot;
            </p>
          )}

          {hint && (
            <div className="rounded-control border border-accent-strong/30 bg-accent-soft/40 p-3">
              <span className="mb-1 block font-mono text-label font-semibold text-accent-strong">
                Bugsy Hint
              </span>
              <p className="text-small text-foreground">{hint}</p>
            </div>
          )}

          {gifUrl && !hideMedia && (
            <div className="flex w-full justify-center overflow-hidden rounded-card border border-line bg-background">
              <ReactionMedia
                src={gifUrl}
                alt="Bugsy reacting to your code"
                className="h-auto max-h-[300px] w-full object-contain"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
