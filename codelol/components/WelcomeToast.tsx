'use client';

// agent-notes: { ctx: "Welcome toast shown after returning to an existing account", deps: ["next/navigation", "framer-motion"], state: "active", last: "sato@2026-12-20" }
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

function ToastContent() {
  const searchParams = useSearchParams();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (searchParams?.get('toast') === 'welcome-back') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShow(true);
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
      const timer = setTimeout(() => setShow(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-20 right-4 z-50 flex items-center gap-3 rounded-control border border-accent-strong/40 bg-surface px-4 py-3 text-small font-medium text-foreground shadow-pop lg:bottom-8 lg:right-8"
        >
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          Signed in to your existing account.
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function WelcomeToast() {
  return (
    <Suspense fallback={null}>
      <ToastContent />
    </Suspense>
  );
}
