import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS, type DivisionKey } from '@/lib/divisions';
import { DivisionIcon, DIVISION_ACCENT, Arrow } from '@/components/site/icons';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

// Showcase image per division — chosen to differ from the hero slider so the
// home page never shows the same photo twice. Medical stays placeholder until
// surgical imagery is supplied.
const SHOWCASE_IMAGE: Record<DivisionKey, string | null> = {
  medical: '/assets/Medical-equipments/71.png',
  perfumes: '/assets/cosmetics/207ea836-26f6-4f73-958f-07c875c00937.jpeg',
  construction: '/assets/Construction/epoxy-floor-facility.jpg',
};

// Medical images are transparent product cutouts → object-contain on a dark panel.
const SHOWCASE_CONTAIN: Record<DivisionKey, boolean> = {
  medical: true,
  perfumes: false,
  construction: false,
};

// The signature section: three large, distinct, accent-tinted division panels.
export default async function DivisionsShowcase() {
  const t = await getTranslations('site.divisions');
  const tDiv = await getTranslations('divisions');

  return (
    <section id="divisions" className="scroll-mt-24 bg-obsidian-900">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        <div className="mt-16 space-y-8 sm:mt-20 sm:space-y-12">
          {DIVISIONS.map((d, i) => {
            const accent = DIVISION_ACCENT[d.key];
            return (
              <Reveal key={d.key} delay={i * 0.08}>
                <article className="group relative grid items-center gap-8 overflow-hidden rounded-3xl border border-pearl/10 bg-obsidian-850 p-7 transition-colors hover:border-pearl/20 sm:p-10 lg:grid-cols-12 lg:gap-12">
                  {/* Accent glow per division */}
                  <div
                    className="pointer-events-none absolute -top-24 h-64 w-64 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70 ltr:-left-24 rtl:-right-24"
                    style={{ backgroundColor: `${accent}26` }}
                    aria-hidden
                  />

                  {/* Visual panel */}
                  <div
                    className={`relative aspect-[16/10] overflow-hidden rounded-2xl border border-pearl/5 lg:col-span-5 ${
                      i % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                    style={
                      !SHOWCASE_IMAGE[d.key]
                        ? { background: `linear-gradient(135deg, ${accent}26, rgba(0,0,0,0.4))` }
                        : SHOWCASE_CONTAIN[d.key]
                          ? { background: `radial-gradient(120% 120% at 50% 0%, ${accent}1f, rgba(6,10,24,0.9))` }
                          : undefined
                    }
                  >
                    {SHOWCASE_IMAGE[d.key] ? (
                      <>
                        <Image
                          src={SHOWCASE_IMAGE[d.key]!}
                          alt={tDiv(`${d.key}.name`)}
                          fill
                          loading="lazy"
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className={`transition-transform duration-500 group-hover:scale-105 ${
                            SHOWCASE_CONTAIN[d.key] ? 'object-contain p-8' : 'object-cover'
                          }`}
                        />
                        {!SHOWCASE_CONTAIN[d.key] && (
                          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/60 via-transparent to-transparent" />
                        )}
                      </>
                    ) : (
                      <div
                        className="absolute inset-0 grid place-items-center text-[8rem] transition-transform duration-500 group-hover:scale-105"
                        style={{ color: accent }}
                      >
                        <DivisionIcon division={d.key} />
                      </div>
                    )}
                    <span
                      className="absolute top-5 font-display text-5xl font-medium ltr:left-6 rtl:right-6"
                      style={{
                        color: SHOWCASE_IMAGE[d.key] ? '#fff' : `${accent}cc`,
                        textShadow: SHOWCASE_IMAGE[d.key] ? '0 2px 8px rgba(0,0,0,0.6)' : undefined,
                      }}
                    >
                      {d.index}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="lg:col-span-7">
                    <span
                      className="text-xs font-semibold uppercase tracking-[0.3em]"
                      style={{ color: accent }}
                    >
                      {t(`items.${d.key}.tagline`)}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-medium leading-snug text-pearl sm:text-3xl">
                      {tDiv(`${d.key}.name`)}
                    </h3>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-pearl-dim">
                      {tDiv(`${d.key}.short`)}
                    </p>
                    <Link
                      href={`/services/${d.slug}`}
                      className="group/link mt-8 inline-flex items-center gap-2 text-sm font-semibold text-pearl transition hover:text-champagne-200"
                    >
                      <span
                        className="border-b pb-0.5"
                        style={{ borderColor: `${accent}80` }}
                      >
                        {t('explore')}
                      </span>
                      <Arrow className="flip-rtl text-base transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
