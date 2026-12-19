'use client';

// agent-notes: { ctx: "Global error boundary with Bugsy, recovery actions and token styling", deps: ["next/link", "@/components/Bugsy", "@/components/ui/Button", "@/components/ui/PageShell"], state: "active", last: "sato@2026-12-20" }
import { useEffect } from 'react';
import Link from 'next/link';
import { Bugsy } from '@/components/Bugsy';
import { buttonClasses } from '@/components/ui/Button';
import { PageShell } from '@/components/ui/PageShell';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('CodeLOL Global Error:', error);
  }, [error]);

  return (
    <PageShell variant="narrow" fill className="items-center justify-center text-center">
      <div className="flex flex-col items-center gap-4">
        <Bugsy size={112} mood="dizzy" />
        <h1 className="font-display text-title font-bold text-foreground">
          That escalated quickly.
        </h1>
        <p className="max-w-md text-body text-muted">
          Our code just threw a tantrum. Bugsy is trying to sweep it under the rug, but we can try again.
        </p>
        <div className="mt-2 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <button type="button" onClick={reset} className={buttonClasses({ variant: 'primary' })}>
            Try again
          </button>
          <Link href="/" className={buttonClasses({ variant: 'secondary' })}>
            Back home
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
