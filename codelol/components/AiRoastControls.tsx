// agent-notes: { ctx: "AI roast controls with lazy model load, progress, cached/error states and humor language toggle", deps: ["@/lib/codelolAi", "@/lib/humorLanguages", "lucide-react"], state: "active", last: "sato@2026-12-20" }
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AlertCircle, CheckCircle2, Cpu, Languages } from 'lucide-react';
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
import { HUMOR_LANGUAGES } from '@/lib/humorLanguages';

export interface AiRoastControlsProps {
  humorPref: HumorPreference;
  onHumorPrefChange: (pref: HumorPreference) => void;
  language?: string;
  showAiMode?: boolean;
}

export function AiRoastControls({ humorPref, onHumorPrefChange, language: _language, showAiMode = true }: AiRoastControlsProps) {
  const [snapshot, setSnapshot] = useState<AiStatusSnapshot>(() => getAiStatusSnapshot());
  const [isCached, setIsCached] = useState(() => getAiStatusSnapshot().cached);

  useEffect(() => {
    // Check cache status once on mount
    isAiModelCached().then(setIsCached).catch(() => setIsCached(false));

    // Subscribe to status changes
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

  const { status, progress, error } = snapshot;

  return (
    <div className="flex flex-col gap-2 rounded-card border border-line bg-surface p-3 text-small">
      {/* Language toggle — always visible */}
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center" role="group" aria-label="Roast language">
        <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-muted">
          <Languages size={13} aria-hidden="true" />
          Roast language
        </span>
        <div className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
          {HUMOR_LANGUAGES.map((lang) => {
            const btnLabel =
              lang.id === 'general'
                ? 'English (en)'
                : lang.id === 'tamil'
                  ? 'Tanglish (ta-Latn)'
                  : lang.label;
            return (
              <button
                key={lang.id}
                type="button"
                aria-pressed={humorPref === lang.id}
                onClick={() => onHumorPrefChange(lang.id)}
                className={`focus-ring min-h-9 cursor-pointer rounded-control border px-2 py-1 text-center text-small transition-colors sm:text-label ${
                  humorPref === lang.id
                    ? 'border-accent-strong/60 bg-accent-soft font-medium text-accent-strong'
                    : 'border-line text-muted hover:border-line-strong hover:text-foreground'
                }`}
              >
                {btnLabel}
              </button>
            );
          })}
        </div>
      </div>

      {showAiMode && (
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
      )}
    </div>
  );
}
