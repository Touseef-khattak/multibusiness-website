import { getTranslations } from 'next-intl/server';
import { Quote } from '@/components/site/icons';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export default async function Testimonials() {
  const t = await getTranslations('site.testimonials');
  const items = t.raw('items') as Testimonial[];

  return (
    <section className="bg-obsidian-950">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

        <div className="mt-14 grid gap-6 sm:mt-16 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-champagne-300/30">
                <Quote className="text-3xl text-champagne-300/70" />
                <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed text-pearl">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-7 border-t border-white/10 pt-5">
                  <p className="text-sm font-semibold text-pearl">{item.name}</p>
                  <p className="mt-1 text-xs text-pearl-muted">
                    {item.role} · {item.company}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
