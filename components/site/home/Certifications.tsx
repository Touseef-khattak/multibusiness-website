import { getTranslations } from 'next-intl/server';
import { Shield, Sparkle } from '@/components/site/icons';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

interface CertItem {
  code: string;
  name: string;
}

export default async function Certifications() {
  const t = await getTranslations('site.certifications');
  const items = t.raw('items') as CertItem[];

  return (
    <section className="bg-obsidian-950">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        <div className="mt-14 grid gap-8 sm:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Cert chips */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {items.map((item, i) => (
                <Reveal key={i} delay={(i % 3) * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-champagne-300/30">
                    <span className="font-display text-2xl font-medium text-champagne-300">
                      {item.code}
                    </span>
                    <span className="mt-2 text-xs leading-relaxed text-pearl-dim">
                      {item.name}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <p className="mt-6 text-xs leading-relaxed text-pearl-muted">{t('note')}</p>
            </Reveal>
          </div>

          {/* Vision 2030 highlight */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-3xl border border-champagne-300/20 bg-gradient-to-br from-obsidian-850 to-obsidian-900 p-8 sm:p-10">
              <div
                className="pointer-events-none absolute -top-16 h-48 w-48 rounded-full bg-champagne-500/10 blur-3xl ltr:-right-12 rtl:-left-12"
                aria-hidden
              />
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-champagne-300/10 text-2xl text-champagne-300">
                <Shield />
              </span>
              <h3 className="mt-6 flex items-center gap-2 font-display text-2xl font-medium leading-snug text-pearl">
                <Sparkle className="text-champagne-300" />
                {t('vision2030.title')}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-pearl-dim">
                {t('vision2030.body')}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
