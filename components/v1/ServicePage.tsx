import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS, type DivisionKey } from '@/lib/divisions';
import { DivisionIcon, ArrowIcon, CheckIcon } from './icons';

export default async function ServicePage({
  division,
}: {
  division: DivisionKey;
}) {
  const t = await getTranslations(`services.${division}`);
  const tS = await getTranslations('services');
  const tDiv = await getTranslations('divisions');
  const offer = t.raw('offer') as string[];
  const others = DIVISIONS.filter((d) => d.key !== division);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-cream-50">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />
        <div className="absolute -bottom-16 end-[-4rem] text-[22rem] text-gold-400/10">
          <DivisionIcon division={division} />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <Link
            href="/v1#divisions"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300 transition hover:text-gold-200"
          >
            <ArrowIcon className="flip-rtl rotate-180 text-base" />
            {tS('backToDivisions')}
          </Link>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            {t('title')}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream-100/80 sm:text-lg">
            {t('intro')}
          </p>
        </div>
      </section>

      {/* Offer + Why */}
      <section className="bg-cream-50">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              {tS('offerTitle')}
            </h2>
            <ul className="mt-8 space-y-4">
              {offer.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 border-b border-navy-900/10 pb-4"
                >
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-400/20 text-sm text-gold-700">
                    <CheckIcon />
                  </span>
                  <span className="text-base leading-relaxed text-navy-800">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-navy-900/10 bg-navy-900 p-8 text-cream-50">
              <span className="grid h-14 w-14 place-items-center rounded-lg bg-gold-400/15 text-3xl text-gold-300">
                <DivisionIcon division={division} />
              </span>
              <h2 className="mt-6 font-display text-xl font-bold text-gold-200">
                {tS('whyTitle')}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream-100/80">
                {t('why')}
              </p>
              <Link
                href="/v1/contact"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold-400 px-6 py-4 text-sm font-semibold text-navy-900 transition hover:bg-gold-300"
              >
                {t('cta')}
                <ArrowIcon className="flip-rtl text-base" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Other divisions */}
      <section className="border-t border-navy-900/10 bg-cream-100">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <h2 className="mb-8 font-display text-xl font-bold text-navy-900">
            {tS('backToDivisions')}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {others.map((d) => (
              <Link
                key={d.key}
                href={`/v1/services/${d.slug}`}
                className="group flex items-center gap-5 rounded-xl border border-navy-900/10 bg-cream-50 p-6 transition hover:border-gold-400 hover:shadow-lg"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-navy-900 text-2xl text-gold-300">
                  <DivisionIcon division={d.key} />
                </span>
                <div className="flex-1">
                  <p className="font-display text-base font-bold text-navy-900">
                    {tDiv(`${d.key}.name`)}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-navy-600">
                    {tDiv(`${d.key}.short`)}
                  </p>
                </div>
                <ArrowIcon className="flip-rtl text-lg text-gold-600 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
