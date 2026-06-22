import type { ComponentType, SVGProps } from 'react';
import { getTranslations } from 'next-intl/server';
import { Check, Shield, Star, Sparkle } from '@/components/site/icons';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

interface WhyItem {
  title: string;
  body: string;
}

// Cycle through a few champagne icons for visual variety across the 6 cards.
const ICONS: ComponentType<SVGProps<SVGSVGElement>>[] = [
  Star,
  Shield,
  Sparkle,
  Check,
  Shield,
  Sparkle,
];

export default async function WhyChoose() {
  const t = await getTranslations('site.why');
  const items = t.raw('items') as WhyItem[];

  return (
    <section className="bg-obsidian-950">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        <div className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={i} delay={(i % 3) * 0.08}>
                <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-champagne-300/30 hover:bg-white/[0.05]">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-champagne-300/10 text-xl text-champagne-300">
                    <Icon />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-medium leading-snug text-pearl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-pearl-dim">{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
