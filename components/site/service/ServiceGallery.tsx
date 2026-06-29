'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from '@/components/site/Reveal';
import { Close, Arrow } from '@/components/site/icons';

// Responsive image gallery + lightbox for a service page. Click any image to
// open it full-screen, navigate with arrows / ← → keys, close with Esc.
export default function ServiceGallery({
  images,
  accent,
  label,
  contain = false,
}: {
  images: string[];
  accent: string;
  label: string;
  /** transparent product cutouts → object-contain on a dark panel */
  contain?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const go = useCallback(
    (dir: 1 | -1) =>
      setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, go]);

  if (!images.length) return null;

  return (
    <>
      <div className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-3">
        {images.map((src, i) => (
          <Reveal key={src} delay={(i % 3) * 0.06}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${label} — ${i + 1} (open)`}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300/60"
              style={
                contain
                  ? { background: `radial-gradient(120% 120% at 50% 0%, ${accent}14, rgba(6,10,24,0.85))` }
                  : undefined
              }
            >
              <Image
                src={src}
                alt={`${label} — ${i + 1}`}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                className={`transition-transform duration-700 ease-out ${
                  contain
                    ? 'object-contain p-5 group-hover:scale-105'
                    : 'object-cover group-hover:scale-110'
                }`}
              />
              {!contain && (
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/70 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              )}
              <span
                className="absolute inset-x-0 bottom-0 h-0.5 scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                style={{ backgroundColor: accent }}
                aria-hidden
              />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian-950/95 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={label}
          >
            {/* Close */}
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-5 z-10 rounded-full border border-white/15 bg-obsidian-900/60 p-3 text-pearl transition hover:border-champagne-300/50 hover:text-champagne-200 ltr:right-5 rtl:left-5"
            >
              <Close className="text-xl" />
            </button>

            {/* Prev / Next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Previous"
              className="absolute start-3 z-10 rounded-full border border-white/15 bg-obsidian-900/60 p-3 text-pearl transition hover:border-champagne-300/50 hover:text-champagne-200 sm:start-6"
            >
              <Arrow className="flip-rtl rotate-180 text-xl" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Next"
              className="absolute end-3 z-10 rounded-full border border-white/15 bg-obsidian-900/60 p-3 text-pearl transition hover:border-champagne-300/50 hover:text-champagne-200 sm:end-6"
            >
              <Arrow className="flip-rtl text-xl" />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                className="relative h-[78vh] w-full max-w-5xl"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={images[index!]}
                  alt={`${label} — ${index! + 1}`}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {/* Counter */}
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-obsidian-900/70 px-4 py-1.5 text-xs font-medium tracking-wide text-pearl-dim">
              {index! + 1} / {images.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
