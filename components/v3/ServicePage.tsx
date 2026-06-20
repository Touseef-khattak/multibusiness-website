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
  const meta = DIVISIONS.find((d) => d.key === division)!;
  const others = DIVISIONS.filter((d) => d.key !== division);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-cream-50">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-950 to-navy-950" />
          <div
            className="absolute -top-32 start-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gold-500/15 blur-3xl animate-glow-pulse"
            aria-hidden
          />
        </div>
        <span
          className="pointer-events-none absolute -bottom-16 end-[-3rem] text-[20rem] text-gold-400/[0.06]"
          aria-hidden
        >
          <DivisionIcon division={division} />
        </span>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <Link
            href="/v3#divisions"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300 transition hover:text-gold-200"
          >
            <ArrowIcon className="flip-rtl rotate-180 text-base" />
            {tS('backToDivisions')}
          </Link>
          <p className="mt-8 font-display text-5xl font-bold tabular-nums text-gold-400/70 sm:text-6xl">
            {meta.index}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t('title')}
          </h1>
          <div className="mt-6 h-px w-24 bg-gold-400/40" />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
            {t('intro')}
          </p>
        </div>
      </section>

      {/* Offer + Why */}
      <section className="bg-navy-950">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-cream-50 sm:text-3xl">
              {tS('offerTitle')}
            </h2>
            <ul className="mt-8 space-y-4">
              {offer.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 border-b border-white/10 pb-4"
                >
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-400/15 text-sm text-gold-300">
                    <CheckIcon />
                  </span>
                  <span className="text-base leading-relaxed text-cream-100/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur">
              <div
                className="pointer-events-none absolute -top-12 end-[-3rem] h-40 w-40 rounded-full bg-gold-500/15 blur-3xl"
                aria-hidden
              />
              <span className="relative grid h-14 w-14 place-items-center rounded-xl bg-gold-400/15 text-3xl text-gold-300">
                <DivisionIcon division={division} />
              </span>
              <h2 className="relative mt-6 font-display text-xl font-bold text-gold-200">
                {tS('whyTitle')}
              </h2>
              <p className="relative mt-4 text-base leading-relaxed text-cream-100/80">
                {t('why')}
              </p>
              <Link
                href="/v3/contact"
                className="relative mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-4 text-sm font-semibold text-navy-950 shadow-[0_0_28px_-6px_rgba(212,164,55,0.7)] transition hover:bg-gold-300"
              >
                {t('cta')}
                <ArrowIcon className="flip-rtl text-base" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Other divisions */}
      <section className="border-t border-white/10 bg-navy-900">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <h2 className="mb-8 font-display text-xl font-bold text-cream-50">
            {tS('backToDivisions')}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {others.map((d) => (
              <Link
                key={d.key}
                href={`/v3/services/${d.slug}`}
                className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition hover:border-gold-400/40 hover:bg-white/[0.05]"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gold-400/10 text-2xl text-gold-300">
                  <DivisionIcon division={d.key} />
                </span>
                <div className="flex-1">
                  <p className="font-display text-base font-bold text-cream-50">
                    {tDiv(`${d.key}.name`)}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-cream-100/60">
                    {tDiv(`${d.key}.short`)}
                  </p>
                </div>
                <ArrowIcon className="flip-rtl text-lg text-gold-300 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
