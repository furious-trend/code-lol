// agent-notes: { ctx: "Persistent 2-slot preloaded MP4 video pool for instant roast/appreciation playback", deps: ["@/lib/memeVideoPool", "@/hooks/useMemeSound", "lucide-react"], state: "active", last: "antigravity@2026-12-22" }
'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { stopMemeSound } from '@/hooks/useMemeSound';
import { MemeSlotKind, pickSlotVideoUrl } from '@/lib/memeVideoPool';

interface SlotState {
  url: string;
  retries: number;
  failed: boolean;
  dirty: boolean;
}

const INITIAL_SLOT: SlotState = {
  url: '',
  retries: 0,
  failed: false,
  dirty: false,
};

interface MemeVideoPoolProps {
  /** Which preloaded slot to promote right now, or null while idle/compiling */
  activeSlot: MemeSlotKind | null;
  /** Active humor/roast language preference */
  humorPref?: string;
  /** Increment on every Run Code click so missing/failed slots refill during compile */
  runTrigger?: number;
  /** Called once when the active meme video finishes playing */
  onEnded?: () => void;
  className?: string;
}

export function MemeVideoPool({
  activeSlot,
  humorPref = 'general',
  runTrigger = 0,
  onEnded,
  className = 'h-auto max-h-[300px] w-full object-contain',
}: MemeVideoPoolProps) {
  const [slots, setSlots] = useState<Record<MemeSlotKind, SlotState>>({
    roast: INITIAL_SLOT,
    appreciate: INITIAL_SLOT,
  });
  const [isBuffering, setIsBuffering] = useState(false);
  const [needsUnmuteTap, setNeedsUnmuteTap] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  const videoRefs = useRef<Record<MemeSlotKind, HTMLVideoElement | null>>({
    roast: null,
    appreciate: null,
  });
  const failedUrlsRef = useRef<Set<string>>(new Set());
  const prevActiveSlotRef = useRef<MemeSlotKind | null>(null);
  const replacementTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initializedRef = useRef(false);
  const rotatedOnEndRef = useRef<MemeSlotKind | null>(null);
  const humorPrefRef = useRef(humorPref);

  const clearReplacementTimer = useCallback(() => {
    if (replacementTimerRef.current !== null) {
      clearTimeout(replacementTimerRef.current);
      replacementTimerRef.current = null;
    }
  }, []);

  const populateMissingSlots = useCallback((lang: string, forceBoth = false) => {
    setSlots((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const kind of ['roast', 'appreciate'] as const) {
        if (forceBoth || !prev[kind].url || prev[kind].failed) {
          const url = pickSlotVideoUrl(kind, lang, failedUrlsRef.current);
          next[kind] = {
            url,
            retries: 0,
            failed: !url,
            dirty: false,
          };
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, []);

  const rotateDirtySlots = useCallback((excludeSlot: MemeSlotKind | null) => {
    clearReplacementTimer();
    const lang = humorPrefRef.current;
    setSlots((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const kind of ['roast', 'appreciate'] as const) {
        if (kind !== excludeSlot && (prev[kind].dirty || !prev[kind].url || prev[kind].failed)) {
          const exclude = new Set(failedUrlsRef.current);
          if (prev[kind].url) exclude.add(prev[kind].url);
          const url = pickSlotVideoUrl(kind, lang, exclude);
          next[kind] = {
            url,
            retries: 0,
            failed: !url,
            dirty: false,
          };
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [clearReplacementTimer]);

  // 1. Preload the 2 slots only after initial UI settles (requestIdleCallback + setTimeout fallback)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')) return;

    const startPreload = () => {
      initializedRef.current = true;
      populateMissingSlots(humorPrefRef.current, true);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(startPreload, { timeout: 1200 });
      return () => {
        if (typeof win.cancelIdleCallback === 'function') {
          win.cancelIdleCallback(idleId);
        }
      };
    }

    const timerId = window.setTimeout(startPreload, 300);
    return () => window.clearTimeout(timerId);
  }, [populateMissingSlots]);

  // Refresh inactive slots if humor language changes after initial settle
  useEffect(() => {
    const prevLang = humorPrefRef.current;
    humorPrefRef.current = humorPref;
    if (!initializedRef.current || prevLang === humorPref) return;
    failedUrlsRef.current.clear();
    setSlots((prev) => ({
      roast:
        activeSlot === 'roast'
          ? { ...prev.roast, dirty: true }
          : { url: pickSlotVideoUrl('roast', humorPref), retries: 0, failed: false, dirty: false },
      appreciate:
        activeSlot === 'appreciate'
          ? { ...prev.appreciate, dirty: true }
          : { url: pickSlotVideoUrl('appreciate', humorPref), retries: 0, failed: false, dirty: false },
    }));
  }, [humorPref, activeSlot]);

  // 2. When user clicks Run Code, refill any missing, failed, or previously played (dirty) slot immediately while compile is in flight
  useEffect(() => {
    if (runTrigger <= 0) return;
    initializedRef.current = true;
    setHasEnded(false);
    rotateDirtySlots(null);
  }, [runTrigger, rotateDirtySlots]);

  // 3. Instant Playback Swap on Result
  useEffect(() => {
    const prevActive = prevActiveSlotRef.current;
    prevActiveSlotRef.current = activeSlot;

    // Pause previously active video & immediately rotate it to a fresh unseen meme
    if (prevActive && prevActive !== activeSlot) {
      const prevVideo = videoRefs.current[prevActive];
      if (prevVideo) {
        prevVideo.pause();
        prevVideo.muted = true;
      }
      if (rotatedOnEndRef.current === prevActive) {
        rotatedOnEndRef.current = null;
      } else {
        setSlots((prev) => {
          const current = prev[prevActive];
          const exclude = new Set(failedUrlsRef.current);
          if (current.url) exclude.add(current.url);
          const nextUrl = pickSlotVideoUrl(prevActive, humorPrefRef.current, exclude);
          if (!nextUrl || nextUrl === current.url) {
            return {
              ...prev,
              [prevActive]: { ...current, dirty: true },
            };
          }
          return {
            ...prev,
            [prevActive]: {
              url: nextUrl,
              retries: 0,
              failed: false,
              dirty: false,
            },
          };
        });
      }
      setHasEnded(false);
    }

    clearReplacementTimer();

    if (!activeSlot) {
      setIsBuffering(false);
      setNeedsUnmuteTap(false);
      setHasEnded(false);
      return;
    }

    if (hasEnded) {
      return;
    }

    // Ensure the active slot has a URL if compile finished before idle callback
    const currentSlot = slots[activeSlot];
    if (!currentSlot.url && !currentSlot.failed) {
      populateMissingSlots(humorPrefRef.current, false);
      return;
    }

    if (currentSlot.failed || !currentSlot.url) {
      setIsBuffering(false);
      setNeedsUnmuteTap(false);
      return;
    }

    const video = videoRefs.current[activeSlot];
    if (!video) return;

    stopMemeSound();
    setNeedsUnmuteTap(false);
    setIsBuffering(video.readyState < 3);

    try {
      video.currentTime = 0;
    } catch {
      // Ignore if metadata not yet loaded
    }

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
      playPromise.catch((err: unknown) => {
        const isNotAllowed =
          err instanceof DOMException
            ? err.name === 'NotAllowedError'
            : true;
        video.muted = true;
        if (!userMuted && isNotAllowed) {
          setNeedsUnmuteTap(true);
        }
        video.play().catch(() => {});
      });
    }

    // Fallback timer (~1.5s) to rotate any dirty inactive slot even if onCanPlayThrough already fired earlier
    replacementTimerRef.current = setTimeout(() => {
      rotateDirtySlots(activeSlot);
    }, 1500);

    return () => {
      clearReplacementTimer();
    };
  }, [activeSlot, slots, hasEnded, clearReplacementTimer, populateMissingSlots, rotateDirtySlots]);

  const handleSlotError = (kind: MemeSlotKind) => {
    setSlots((prev) => {
      const slot = prev[kind];
      if (slot.url) {
        failedUrlsRef.current.add(slot.url);
      }
      if (slot.retries >= 2) {
        return {
          ...prev,
          [kind]: { ...slot, failed: true },
        };
      }
      const nextUrl = pickSlotVideoUrl(kind, humorPrefRef.current, failedUrlsRef.current);
      if (!nextUrl) {
        return {
          ...prev,
          [kind]: { ...slot, failed: true },
        };
      }
      return {
        ...prev,
        [kind]: {
          url: nextUrl,
          retries: slot.retries + 1,
          failed: false,
          dirty: false,
        },
      };
    });
  };

  const handleSlotEnded = useCallback((kind: MemeSlotKind) => {
    const video = videoRefs.current[kind];
    if (video) {
      video.pause();
      video.muted = true;
    }
    setHasEnded(true);
    setIsBuffering(false);
    setNeedsUnmuteTap(false);
    rotatedOnEndRef.current = kind;
    // Rotate the finished slot to the next unseen meme from the shuffle bag
    setSlots((prev) => {
      const current = prev[kind];
      const exclude = new Set(failedUrlsRef.current);
      if (current.url) exclude.add(current.url);
      const nextUrl = pickSlotVideoUrl(kind, humorPrefRef.current, exclude);
      return {
        ...prev,
        [kind]: {
          url: nextUrl,
          retries: 0,
          failed: !nextUrl,
          dirty: false,
        },
      };
    });
    onEnded?.();
  }, [onEnded]);

  const activeIsVisible =
    !hasEnded &&
    activeSlot !== null &&
    Boolean(slots[activeSlot].url) &&
    !slots[activeSlot].failed;

  return (
    <div
      className={
        activeIsVisible
          ? 'relative mt-3 flex w-full justify-center overflow-hidden rounded-card border border-line bg-background'
          : 'pointer-events-none relative h-0 w-full overflow-hidden'
      }
      aria-hidden={!activeIsVisible}
    >
      {activeIsVisible && isBuffering && (
        <div className="pointer-events-none absolute inset-0 z-10 flex min-h-[160px] items-center justify-center bg-background/80 font-mono text-small text-muted motion-safe:animate-pulse">
          Loading meme...
        </div>
      )}

      {(['roast', 'appreciate'] as const).map((kind) => {
        const slot = slots[kind];
        const isActive = activeSlot === kind && Boolean(slot.url) && !slot.failed;

        return (
          <video
            key={kind}
            ref={(el) => {
              videoRefs.current[kind] = el;
            }}
            src={slot.url || undefined}
            muted={!isActive || hasEnded}
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            onContextMenu={(e) => e.preventDefault()}
            aria-label={kind === 'roast' ? 'Bugsy roast reaction video' : 'Bugsy appreciation reaction video'}
            className={className}
            style={
              isActive && !hasEnded
                ? { position: 'relative', opacity: 1, pointerEvents: 'auto' }
                : { position: 'absolute', opacity: 0, pointerEvents: 'none', inset: 0 }
            }
            onCanPlay={() => {
              if (isActive && !hasEnded) {
                setIsBuffering(false);
              }
            }}
            onCanPlayThrough={() => {
              if (isActive && !hasEnded) {
                setIsBuffering(false);
                rotateDirtySlots(kind);
              }
            }}
            onEnded={() => {
              if (isActive) {
                handleSlotEnded(kind);
              }
            }}
            onError={() => {
              if (slot.url) {
                handleSlotError(kind);
              }
            }}
          />
        );
      })}

      {activeIsVisible && needsUnmuteTap && activeSlot && (
        <button
          type="button"
          onClick={() => {
            const video = videoRefs.current[activeSlot];
            if (video) {
              video.muted = false;
              video.play().catch(() => {});
            }
            setNeedsUnmuteTap(false);
          }}
          className="focus-ring absolute right-2 top-2 z-20 inline-flex min-h-9 items-center gap-1.5 rounded-control border border-warning/40 bg-surface px-2.5 py-1 text-small font-semibold text-warning shadow-card transition-colors hover:bg-warning/10"
        >
          <Volume2 size={13} aria-hidden="true" />
          Tap for sound
        </button>
      )}
    </div>
  );
}
