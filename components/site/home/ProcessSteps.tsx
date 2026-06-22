import { getTranslations } from 'next-intl/server';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

interface Step {
  no: string;
  title: string;
  body: string;
}

// "How we work" — four steps connected by a hairline, horizontal on desktop.
export default async function ProcessSteps() {
  const t = await getTranslations('site.process');
  const steps = t.raw('steps') as Step[];

  return (
    <section className="bg-obsidian-900">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        <div className="relative mt-16 grid gap-10 sm:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* Connecting hairline (desktop) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-6 hidden h-px bg-gradient-to-r from-champagne-300/40 via-champagne-300/20 to-transparent rtl:bg-gradient-to-l lg:block"
            aria-hidden
          />
          {steps.map((step, i) => (
            <Reveal key={i} delay={i * 0.1} className="relative">
              <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-champagne-300/30 bg-obsidian-900 font-display text-lg font-medium text-champagne-300">
                {step.no}
              </span>
              <h3 className="mt-6 font-display text-xl font-medium leading-snug text-pearl">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-pearl-dim">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
