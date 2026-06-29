'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

// Subtle, GPU-cheap scroll parallax for decorative layers (accent glows etc.).
// Moves the inner layer only (transform), never the content, and disables
// itself under prefers-reduced-motion. The outer div carries position + size.
export default function Parallax({
  children,
  className,
  distance = 50,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={className} aria-hidden>
      <motion.div className="h-full w-full" style={{ y: reduce ? 0 : y }}>
        {children}
      </motion.div>
    </div>
  );
}
