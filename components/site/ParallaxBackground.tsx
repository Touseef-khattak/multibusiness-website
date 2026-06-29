'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

// Full-bleed parallax background for a mid-page section. The image layer is
// oversized and clipped so the gentle ±10% drift never reveals an edge.
// Disabled under prefers-reduced-motion. Pair with a dark mask for legibility.
export default function ParallaxBackground({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute inset-x-0 -top-[15%] h-[130%]"
        style={{ y: reduce ? '0%' : y }}
      >
        <Image src={src} alt="" fill loading="lazy" sizes="100vw" className="object-cover" />
      </motion.div>
    </div>
  );
}
