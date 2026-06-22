import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { whatsappLink } from '@/lib/config';
import { Arrow, WhatsApp } from '@/components/site/icons';
import Reveal from '@/components/site/Reveal';

// Dramatic closing band: champagne glow on obsidian, two CTAs.
export default async function ClosingCTA() {
  const t = await getTranslations('site.cta');
  const tw = await getTranslations('whatsapp');

  return (
    <section className="relative isolate overflow-hidden bg-obsidian-900">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute start-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne-500/10 blur-3xl rtl:translate-x-1/2" />
      </div>

      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
            <span className="h-px w-8 bg-champagne-300/60" />
            {t('eyebrow')}
            <span className="h-px w-8 bg-champagne-300/60" />
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-7 font-display text-3xl font-medium leading-[1.15] tracking-tight text-pearl sm:text-5xl">
            {t('title')}
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-pearl-dim sm:text-lg">
            {t('body')}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-champagne-300 px-8 py-4 text-sm font-semibold text-obsidian-950 transition hover:bg-champagne-200"
            >
              {t('primary')}
              <Arrow className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappLink(tw('prefill'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-pearl/20 px-8 py-4 text-sm font-semibold text-pearl transition hover:border-champagne-300/60 hover:text-champagne-200"
            >
              <WhatsApp className="text-base" />
              {t('secondary')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
