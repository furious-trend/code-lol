'use client';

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
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-8 right-8 z-50 px-5 py-3.5 rounded-xl bg-[#13151a] text-[#f4f4f6] font-medium border border-[#a855f7]/40 flex items-center gap-3 shadow-lg"
        >
          <span className="w-2 h-2 rounded-full bg-[#a855f7]" aria-hidden="true" />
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
