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
  const meta = DIVISIONS.find((d) => d.key === division) ?? DIVISIONS[0];
  const offer = t.raw('offer') as string[];
  const others = DIVISIONS.filter((d) => d.key !== division);

  return (
    <>
      {/* Hero — split: text on cream, gold visual panel */}
      <section className="bg-cream-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <Link
              href="/v2#divisions"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700 transition hover:text-gold-600"
            >
              <ArrowIcon className="flip-rtl rotate-180 text-base" />
              {tS('backToDivisions')}
            </Link>
            <span className="mt-6 block font-display text-5xl font-bold text-gold-400">
              {meta.index}
            </span>
            <h1 className="mt-2 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight text-navy-900 sm:text-5xl">
              {t('title')}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-700 sm:text-lg">
              {t('intro')}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative grid aspect-square place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-gold-300 to-gold-500">
              <div className="absolute -top-10 end-[-2.5rem] h-40 w-40 rounded-full bg-cream-50/20" />
              <div className="absolute -bottom-12 start-[-3rem] h-48 w-48 rounded-3xl bg-navy-900/10" />
              <DivisionIcon
                division={division}
                className="text-[10rem] text-navy-900"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Offer + Why */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              {tS('offerTitle')}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {offer.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 rounded-2xl border border-navy-900/10 bg-white p-5"
                >
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-400 text-sm text-navy-900">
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
            <div className="rounded-3xl bg-navy-900 p-8 text-cream-50">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-400/15 text-3xl text-gold-300">
                <DivisionIcon division={division} />
              </span>
              <h2 className="mt-6 font-display text-xl font-bold text-gold-200">
                {tS('whyTitle')}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream-100/80">
                {t('why')}
              </p>
              <Link
                href="/v2/contact"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-4 text-sm font-bold text-navy-900 transition hover:bg-gold-300"
              >
                {t('cta')}
                <ArrowIcon className="flip-rtl text-base" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Other divisions */}
      <section className="border-t border-navy-900/10 bg-cream-50">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <h2 className="mb-8 font-display text-xl font-bold text-navy-900">
            {tS('backToDivisions')}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {others.map((d) => (
              <Link
                key={d.key}
                href={`/v2/services/${d.slug}`}
                className="group flex items-center gap-5 rounded-2xl border border-navy-900/10 bg-white p-6 transition hover:border-gold-400 hover:shadow-lg"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold-100 text-2xl text-gold-700">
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
