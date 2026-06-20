'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface Props {
  /** raw value string, e.g. "25", "48h", "100%" */
  value: string;
  suffix?: string;
  className?: string;
  duration?: number;
}

// Counts the leading integer up when scrolled into view; preserves any
// trailing unit ("h", "%") and an optional suffix ("+").
export default function CountUp({ value, suffix = '', className, duration = 1400 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const unit = match ? match[2] : value;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || target === 0) return;
    let raf = 0;
    let startTs = 0;
    const tick = (t: number) => {
      if (!startTs) startTs = t;
      const p = Math.min((t - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `target`/`duration` are the only stable inputs; `match` is intentionally
    // excluded (it is recreated each render and would restart the animation).
  }, [inView, target, duration]);

  return (
    <span ref={ref} className={className}>
      {match ? n : value}
      {unit}
      {suffix}
    </span>
  );
}
