// agent-notes: { ctx: "AI roast controls with lazy model load, progress and cached/error states (roast language selector lives in header)", deps: ["@/lib/codelolAi", "lucide-react"], state: "active", last: "antigravity@2026-12-20" }
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AlertCircle, CheckCircle2, Cpu } from 'lucide-react';
import {
  getAiStatusSnapshot,
  subscribeAiStatus,
  loadAiModel,
  disposeAiModel,
  clearAiModelCache,
  isAiModelCached,
  type AiStatusSnapshot,
} from '@/lib/codelolAi';

import type { HumorPreference } from '@/lib/python/types';

export interface AiRoastControlsProps {
  humorPref?: HumorPreference;
  onHumorPrefChange?: (pref: HumorPreference) => void;
  language?: string;
  showAiMode?: boolean;
}

export function AiRoastControls({ showAiMode = true }: AiRoastControlsProps) {
  const [snapshot, setSnapshot] = useState<AiStatusSnapshot>(() => getAiStatusSnapshot());
  const [isCached, setIsCached] = useState(() => getAiStatusSnapshot().cached);

  useEffect(() => {
    isAiModelCached().then(setIsCached).catch(() => setIsCached(false));

    const unsubscribe = subscribeAiStatus((snap) => {
      setSnapshot(snap);
      if (snap.cached) setIsCached(true);
    });
    return unsubscribe;
  }, []);

  const handleEnable = useCallback(() => {
    loadAiModel().catch(() => {/* error reflected via subscribeAiStatus */});
  }, []);

  const handleRetry = useCallback(async () => {
    await disposeAiModel().catch(() => {});
    loadAiModel().catch(() => {});
  }, []);

  const handleClearCache = useCallback(() => {
    clearAiModelCache().then(() => setIsCached(false)).catch(() => {});
  }, []);

  if (!showAiMode) return null;

  const { status, progress, error } = snapshot;

  return (
    <div className="flex flex-col gap-2 rounded-card border border-line bg-surface p-3 text-small">
      <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-1.5">
        {status === 'idle' && (
          <button
            type="button"
            onClick={handleEnable}
            className="focus-ring flex min-h-9 flex-wrap items-center gap-2 rounded-control border border-accent-strong/40 bg-accent-soft px-3 py-1.5 font-medium text-accent-strong transition-colors hover:bg-accent/20"
          >
            <Cpu size={14} aria-hidden="true" />
            <span>Enable AI Roast Mode</span>
            <span className="font-normal text-faint">(~521 MB, cached after first load)</span>
          </button>
        )}

        {status === 'loading' && (
          <div className="flex flex-col gap-1.5">
            <progress
              aria-label="Loading AI model"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              value={progress}
              max={100}
              className="h-1.5 w-full rounded-full accent-[var(--color-accent)]"
            />
            <span className="text-accent-strong">
              Loading Roast AI: {progress}% — cached locally after first load
            </span>
          </div>
        )}

        {status === 'ready' && (
          <div className="flex items-center gap-2 text-success">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} aria-hidden="true" />
              AI Roast Mode active
            </span>
            {isCached && (
              <button
                type="button"
                onClick={handleClearCache}
                className="focus-ring ml-auto min-h-9 rounded-control border border-line px-2 py-0.5 text-label text-muted transition-colors hover:border-line-strong hover:text-foreground"
              >
                Clear Cached AI Model
              </button>
            )}
          </div>
        )}

        {status === 'error' && (
          <div className="flex items-center gap-2 text-danger">
            <span className="inline-flex items-center gap-1.5">
              <AlertCircle size={14} aria-hidden="true" />
              {error || 'Failed to load AI model'}
            </span>
            <button
              type="button"
              onClick={handleRetry}
              className="focus-ring ml-auto min-h-9 rounded-control border border-line px-2 py-0.5 text-label text-muted transition-colors hover:border-line-strong hover:text-foreground"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
