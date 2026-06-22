import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Reveal from '@/components/site/Reveal';
import ProjectsGrid from '@/components/site/ProjectsGrid';
import { Arrow } from '@/components/site/icons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'site.projects' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('site.projects');
  const tCta = await getTranslations('site.cta');

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(80% 60% at 50% -10%, rgba(223,187,94,0.12) 0%, transparent 60%)',
          }}
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <span className="mb-5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
              <span className="h-px w-8 bg-champagne-300/60" />
              {t('eyebrow')}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-pearl sm:text-6xl">
              {t('title')}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-pearl-dim sm:text-lg">
              {t('subtitle')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filterable grid */}
      <section className="border-b border-white/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ProjectsGrid />
        </div>
      </section>

      {/* CTA band */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div
              className="relative overflow-hidden rounded-3xl border border-champagne-300/20 px-7 py-14 text-center sm:px-14 sm:py-20"
              style={{
                background:
                  'radial-gradient(90% 120% at 50% 0%, rgba(223,187,94,0.16) 0%, transparent 60%), #0b1124',
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
                {tCta('eyebrow')}
              </p>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-medium leading-tight text-pearl sm:text-4xl">
                {tCta('title')}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-pearl-dim">
                {tCta('body')}
              </p>
              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-champagne-300 px-8 py-4 text-sm font-semibold text-obsidian-950 transition hover:bg-champagne-200"
              >
                {tCta('primary')}
                <Arrow className="flip-rtl text-base" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
