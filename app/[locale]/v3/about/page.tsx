import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import { DivisionIcon, ArrowIcon, CheckIcon } from '@/components/v3/icons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const tDiv = await getTranslations('divisions');
  const tCommon = await getTranslations('common');
  const body = t.raw('body') as string[];
  const diff = t.raw('different') as string[];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-cream-50">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-950 to-navy-950" />
          <div className="absolute left-1/2 top-[-10rem] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-gold-500/15 blur-3xl animate-glow-pulse" />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold-300">
            <span className="h-px w-10 bg-gold-400/60" />
            {t('eyebrow')}
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            {t('title')}
          </h1>
        </div>
      </section>

      {/* Body */}
      <section className="bg-navy-950">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <div className="space-y-6">
            {body.map((p, i) => (
              <p
                key={i}
                className={`leading-relaxed ${
                  i === 0
                    ? 'font-display text-xl text-cream-50 sm:text-2xl'
                    : 'text-base text-cream-100/75 sm:text-lg'
                }`}
              >
                {p}
              </p>
            ))}
          </div>

          {/* Mission — glowing highlight */}
          <div className="relative my-14 overflow-hidden rounded-2xl border border-gold-400/25 bg-white/[0.03] p-8 ps-9 backdrop-blur">
            <div
              className="pointer-events-none absolute -top-12 end-[-3rem] h-44 w-44 rounded-full bg-gold-500/20 blur-3xl"
              aria-hidden
            />
            <span
              className="absolute inset-y-0 start-0 w-1 bg-gold-400"
              aria-hidden
            />
            <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
              {t('missionLabel')}
            </p>
            <p className="relative mt-4 font-display text-xl leading-relaxed text-cream-50 sm:text-2xl">
              {t('mission')}
            </p>
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="border-t border-white/10 bg-navy-900">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-cream-50 sm:text-4xl">
            {t('differentTitle')}
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {diff.map((d, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition hover:border-gold-400/30"
              >
                <span className="font-display text-2xl font-bold tabular-nums text-gold-400">
                  0{i + 1}
                </span>
                <p className="text-base leading-relaxed text-cream-100/80">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions recap */}
      <section className="border-t border-white/10 bg-navy-950">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-3">
            {DIVISIONS.map((d) => (
              <Link
                key={d.key}
                href={`/v3/services/${d.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition hover:border-gold-400/40 hover:shadow-[0_0_40px_-12px_rgba(212,164,55,0.4)]"
              >
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-gold-400/10 text-2xl text-gold-300">
                  <DivisionIcon division={d.key} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-cream-50">
                  {tDiv(`${d.key}.name`)}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cream-100/60">
                  {tDiv(`${d.key}.short`)}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-200">
                  <CheckIcon className="text-base" />
                  {tCommon('learnMore')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden border-t border-white/10 bg-navy-950">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/20 blur-3xl animate-glow-pulse"
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8">
          <Link
            href="/v3/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-8 py-4 text-sm font-semibold text-navy-950 shadow-[0_0_32px_-6px_rgba(212,164,55,0.75)] transition hover:bg-gold-300"
          >
            {tCommon('getInTouch')}
            <ArrowIcon className="flip-rtl text-base" />
          </Link>
        </div>
      </section>
    </>
  );
}
