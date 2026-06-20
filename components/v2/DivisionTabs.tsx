'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { DIVISIONS, type DivisionKey } from '@/lib/divisions';
import { DivisionIcon, ArrowIcon } from './icons';

export default function DivisionTabs() {
  const t = useTranslations('home');
  const tDiv = useTranslations('divisions');
  const [active, setActive] = useState<DivisionKey>('medical');
  const current = DIVISIONS.find((d) => d.key === active) ?? DIVISIONS[0];

  return (
    <div>
      {/* Tabs */}
      <div
        role="tablist"
        aria-label={t('divisions.title')}
        className="grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {DIVISIONS.map((d) => {
          const selected = d.key === active;
          return (
            <button
              key={d.key}
              role="tab"
              id={`tab-${d.key}`}
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${d.key}`}
              onClick={() => setActive(d.key)}
              className={`flex items-center gap-4 rounded-2xl border px-5 py-4 text-start transition ${
                selected
                  ? 'border-gold-400 bg-gold-400 text-navy-900 shadow-md'
                  : 'border-navy-900/10 bg-white text-navy-800 hover:border-gold-300 hover:bg-cream-100'
              }`}
            >
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-2xl ${
                  selected ? 'bg-navy-900 text-gold-300' : 'bg-gold-100 text-gold-700'
                }`}
              >
                <DivisionIcon division={d.key} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-xs font-bold opacity-70">
                  {d.index}
                </span>
                <span className="block text-sm font-bold leading-tight">
                  {tDiv(`${d.key}.name`)}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div
        role="tabpanel"
        id={`panel-${current.key}`}
        aria-labelledby={`tab-${current.key}`}
        key={current.key}
        className="mt-6 grid animate-fade-up items-center gap-8 rounded-3xl border border-navy-900/10 bg-white p-8 sm:p-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-3">
          <span className="grid aspect-square w-full place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 text-[5rem] text-navy-900">
            <DivisionIcon division={current.key} />
          </span>
        </div>
        <div className="lg:col-span-9">
          <span className="font-display text-4xl font-bold text-gold-400">
            {current.index}
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-navy-900 sm:text-3xl">
            {tDiv(`${current.key}.name`)}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-700">
            {tDiv(`${current.key}.short`)}
          </p>
          <Link
            href={`/v2/services/${current.slug}`}
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-cream-50 transition hover:bg-navy-800"
          >
            {t('divisions.learnMore')}
            <ArrowIcon className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
