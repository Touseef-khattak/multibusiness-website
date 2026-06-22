import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { DivisionKey } from '@/lib/divisions';
import { DivisionIcon, DIVISION_ACCENT, Arrow } from '@/components/site/icons';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

interface ProjectItem {
  title: string;
  division: DivisionKey;
  category: string;
  location: string;
  year: string;
  summary: string;
}

export default async function ProjectsPreview() {
  const t = await getTranslations('site.projects');
  const items = (t.raw('items') as ProjectItem[]).slice(0, 3);

  return (
    <section className="bg-obsidian-900">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={t('eyebrow')}
            title={t('title')}
            subtitle={t('subtitle')}
          />
          <Reveal delay={0.1} className="shrink-0">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-champagne-300 transition hover:text-champagne-200"
            >
              <span className="border-b border-champagne-300/40 pb-0.5">{t('viewAll')}</span>
              <Arrow className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:mt-16 lg:grid-cols-3">
          {items.map((item, i) => {
            const accent = DIVISION_ACCENT[item.division];
            return (
              <Reveal key={i} delay={i * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-pearl/10 bg-obsidian-850 transition hover:border-pearl/20">
                  {/* Placeholder visual tinted by division accent */}
                  <div
                    className="relative aspect-[16/10] overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${accent}26, rgba(0,0,0,0.4))` }}
                  >
                    <div
                      className="absolute inset-0 grid place-items-center text-7xl transition-transform duration-500 group-hover:scale-105"
                      style={{ color: accent }}
                    >
                      <DivisionIcon division={item.division} />
                    </div>
                    <span
                      className="absolute top-4 inline-flex items-center rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider ltr:left-4 rtl:right-4"
                      style={{ color: accent, backgroundColor: `${accent}26` }}
                    >
                      {t(`filters.${item.division}`)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-medium leading-snug text-pearl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-xs font-medium uppercase tracking-wider text-pearl-muted">
                      {item.category} · {item.location} · {item.year}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-pearl-dim">{item.summary}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
