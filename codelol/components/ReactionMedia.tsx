'use client';

import React, { useEffect, useRef, useState } from 'react';
import { stopMemeSound } from '@/hooks/useMemeSound';

interface ReactionMediaProps {
  src: string;
  alt: string;
  className?: string;
}

export function isVideoUrl(url: string): boolean {
  const cleanUrl = url.split('?')[0].split('#')[0].toLowerCase();
  return cleanUrl.endsWith('.mp4') || cleanUrl.endsWith('.webm') || cleanUrl.endsWith('.mov');
}

export function toPlayableMediaUrl(url: string): string {
  if (url.startsWith('https://huggingface.co/datasets/shafiqahmed0075/codelol-media/')) {
    return `/api/meme?url=${encodeURIComponent(url)}`;
  }
  return url;
}

export function ReactionMedia({ src, alt, className }: ReactionMediaProps) {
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
        <div className="p-4 text-xs text-zinc-400 text-center">
          Meme video could not be loaded.
        </div>
      );
    }

    return (
      <div className="relative w-full flex justify-center min-h-[160px] items-center">
        {!isVideoReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/80 text-xs text-zinc-400 font-mono animate-pulse pointer-events-none">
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
          onEnded={() => setHasFinished(true)}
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
            className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-amber-500/50 text-amber-300 text-xs font-semibold shadow-lg transition-colors"
          >
            🔊 Tap for sound
          </button>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
    />
  );
}
