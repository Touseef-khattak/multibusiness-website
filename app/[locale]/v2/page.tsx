import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import DivisionTabs from '@/components/v2/DivisionTabs';
import { DivisionIcon, ArrowIcon, CheckIcon } from '@/components/v2/icons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function V2Home({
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
      {/* ---------- SPLIT HERO ---------- */}
      <section className="bg-cream-50">
        <div className="mx-auto grid max-w-7xl items-stretch gap-0 lg:grid-cols-2">
          {/* Text panel */}
          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:py-24 lg:pe-12">
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-gold-600">
              <span className="h-px w-10 bg-gold-400" />
              {t('intro.eyebrow')}
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-navy-900 sm:text-6xl">
              {t('hero.headline')}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-navy-700 sm:text-lg">
              {t('hero.subheadline')}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/v2/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-400 px-7 py-4 text-sm font-bold text-navy-900 shadow-sm transition hover:bg-gold-300"
              >
                {t('hero.ctaPrimary')}
                <ArrowIcon className="flip-rtl text-base" />
              </Link>
              <a
                href="#divisions"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-900/20 px-7 py-4 text-sm font-bold text-navy-900 transition hover:border-gold-400 hover:bg-cream-100"
              >
                {t('hero.ctaSecondary')}
              </a>
            </div>
          </div>

          {/* Visual panel — gold gradient with layered geometry + division icons */}
          <div className="relative isolate min-h-[22rem] overflow-hidden bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 lg:min-h-full">
            <div className="absolute -top-16 end-[-3rem] h-64 w-64 rounded-full bg-cream-50/25" />
            <div className="absolute bottom-[-4rem] start-[-3rem] h-72 w-72 rounded-[2.5rem] bg-navy-900/10" />
            <div className="absolute inset-0 grid place-items-center p-10">
              <div className="grid w-full max-w-sm gap-4">
                {DIVISIONS.map((d, i) => (
                  <div
                    key={d.key}
                    className={`flex items-center gap-4 rounded-2xl bg-cream-50/90 p-4 shadow-lg backdrop-blur ${
                      i === 1 ? 'lg:translate-x-6' : ''
                    }`}
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-2xl text-gold-300">
                      <DivisionIcon division={d.key} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-xs font-bold text-gold-700">
                        {d.index}
                      </p>
                      <p className="truncate text-sm font-bold text-navy-900">
                        {tDiv(`${d.key}.name`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- INTRO strip ---------- */}
      <section className="border-y border-navy-900/10 bg-cream-100">
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8">
          <p className="font-display text-2xl font-medium leading-relaxed text-navy-800 sm:text-3xl">
            {t('intro.text')}
          </p>
        </div>
      </section>

      {/* ---------- DIVISIONS (interactive tabs) ---------- */}
      <section id="divisions" className="bg-cream-50">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold-600">
              {t('divisions.subtitle')}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              {t('divisions.title')}
            </h2>
          </div>
          <div className="mt-12">
            <DivisionTabs />
          </div>
        </div>
      </section>

      {/* ---------- WHY US (gold band) ---------- */}
      <section className="bg-gold-400 text-navy-900">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {t('why.title')}
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {whyPoints.map((point, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-2xl bg-cream-50 p-7"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy-900 text-base text-gold-300">
                  <CheckIcon />
                </span>
                <p className="text-base leading-relaxed text-navy-800">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CLOSING CTA (navy band) ---------- */}
      <section className="relative overflow-hidden bg-navy-900 text-cream-50">
        <div className="absolute -top-16 end-[-4rem] h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {t('closing.headline')}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream-100/80">
            {t('closing.body')}
          </p>
          <Link
            href="/v2/contact"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold-400 px-8 py-4 text-sm font-bold text-navy-900 transition hover:bg-gold-300"
          >
            {t('closing.cta')}
            <ArrowIcon className="flip-rtl text-base" />
          </Link>
        </div>
      </section>
    </>
  );
}
