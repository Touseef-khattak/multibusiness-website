import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Arrow } from '@/components/site/icons';
import Reveal from '@/components/site/Reveal';

// Editorial large-type statement with a link to the about page.
export default async function IntroStatement() {
  const t = await getTranslations('site.intro');

  return (
    <section className="bg-obsidian-950">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
            <span className="h-px w-8 bg-champagne-300/60" />
            {t('eyebrow')}
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-8 font-display text-3xl font-medium leading-[1.2] tracking-tight text-pearl sm:text-4xl lg:text-[2.75rem]">
            {t('heading')}
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-pearl-dim sm:text-lg">
            {t('body')}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <Link
            href="/about"
            className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-champagne-300 transition hover:text-champagne-200"
          >
            <span className="border-b border-champagne-300/40 pb-0.5">{t('cta')}</span>
            <Arrow className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
