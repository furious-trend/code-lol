// agent-notes: { ctx: "Live example card with code block, expected output and Try It Live action", deps: ["lucide-react", "@/components/ui/Button"], state: "active", last: "sato@2026-12-20" }
'use client';

import React, { useState } from 'react';
import { Copy, Check, Sparkles, ArrowRight } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';

interface LiveExampleCardProps {
  title?: string;
  explanation?: string;
  funnyNote?: string;
  code: string;
  expectedOutput?: string;
  language?: string;
  onTryItYourself: () => void;
}

export function LiveExampleCard({
  title = 'Example program',
  explanation,
  funnyNote,
  code,
  expectedOutput,
  onTryItYourself,
}: LiveExampleCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="my-6 overflow-hidden rounded-card border border-line bg-surface shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-line bg-background/60 px-4 py-3 sm:px-5">
        <h3 className="flex min-w-0 items-center gap-2 font-display text-base font-semibold text-foreground">
          <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span className="truncate">{title}</span>
        </h3>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-control border border-line bg-surface px-2.5 text-label font-medium text-muted transition-colors hover:bg-surface-raised hover:text-foreground sm:min-h-9"
            title="Copy code"
          >
            {copied ? (
              <Check size={14} className="text-success" aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Explanation */}
      {explanation && (
        <div className="border-b border-line px-4 py-3 text-small font-normal leading-relaxed text-muted sm:px-5">
          {explanation}
        </div>
      )}

      {/* Code Container */}
      <div className="overflow-x-auto whitespace-pre border-b border-line bg-background p-4 font-mono text-small leading-relaxed text-foreground select-text sm:text-sm">
        {code}
      </div>

      {/* Expected Output */}
      {expectedOutput && expectedOutput.trim().length > 0 && (
        <div className="flex flex-col gap-1.5 border-b border-line bg-background/60 px-4 py-3 sm:flex-row sm:items-center sm:gap-3 sm:px-5">
          <span className="shrink-0 text-label font-medium text-success">Expected output</span>
          <pre className="whitespace-pre-wrap break-words font-mono text-small text-foreground">
            {expectedOutput}
          </pre>
        </div>
      )}

      {/* Funny Note Callout */}
      {funnyNote && (
        <div className="flex items-start gap-2.5 border-b border-line bg-accent-soft px-4 py-3 sm:px-5">
          <Sparkles size={15} className="mt-0.5 shrink-0 text-accent-strong" aria-hidden="true" />
          <p className="text-small leading-relaxed text-foreground">
            <span className="mr-1.5 font-semibold text-accent-strong">Example note:</span>
            {funnyNote}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between gap-3 bg-background/60 px-4 py-3 sm:px-5">
        <span className="hidden font-mono text-label text-muted sm:inline-block">
          Run or edit live in the interactive compiler
        </span>
        <button
          type="button"
          onClick={onTryItYourself}
          className={buttonClasses({ variant: 'primary', size: 'sm', className: 'ml-auto' })}
        >
          <span>Try it live</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
