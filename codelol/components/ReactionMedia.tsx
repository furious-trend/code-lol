// agent-notes: { ctx: "Reaction media renderer for gif and direct-streaming video memes with muted autoplay fallback", deps: ["@/hooks/useMemeSound", "@/lib/memeVideoPool", "lucide-react"], state: "active", last: "antigravity@2026-12-22" }
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { stopMemeSound } from '@/hooks/useMemeSound';
import { normalizeMemeVideoUrl } from '@/lib/memeVideoPool';

interface ReactionMediaProps {
  src: string;
  alt: string;
  className?: string;
  onEnded?: () => void;
}

export function isVideoUrl(url: string): boolean {
  const cleanUrl = url.split('?')[0].split('#')[0].toLowerCase();
  return cleanUrl.endsWith('.mp4') || cleanUrl.endsWith('.webm') || cleanUrl.endsWith('.mov');
}

export function toPlayableMediaUrl(url: string): string {
  return normalizeMemeVideoUrl(url);
}

export function ReactionMedia({ src, alt, className, onEnded }: ReactionMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isVideo = isVideoUrl(src);
  const playableSrc = isVideo ? toPlayableMediaUrl(src) : src;
  const [needsUnmuteTap, setNeedsUnmuteTap] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);

  useEffect(() => {
    setHasError(false);
    setNeedsUnmuteTap(false);
    setIsVideoReady(false);
    setHasFinished(false);
    if (isVideo) {
      // Video already has its own sound — stop any separate .mp3 audio
      stopMemeSound();
    }
  }, [src, isVideo]);

  const syncPlayAndAudio = () => {
    const video = videoRef.current;
    if (!video) return;

    let userMuted = false;
    let baseVolume = 1.0;
    try {
      userMuted = localStorage.getItem('sound_muted') === 'true';
      const storedVolume = localStorage.getItem('sound_volume');
      if (storedVolume !== null) {
        const parsed = parseFloat(storedVolume);
        if (!Number.isNaN(parsed)) baseVolume = parsed;
      }
    } catch {}

    video.volume = Math.min(1, Math.max(0, 0.8 * baseVolume));
    video.muted = userMuted;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser blocked unmuted autoplay: play muted so the video always plays, and offer 1-tap unmute
        if (!video) return;
        video.muted = true;
        if (!userMuted) {
          setNeedsUnmuteTap(true);
        }
        video.play().catch(() => {});
      });
    }
  };

  if (isVideo) {
    if (hasFinished) {
      return null;
    }

    if (hasError) {
      return (
        <div className="p-4 text-center text-small text-muted">
          Meme video could not be loaded.
        </div>
      );
    }

    return (
      <div className="relative flex min-h-[160px] w-full items-center justify-center">
        {!isVideoReady && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/80 font-mono text-small text-muted motion-safe:animate-pulse">
            Loading meme...
          </div>
        )}
        <video
          ref={videoRef}
          key={playableSrc}
          src={playableSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          onContextMenu={(e) => e.preventDefault()}
          aria-label={alt}
          className={className}
          onCanPlay={() => {
            setIsVideoReady(true);
            syncPlayAndAudio();
          }}
          onEnded={() => {
            setHasFinished(true);
            onEnded?.();
          }}
          onError={() => setHasError(true)}
        />
        {needsUnmuteTap && (
          <button
            type="button"
            onClick={() => {
              const video = videoRef.current;
              if (video) {
                video.muted = false;
                video.play().catch(() => {});
              }
              setNeedsUnmuteTap(false);
            }}
            className="focus-ring absolute right-2 top-2 inline-flex min-h-9 items-center gap-1.5 rounded-control border border-warning/40 bg-surface px-2.5 py-1 text-small font-semibold text-warning shadow-card transition-colors hover:bg-warning/10"
          >
            <Volume2 size={13} aria-hidden="true" />
            Tap for sound
          </button>
        )}
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} />;
}
