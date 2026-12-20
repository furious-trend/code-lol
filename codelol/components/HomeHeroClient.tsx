'use client';

// agent-notes: { ctx: "Home hero with Bugsy cameo, display headline and two clear actions", deps: ["next/link", "@/components/Bugsy", "@/components/ui/Button"], state: "active", last: "sato@2026-12-20" }
import Link from 'next/link';
import { Bugsy } from '@/components/Bugsy';
import { buttonClasses } from '@/components/ui/Button';

export function HomeHeroClient({ resumeBanner }: { resumeBanner: React.ReactNode }) {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 py-2 text-center sm:py-6">
      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-accent/40 bg-accent-soft shadow-[0_0_36px_rgba(168,85,247,0.2)]">
        <Bugsy size={92} mood="happy" />
      </div>

      <h1 className="font-display text-display font-bold text-foreground">
        Learn to code. <span className="text-accent-strong">Get roasted.</span>
      </h1>

      <p className="max-w-xl text-body text-muted">
        Laugh at bugs, survive AI roasts, and master programming logic one problem at a time.
      </p>

      {resumeBanner}

      <div className="mt-1 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
        <Link href="/learn" className={buttonClasses({ variant: 'primary', className: 'sm:px-6' })}>
          Start learning
        </Link>
        <Link href="/problems" className={buttonClasses({ variant: 'secondary', className: 'sm:px-5' })}>
          Browse problems
        </Link>
      </div>
    </section>
  );
}
