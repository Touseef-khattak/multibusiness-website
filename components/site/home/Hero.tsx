import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import { DivisionIcon, DIVISION_ACCENT, Arrow, ArrowUpRight } from '@/components/site/icons';
import Reveal from '@/components/site/Reveal';

// Flagship hero: near-full-height obsidian stage with a champagne radial glow,
// a faint grid, the single page <h1>, two CTAs, a trust note, the three-division
// strip, and a scroll cue.
export default async function Hero() {
  const t = await getTranslations('site.hero');
  const tDiv = await getTranslations('divisions');

  return (
    <section className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-obsidian-950 pb-16 pt-36 sm:pt-44">
      {/* Backdrop: gradient wash, soft gold glows, faint grid */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-900 via-obsidian-950 to-obsidian-950" />
        <div className="absolute -top-32 start-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-champagne-500/10 blur-3xl rtl:translate-x-1/2" />
        <div className="absolute bottom-[-10rem] end-[-8rem] h-[28rem] w-[28rem] rounded-full bg-champagne-400/[0.06] blur-3xl" />
        <svg className="absolute inset-0 h-full w-full text-pearl opacity-[0.04]" aria-hidden>
          <defs>
            <pattern id="v4herogrid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M56 0H0V56" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#v4herogrid)" />
        </svg>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-4xl">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
              <span className="h-px w-8 bg-champagne-300/60" />
              {t('eyebrow')}
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-7 font-display text-4xl font-medium leading-[1.05] tracking-tight text-pearl sm:text-6xl lg:text-7xl">
              {t('titleLine1')}
              <br />
              <span className="text-champagne-300">{t('titleLine2')}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-pearl-dim sm:text-lg">
              {t('subtitle')}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-champagne-300 px-8 py-4 text-sm font-semibold text-obsidian-950 transition hover:bg-champagne-200"
              >
                {t('ctaPrimary')}
                <Arrow className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#divisions"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-pearl/20 px-8 py-4 text-sm font-semibold text-pearl transition hover:border-champagne-300/60 hover:text-champagne-200"
              >
                {t('ctaSecondary')}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <p className="mt-8 text-sm leading-relaxed text-pearl-muted">{t('trustNote')}</p>
          </Reveal>
        </div>

        {/* Three-division strip — signals the divisions within the first viewport */}
        <Reveal delay={0.4} className="mt-14 sm:mt-20">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-pearl/10 bg-pearl/[0.04] sm:grid-cols-3">
            {DIVISIONS.map((d) => (
              <li key={d.key} className="bg-obsidian-950/40">
                <Link
                  href={`/services/${d.slug}`}
                  className="group flex items-center gap-4 p-5 transition hover:bg-pearl/[0.03]"
                >
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl"
                    style={{
                      color: DIVISION_ACCENT[d.key],
                      backgroundColor: `${DIVISION_ACCENT[d.key]}1a`,
                    }}
                  >
                    <DivisionIcon division={d.key} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xs text-champagne-300/80">{d.index}</span>
                    <span className="block text-sm font-medium leading-snug text-pearl">
                      {tDiv(`${d.key}.name`)}
                    </span>
                  </span>
                  <ArrowUpRight className="ms-auto shrink-0 text-base text-pearl-muted transition group-hover:text-champagne-300" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <Reveal delay={0.55} className="mt-14 flex justify-center sm:mt-20">
        <a
          href="#divisions"
          className="inline-flex flex-col items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.3em] text-pearl-muted transition hover:text-champagne-300"
        >
          {t('scroll')}
          <span className="relative h-9 w-px overflow-hidden bg-pearl/15">
            <span className="absolute inset-x-0 top-0 h-3 animate-pulse bg-champagne-300" />
          </span>
        </a>
      </Reveal>
    </section>
  );
}
