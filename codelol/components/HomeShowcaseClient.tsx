'use client';

import { motion } from 'framer-motion';
import React from 'react';
import { BEZIER } from '@/lib/cinematic/ease';

export function HomeSectionReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const hasIntersectionObserver = typeof IntersectionObserver !== 'undefined';

  if (!hasIntersectionObserver) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, clipPath: 'inset(8% 0% 0% 0%)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.72,
        ease: BEZIER.outOfCut,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
