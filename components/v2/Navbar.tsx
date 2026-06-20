'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import LanguageSwitcher from './LanguageSwitcher';
import { MenuIcon, CloseIcon, ChevronIcon, DivisionIcon, ArrowIcon } from './icons';

export default function Navbar() {
  const t = useTranslations('nav');
  const tDiv = useTranslations('divisions');
  const tSite = useTranslations('site');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const links = [
    { href: '/v2', label: t('home') },
    { href: '/v2/about', label: t('about') },
    { href: '/v2/contact', label: t('contact') },
  ];

  const isActive = (href: string) =>
    href === '/v2' ? pathname === '/v2' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-900/10 bg-cream-50/90 text-navy-900 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand */}
        <Link href="/v2" className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight text-navy-900 sm:text-xl">
            {tSite('company')}
          </span>
          <span className="mt-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-gold-600">
            {tSite('tagline')}
          </span>
        </Link>

        {/* Desktop nav */}
        <div
          className="hidden items-center gap-8 lg:flex"
          onMouseLeave={() => setMegaOpen(false)}
        >
          <Link
            href="/v2"
            className={`text-sm font-semibold tracking-wide transition hover:text-gold-600 ${
              isActive('/v2') ? 'text-gold-600' : 'text-navy-700'
            }`}
          >
            {t('home')}
          </Link>

          {/* Divisions mega-menu trigger */}
          <div className="static">
            <button
              type="button"
              aria-expanded={megaOpen}
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((v) => !v)}
              className={`flex items-center gap-1 text-sm font-semibold tracking-wide transition hover:text-gold-600 ${
                megaOpen ? 'text-gold-600' : 'text-navy-700'
              }`}
            >
              {t('services')}
              <ChevronIcon
                className={`text-xs transition-transform ${megaOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-semibold tracking-wide transition hover:text-gold-600 ${
                isActive(l.href) ? 'text-gold-600' : 'text-navy-700'
              }`}
            >
              {l.label}
            </Link>
          ))}

          <LanguageSwitcher />

          <Link
            href="/v2/contact"
            className="rounded-full bg-gold-400 px-5 py-2.5 text-sm font-bold text-navy-900 shadow-sm transition hover:bg-gold-300"
          >
            {t('requestConsultation')}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t('close') : t('menu')}
            className="text-2xl text-navy-900"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Desktop mega-menu panel (full-width) */}
      {megaOpen && (
        <div
          className="absolute inset-x-0 top-full hidden border-b border-navy-900/10 bg-cream-50 shadow-xl lg:block"
          onMouseEnter={() => setMegaOpen(true)}
          onMouseLeave={() => setMegaOpen(false)}
        >
          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">
              {t('services')}
            </p>
            <div className="grid gap-5 md:grid-cols-3">
              {DIVISIONS.map((d) => (
                <Link
                  key={d.key}
                  href={`/v2/services/${d.slug}`}
                  onClick={() => setMegaOpen(false)}
                  className="group flex items-start gap-4 rounded-2xl border border-navy-900/10 bg-white p-5 transition hover:border-gold-400 hover:shadow-md"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-100 text-2xl text-gold-700">
                    <DivisionIcon division={d.key} />
                  </span>
                  <div className="flex-1">
                    <p className="font-display text-sm font-bold text-navy-900">
                      {tDiv(`${d.key}.name`)}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-navy-600">
                      {tDiv(`${d.key}.short`)}
                    </p>
                  </div>
                  <ArrowIcon className="flip-rtl mt-1 text-base text-gold-600 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-navy-900/10 bg-cream-50 lg:hidden">
          <div className="mx-auto max-w-7xl px-5 py-4">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-3 text-base font-medium text-navy-800 hover:bg-cream-100"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-widest text-gold-600">
                {t('services')}
              </li>
              {DIVISIONS.map((d) => (
                <li key={d.key}>
                  <Link
                    href={`/v2/services/${d.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-base text-navy-800 hover:bg-cream-100"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gold-100 text-lg text-gold-700">
                      <DivisionIcon division={d.key} />
                    </span>
                    {tDiv(`${d.key}.name`)}
                  </Link>
                </li>
              ))}
              <li className="mt-3">
                <Link
                  href="/v2/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-full bg-gold-400 px-3 py-3 text-center text-base font-bold text-navy-900"
                >
                  {t('requestConsultation')}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
