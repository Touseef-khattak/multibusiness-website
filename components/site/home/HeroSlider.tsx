'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { DIVISIONS, type DivisionKey } from '@/lib/divisions';
import { DivisionIcon, DIVISION_ACCENT, Arrow } from '@/components/site/icons';

interface Slide {
  key: DivisionKey;
  index: string;
  /** route slug for the division's own page */
  slug: string;
  /** full-bleed image path under /public; null = styled placeholder (e.g. medical) */
  image: string | null;
}

// Image is optional per slide — medical stays a styled placeholder until the
// surgical photography is supplied.
const SLIDES: Slide[] = DIVISIONS.map((d) => ({
  key: d.key,
  index: d.index,
  slug: d.slug,
  image:
    d.key === 'perfumes'
      ? '/assets/cosmetics/fde37519-0461-40c9-92dc-c0d149c878f7.jpeg'
      : d.key === 'construction'
        ? '/assets/Construction/polyurea-waterproofing-NewTec-Group.webp'
        : null,
}));

const AUTOPLAY_MS = 6500;

export default function HeroSlider() {
  const t = useTranslations('site.hero');
  const tDiv = useTranslations('divisions');
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: 1 | -1) => setActive((i) => (i + dir + SLIDES.length) % SLIDES.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, active]);

  const slide = SLIDES[active];
  const accent = DIVISION_ACCENT[slide.key];

  return (
    <section
      className="relative isolate flex min-h-[88svh] flex-col overflow-hidden bg-obsidian-950"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={t('eyebrow')}
    >
      {/* Stable, descriptive H1 for SEO (slides use h2) */}
      <h1 className="sr-only">
        {t('titleLine1')} {t('titleLine2')}
      </h1>

      {/* ---- Image stack (preloaded, crossfading, Ken Burns on active) ---- */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        {SLIDES.map((s, i) => {
          const isActive = i === active;
          return (
            <motion.div
              key={s.key}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
            >
              {s.image ? (
                <motion.div
                  className="absolute inset-0"
                  animate={{ scale: isActive ? 1.12 : 1.04 }}
                  transition={{ duration: AUTOPLAY_MS / 1000 + 1, ease: 'linear' }}
                >
                  <Image
                    src={s.image}
                    alt={tDiv(`${s.key}.name`)}
                    fill
                    priority={i === 0}
                    sizes="100vw"
                    className="object-cover"
                  />
                </motion.div>
              ) : (
                // Placeholder backdrop (medical, until imagery is supplied)
                <div className="absolute inset-0">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(120% 120% at 80% 10%, ${accent}26 0%, transparent 55%), linear-gradient(160deg, #0e1730 0%, #060a18 100%)`,
                    }}
                  />
                  <DivisionIcon
                    division={s.key}
                    className="absolute end-[-2rem] top-1/2 -translate-y-1/2 text-[34rem] opacity-[0.06]"
                    style={{ color: accent }}
                  />
                </div>
              )}
            </motion.div>
          );
        })}
        {/* Legibility overlay — heavier under the text (start side), + vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950 via-obsidian-950/85 to-obsidian-950/30 rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-obsidian-950/40" />
      </div>

      {/* ---- Content ---- */}
      <div className="relative z-[1] mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-8 pt-28 sm:px-8 sm:pt-24">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.key}
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
                exit: { transition: { staggerChildren: 0.04 } },
              }}
            >
              <Item>
                <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
                  <span className="h-px w-8 bg-champagne-300/60" />
                  {t('eyebrow')}
                </span>
              </Item>

              <Item>
                <h2 className="mt-6 font-display text-4xl font-medium leading-[1.05] tracking-tight text-pearl sm:text-6xl lg:text-7xl">
                  {tDiv(`${slide.key}.name`)}
                </h2>
              </Item>

              <Item>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-pearl-dim sm:text-lg">
                  {tDiv(`${slide.key}.short`)}
                </p>
              </Item>

              <Item>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-champagne-300 px-8 py-4 text-sm font-semibold text-obsidian-950 transition hover:bg-champagne-200"
                  >
                    {t('ctaPrimary')}
                    <Arrow className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href={`/services/${slide.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-pearl/25 px-8 py-4 text-sm font-semibold text-pearl backdrop-blur-sm transition hover:border-champagne-300/60 hover:text-champagne-200"
                  >
                    {t('ctaSecondary')}
                  </Link>
                </div>
              </Item>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ---- Prev / Next arrows ---- */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous slide"
        className="absolute start-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-pearl/15 bg-obsidian-950/40 p-3 text-pearl backdrop-blur-sm transition hover:border-champagne-300/50 hover:text-champagne-200 sm:block"
      >
        <Arrow className="flip-rtl rotate-180 text-lg" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next slide"
        className="absolute end-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-pearl/15 bg-obsidian-950/40 p-3 text-pearl backdrop-blur-sm transition hover:border-champagne-300/50 hover:text-champagne-200 sm:block"
      >
        <Arrow className="flip-rtl text-lg" />
      </button>

      {/* ---- Division tabs / pagination (keeps all three divisions visible) ---- */}
      <div className="relative z-10 w-full">
        <div className="mx-auto max-w-7xl px-5 pb-7 sm:px-8">
          <div className="grid gap-2 sm:grid-cols-3">
            {SLIDES.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={tDiv(`${s.key}.name`)}
                  aria-current={on}
                  className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-pearl/10 bg-obsidian-950/40 px-4 py-3 text-start backdrop-blur-sm transition hover:bg-obsidian-900/60"
                >
                  {/* progress bar on the active tab */}
                  {on && !paused && (
                    <motion.span
                      key={active}
                      className="absolute inset-x-0 top-0 h-0.5 origin-left"
                      style={{ backgroundColor: accent }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                    />
                  )}
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-lg transition"
                    style={{
                      color: DIVISION_ACCENT[s.key],
                      backgroundColor: `${DIVISION_ACCENT[s.key]}1a`,
                    }}
                  >
                    <DivisionIcon division={s.key} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.7rem] text-champagne-300/70">
                      {s.index}
                    </span>
                    <span
                      className={`block truncate text-sm font-medium leading-snug transition ${
                        on ? 'text-pearl' : 'text-pearl-muted group-hover:text-pearl-dim'
                      }`}
                    >
                      {tDiv(`${s.key}.name`)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// Single staggered content item.
function Item({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
        exit: { opacity: 0, y: -16, transition: { duration: 0.3 } },
      }}
    >
      {children}
    </motion.div>
  );
}
