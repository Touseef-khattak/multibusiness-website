import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import DivisionAccordion from '@/components/v3/DivisionAccordion';
import { ArrowIcon, CheckIcon } from '@/components/v3/icons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function V3Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const tDiv = await getTranslations('divisions');
  const whyPoints = t.raw('why.points') as string[];

  return (
    <>
      {/* ---------- HERO — minimal spotlight ---------- */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-cream-50">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-950 to-navy-950" />
          <div className="absolute left-1/2 top-[-10rem] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gold-500/20 blur-3xl animate-glow-pulse" />
          <div className="absolute bottom-[-8rem] start-[-6rem] h-[24rem] w-[24rem] rounded-full bg-navy-500/20 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-7">
            <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold-300">
              <span className="h-px w-10 bg-gold-400/60" />
              {t('intro.eyebrow')}
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              {t('hero.headline')}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-cream-100/70 sm:text-lg">
              {t('hero.subheadline')}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/v3/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-400 px-7 py-4 text-sm font-semibold text-navy-950 shadow-[0_0_32px_-6px_rgba(212,164,55,0.75)] transition hover:bg-gold-300"
              >
                {t('hero.ctaPrimary')}
                <ArrowIcon className="flip-rtl text-base" />
              </Link>
              <a
                href="#divisions"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-cream-50 backdrop-blur transition hover:border-gold-400/50 hover:text-gold-200"
              >
                {t('hero.ctaSecondary')}
              </a>
            </div>
          </div>

          {/* Compact 01/02/03 division list — visible in first viewport */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2 backdrop-blur">
              {DIVISIONS.map((d, i) => (
                <a
                  key={d.key}
                  href="#divisions"
                  className={`flex items-center gap-5 rounded-xl px-5 py-5 transition hover:bg-white/[0.04] ${
                    i > 0 ? 'border-t border-white/5' : ''
                  }`}
                >
                  <span className="font-display text-2xl font-bold tabular-nums text-gold-400/70">
                    {d.index}
                  </span>
                  <span className="font-display text-sm font-medium text-cream-50">
                    {tDiv(`${d.key}.name`)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- INTRO line ---------- */}
      <section className="border-y border-white/10 bg-navy-900">
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8">
          <p className="font-display text-2xl leading-relaxed text-cream-100/90 sm:text-3xl">
            {t('intro.text')}
          </p>
        </div>
      </section>

      {/* ---------- DIVISIONS — interactive accordion ---------- */}
      <section id="divisions" className="relative overflow-hidden bg-navy-950">
        <div
          className="pointer-events-none absolute end-1/4 top-1/3 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-5xl px-5 py-24 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-gold-300">
              {t('divisions.subtitle')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-cream-50 sm:text-5xl">
              {t('divisions.title')}
            </h2>
            <div className="mx-auto mt-6 h-px w-24 bg-gold-400/40" />
          </div>

          <div className="mt-12">
            <DivisionAccordion />
          </div>
        </div>
      </section>

      {/* ---------- WHY US ---------- */}
      <section className="border-t border-white/10 bg-navy-900">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-cream-50 sm:text-4xl">
            {t('why.title')}
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {whyPoints.map((point, i) => (
              <div
                key={i}
                className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition hover:border-gold-400/30 hover:shadow-[0_0_40px_-12px_rgba(212,164,55,0.4)]"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-400/15 text-sm text-gold-300 transition group-hover:bg-gold-400 group-hover:text-navy-950">
                  <CheckIcon />
                </span>
                <p className="text-base leading-relaxed text-cream-100/80">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CLOSING CTA ---------- */}
      <section className="relative isolate overflow-hidden border-t border-white/10 bg-navy-950 text-cream-50">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/20 blur-3xl animate-glow-pulse"
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {t('closing.headline')}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream-100/75">
            {t('closing.body')}
          </p>
          <Link
            href="/v3/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold-400 px-8 py-4 text-sm font-semibold text-navy-950 shadow-[0_0_32px_-6px_rgba(212,164,55,0.75)] transition hover:bg-gold-300"
          >
            {t('closing.cta')}
            <ArrowIcon className="flip-rtl text-base" />
          </Link>
        </div>
      </section>
    </>
  );
}
