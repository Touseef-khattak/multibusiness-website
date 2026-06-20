import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import { DivisionIcon, ArrowIcon, CheckIcon } from '@/components/v1/icons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function V1Home({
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
      {/* ---------- HERO (full-bleed) ---------- */}
      <section className="relative isolate overflow-hidden bg-navy-900 text-cream-50">
        {/* layered placeholder backdrop */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />
          <svg
            className="absolute inset-0 h-full w-full opacity-[0.07]"
            aria-hidden
          >
            <defs>
              <pattern id="v1grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#v1grid)" />
          </svg>
          <div className="absolute -top-24 end-[-6rem] h-[28rem] w-[28rem] rounded-full bg-gold-500/15 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-7">
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-300">
              <span className="h-px w-10 bg-gold-400" />
              {t('intro.eyebrow')}
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
              {t('hero.headline')}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-cream-100/80 sm:text-lg">
              {t('hero.subheadline')}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/v1/contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold-400 px-7 py-4 text-sm font-semibold text-navy-900 transition hover:bg-gold-300"
              >
                {t('hero.ctaPrimary')}
                <ArrowIcon className="flip-rtl text-base" />
              </Link>
              <a
                href="#divisions"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-cream-100/30 px-7 py-4 text-sm font-semibold text-cream-50 transition hover:border-gold-400 hover:text-gold-200"
              >
                {t('hero.ctaSecondary')}
              </a>
            </div>
          </div>

          {/* Hero division preview cards */}
          <div className="lg:col-span-5">
            <div className="grid gap-4">
              {DIVISIONS.map((d) => (
                <div
                  key={d.key}
                  className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-gold-400/15 text-2xl text-gold-300">
                    <DivisionIcon division={d.key} />
                  </span>
                  <div>
                    <p className="font-display text-sm text-gold-300">{d.index}</p>
                    <p className="text-sm font-medium text-cream-50">
                      {tDiv(`${d.key}.name`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- INTRO strip ---------- */}
      <section className="border-b border-navy-900/10 bg-cream-50">
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8">
          <p className="font-display text-2xl leading-relaxed text-navy-800 sm:text-3xl">
            {t('intro.text')}
          </p>
        </div>
      </section>

      {/* ---------- DIVISIONS (alternating stacked) ---------- */}
      <section id="divisions" className="bg-cream-100">
        <div className="mx-auto max-w-7xl px-5 pb-8 pt-20 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-600">
            {t('divisions.subtitle')}
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-5xl">
            {t('divisions.title')}
          </h2>
        </div>

        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          {DIVISIONS.map((d, i) => (
            <div
              key={d.key}
              className={`grid items-center gap-10 border-t border-navy-900/10 py-16 lg:grid-cols-2 lg:gap-20 ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              {/* Visual placeholder panel */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-navy-900">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-800 to-navy-950" />
                <div className="absolute inset-0 grid place-items-center text-[10rem] text-gold-400/25">
                  <DivisionIcon division={d.key} />
                </div>
                <span className="absolute start-6 top-5 font-display text-5xl font-bold text-gold-400/80">
                  {d.index}
                </span>
              </div>

              {/* Text */}
              <div>
                <span className="font-display text-sm font-semibold uppercase tracking-widest text-gold-600">
                  {tDiv(`${d.key}.name`)}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-navy-900 sm:text-3xl">
                  {tDiv(`${d.key}.name`)}
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-700">
                  {tDiv(`${d.key}.short`)}
                </p>
                <Link
                  href={`/v1/services/${d.slug}`}
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition hover:text-gold-600"
                >
                  <span className="border-b border-gold-400 pb-0.5">
                    {t('divisions.learnMore')}
                  </span>
                  <ArrowIcon className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- WHY US ---------- */}
      <section className="bg-navy-900 text-cream-50">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {t('why.title')}
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {whyPoints.map((point, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-navy-900 p-7"
              >
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-400 text-sm text-navy-900">
                  <CheckIcon />
                </span>
                <p className="text-base leading-relaxed text-cream-100/85">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CLOSING CTA ---------- */}
      <section className="relative overflow-hidden bg-gold-400 text-navy-900">
        <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {t('closing.headline')}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-navy-800">
            {t('closing.body')}
          </p>
          <Link
            href="/v1/contact"
            className="mt-9 inline-flex items-center gap-2 rounded-sm bg-navy-900 px-8 py-4 text-sm font-semibold text-cream-50 transition hover:bg-navy-800"
          >
            {t('closing.cta')}
            <ArrowIcon className="flip-rtl text-base" />
          </Link>
        </div>
      </section>
    </>
  );
}
