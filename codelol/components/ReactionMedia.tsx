'use client';

import React, { useEffect, useRef } from 'react';

interface ReactionMediaProps {
  src: string;
  alt: string;
  className?: string;
}

export function isVideoUrl(url: string): boolean {
  const cleanUrl = url.split('?')[0].split('#')[0].toLowerCase();
  return cleanUrl.endsWith('.mp4') || cleanUrl.endsWith('.webm') || cleanUrl.endsWith('.mov');
}

export function ReactionMedia({ src, alt, className }: ReactionMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isVideo = isVideoUrl(src);

  useEffect(() => {
    const video = videoRef.current;
    if (!isVideo || !video) return;

    let isMuted = false;
    let baseVolume = 1.0;
    try {
      isMuted = localStorage.getItem('sound_muted') === 'true';
      const storedVolume = localStorage.getItem('sound_volume');
      if (storedVolume !== null) {
        const parsed = parseFloat(storedVolume);
        if (!Number.isNaN(parsed)) baseVolume = parsed;
      }
    } catch {}

    video.muted = isMuted;
    video.volume = Math.min(1, Math.max(0, 0.8 * baseVolume));
    video.play().catch(() => {
      // If browser blocks unmuted autoplay, fallback to muted playback so the video still plays
      if (video) {
        video.muted = true;
        video.play().catch(() => {});
      }
    });
  }, [src, isVideo]);

  if (isVideo) {
    return (
      <video
        ref={videoRef}
        key={src}
        src={src}
        autoPlay
        loop
        controls
        playsInline
        aria-label={alt}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        const target = e.currentTarget;
        const match = target.src.match(/\/gifs\/.+/);
        if (match && target.src !== match[0]) {
          target.src = match[0];
        }
      }}
    />
  );
}
