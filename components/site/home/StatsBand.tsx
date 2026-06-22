import { getTranslations } from 'next-intl/server';
import CountUp from '@/components/site/CountUp';
import Reveal from '@/components/site/Reveal';

interface StatItem {
  value: string;
  suffix: string;
  label: string;
}

// A champagne-hairline-bordered band of four animated stats.
export default async function StatsBand() {
  const t = await getTranslations('site.stats');
  const items = t.raw('items') as StatItem[];

  return (
    <section className="border-y border-champagne-300/15 bg-obsidian-900">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
            {t('sinceLabel')}
          </p>
        </Reveal>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={i} delay={i * 0.08} className="text-center">
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <CountUp
                  value={item.value}
                  suffix={item.suffix}
                  className="font-display text-5xl font-medium leading-none text-champagne-300 sm:text-6xl"
                />
                <p className="mx-auto mt-4 max-w-[12rem] text-sm leading-relaxed text-pearl-dim">
                  {item.label}
                </p>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
