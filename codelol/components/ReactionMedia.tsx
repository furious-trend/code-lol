'use client';

import React from 'react';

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
  if (isVideoUrl(src)) {
    return (
      <video
        key={src}
        src={src}
        autoPlay
        loop
        muted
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
