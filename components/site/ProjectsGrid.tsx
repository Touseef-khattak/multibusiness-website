'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Reveal from '@/components/site/Reveal';
import { DivisionIcon, DIVISION_ACCENT } from '@/components/site/icons';
import type { DivisionKey } from '@/lib/divisions';

interface ProjectItem {
  title: string;
  division: DivisionKey;
  category: string;
  location: string;
  year: string;
  summary: string;
}

type Filter = 'all' | DivisionKey;
const FILTERS: Filter[] = ['all', 'medical', 'perfumes', 'construction'];

// Client-side filterable portfolio grid for v4. Server passes the localized
// items + labels so this stays purely presentational state.
export default function ProjectsGrid() {
  const t = useTranslations('site.projects');
  const items = t.raw('items') as ProjectItem[];
  const [active, setActive] = useState<Filter>('all');

  const filtered =
    active === 'all' ? items : items.filter((p) => p.division === active);

  return (
    <div>
      {/* Filter tabs */}
      <Reveal>
        <div
          role="tablist"
          aria-label={t('eyebrow')}
          className="flex flex-wrap gap-2.5"
        >
          {FILTERS.map((f) => {
            const selected = active === f;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(f)}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                  selected
                    ? 'border-champagne-300 bg-champagne-300 text-obsidian-950'
                    : 'border-white/12 text-pearl-dim hover:border-champagne-300/50 hover:text-pearl'
                }`}
              >
                {t(`filters.${f}`)}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Grid */}
      <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => {
          const accent = DIVISION_ACCENT[p.division];
          return (
            <Reveal
              key={`${active}-${p.title}`}
              as="div"
              delay={(i % 3) * 0.08}
            >
              <article className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-obsidian-900/50 transition hover:border-white/20">
                {/* Placeholder visual tinted by division accent */}
                <div
                  className="relative grid h-44 place-items-center overflow-hidden"
                  style={{
                    background: `radial-gradient(120% 120% at 80% 0%, ${accent}33 0%, transparent 60%), linear-gradient(160deg, #121b33 0%, #0b1124 100%)`,
                  }}
                >
                  <DivisionIcon
                    division={p.division}
                    className="text-6xl opacity-70"
                    style={{ color: accent }}
                  />
                  <span
                    className="absolute inset-x-0 bottom-0 h-px"
                    style={{ background: `linear-gradient(90deg, transparent, ${accent}99, transparent)` }}
                  />
                </div>

                <div className="p-6">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em]"
                    style={{
                      color: accent,
                      borderColor: `${accent}55`,
                      backgroundColor: `${accent}14`,
                    }}
                  >
                    {t(`filters.${p.division}`)}
                  </span>

                  <h3 className="mt-4 font-display text-lg font-medium leading-snug text-pearl">
                    {p.title}
                  </h3>

                  <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-pearl-muted">
                    <span>{p.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{p.location}</span>
                    <span aria-hidden="true">·</span>
                    <span dir="ltr">{p.year}</span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-pearl-dim">
                    {p.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
