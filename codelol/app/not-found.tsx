// agent-notes: { ctx: "404 page with Bugsy, friendly copy and home recovery link", deps: ["next/link", "@/components/Bugsy", "@/components/ui/Button", "@/components/ui/PageShell"], state: "active", last: "sato@2026-12-20" }
import Link from 'next/link';
import { Bugsy } from '@/components/Bugsy';
import { buttonClasses } from '@/components/ui/Button';
import { PageShell } from '@/components/ui/PageShell';

export default function NotFound() {
  return (
    <PageShell variant="narrow" fill className="items-center justify-center text-center">
      <div className="flex flex-col items-center gap-4">
        <Bugsy size={112} mood="dizzy" />
        <p className="font-mono text-label text-muted">404</p>
        <h1 className="font-display text-title font-bold text-foreground">
          Bug not found.
        </h1>
        <p className="max-w-md text-body text-muted">
          We searched everywhere, but this page seems to have escaped into the ether. Maybe a missing semicolon?
        </p>
        <Link href="/" className={`${buttonClasses({ variant: 'primary' })} mt-2`}>
          Back home
        </Link>
      </div>
    </PageShell>
  );
}
