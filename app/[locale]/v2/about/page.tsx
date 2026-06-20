import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import { DivisionIcon, ArrowIcon } from '@/components/v2/icons';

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
      <section className="bg-cream-50">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-gold-600">
            <span className="h-px w-10 bg-gold-400" />
            {t('eyebrow')}
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-navy-900 sm:text-6xl">
            {t('title')}
          </h1>
        </div>
      </section>

      {/* Body + mission */}
      <section className="border-t border-navy-900/10 bg-cream-100">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <div className="space-y-6">
            {body.map((p, i) => (
              <p
                key={i}
                className={`leading-relaxed text-navy-800 ${
                  i === 0
                    ? 'font-display text-xl font-medium sm:text-2xl'
                    : 'text-base sm:text-lg'
                }`}
              >
                {p}
              </p>
            ))}
          </div>

          {/* Mission highlight */}
          <div className="my-14 rounded-3xl bg-gold-400 p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-navy-900/70">
              {t('missionLabel')}
            </p>
            <p className="mt-4 font-display text-xl font-bold leading-relaxed text-navy-900 sm:text-2xl">
              {t('mission')}
            </p>
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="bg-navy-900 text-cream-50">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {t('differentTitle')}
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {diff.map((d, i) => (
              <div
                key={i}
                className="flex items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-7"
              >
                <span className="font-display text-3xl font-bold text-gold-400">
                  0{i + 1}
                </span>
                <p className="text-base leading-relaxed text-cream-100/85">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions recap */}
      <section className="bg-cream-50">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="mb-10 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            {tCommon('exploreDivisions')}
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {DIVISIONS.map((d) => (
              <Link
                key={d.key}
                href={`/v2/services/${d.slug}`}
                className="group rounded-3xl border border-navy-900/10 bg-white p-7 transition hover:border-gold-400 hover:shadow-lg"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-100 text-2xl text-gold-700">
                  <DivisionIcon division={d.key} />
                </span>
                <span className="mt-5 block font-display text-sm font-bold text-gold-600">
                  {d.index}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-navy-900">
                  {tDiv(`${d.key}.name`)}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-navy-600">
                  {tDiv(`${d.key}.short`)}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold-700">
                  {tCommon('learnMore')}
                  <ArrowIcon className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 text-cream-50">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8">
          <Link
            href="/v2/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-8 py-4 text-sm font-bold text-navy-900 transition hover:bg-gold-300"
          >
            {tCommon('getInTouch')}
            <ArrowIcon className="flip-rtl text-base" />
          </Link>
        </div>
      </section>
    </>
  );
}
