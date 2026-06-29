'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

// Full-bleed hero image with a gentle scroll parallax. The image layer is
// slightly oversized and clipped, so the drift never reveals an edge.
// Disabled under prefers-reduced-motion.
export default function ParallaxImage({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute inset-x-0 -top-[12%] h-[124%]"
        style={{ y: reduce ? '0%' : y }}
      >
        <Image src={src} alt="" fill priority sizes="100vw" className={className} />
      </motion.div>
    </div>
  );
}
