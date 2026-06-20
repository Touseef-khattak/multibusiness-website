'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import { ArrowIcon, DivisionIcon } from './icons';

export default function DivisionAccordion() {
  const t = useTranslations('home');
  const tDiv = useTranslations('divisions');
  const [openKey, setOpenKey] = useState<string>(DIVISIONS[0].key);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur">
      {DIVISIONS.map((d, i) => {
        const isOpen = openKey === d.key;
        const panelId = `division-panel-${d.key}`;
        const btnId = `division-button-${d.key}`;
        return (
          <div
            key={d.key}
            className={`border-white/10 ${i > 0 ? 'border-t' : ''} ${
              isOpen ? 'bg-white/[0.03]' : ''
            }`}
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenKey(isOpen ? '' : d.key)}
                className={`group flex w-full items-center gap-5 px-5 py-6 text-start transition sm:px-8 ${
                  isOpen
                    ? 'border-s-2 border-gold-400'
                    : 'border-s-2 border-transparent hover:bg-white/[0.02]'
                }`}
              >
                <span
                  className={`font-display text-2xl font-bold tabular-nums transition-colors sm:text-3xl ${
                    isOpen ? 'text-gold-300' : 'text-gold-400/50'
                  }`}
                >
                  {d.index}
                </span>
                <span
                  className={`flex-1 font-display text-lg font-semibold tracking-tight transition-colors sm:text-xl ${
                    isOpen ? 'text-cream-50' : 'text-cream-100/80'
                  }`}
                >
                  {tDiv(`${d.key}.name`)}
                </span>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-lg transition ${
                    isOpen
                      ? 'border-gold-400/60 bg-gold-400/10 text-gold-200'
                      : 'border-white/15 text-cream-100/60 group-hover:border-gold-400/40'
                  }`}
                  aria-hidden
                >
                  <DivisionIcon division={d.key} className="text-xl" />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-7 ps-[3.75rem] sm:px-8 sm:ps-[5.25rem]">
                  <p className="max-w-xl text-sm leading-relaxed text-cream-100/75 sm:text-base">
                    {tDiv(`${d.key}.short`)}
                  </p>
                  <Link
                    href={`/v3/services/${d.slug}`}
                    className="group/link mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-200 transition hover:text-gold-100"
                    tabIndex={isOpen ? 0 : -1}
                  >
                    {t('divisions.learnMore')}
                    <ArrowIcon className="flip-rtl text-base transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
