'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import LanguageSwitcher from './LanguageSwitcher';
import { MenuIcon, CloseIcon } from './icons';

export default function Navbar() {
  const t = useTranslations('nav');
  const tDiv = useTranslations('divisions');
  const tSite = useTranslations('site');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/v1', label: t('home') },
    { href: '/v1/about', label: t('about') },
    { href: '/v1/contact', label: t('contact') },
  ];

  const isActive = (href: string) =>
    href === '/v1' ? pathname === '/v1' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-400/15 bg-navy-900/95 text-cream-50 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand */}
        <Link href="/v1" className="group flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-wide text-cream-50 sm:text-xl">
            {tSite('company')}
          </span>
          <span className="mt-0.5 text-[0.62rem] uppercase tracking-[0.32em] text-gold-300">
            {tSite('tagline')}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative text-sm font-medium tracking-wide transition hover:text-gold-200 ${
                isActive(l.href) ? 'text-gold-200' : 'text-cream-100/85'
              }`}
            >
              {l.label}
              {isActive(l.href) && (
                <span className="absolute -bottom-2 inset-x-0 h-px bg-gold-400" />
              )}
            </Link>
          ))}

          {/* Divisions dropdown */}
          <div className="group relative">
            <button className="flex items-center gap-1 text-sm font-medium tracking-wide text-cream-100/85 transition hover:text-gold-200">
              {t('services')}
              <span className="text-xs">▾</span>
            </button>
            <div className="invisible absolute end-0 top-full pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
              <ul className="w-72 rounded-lg border border-gold-400/15 bg-navy-800 p-2 shadow-2xl">
                {DIVISIONS.map((d) => (
                  <li key={d.key}>
                    <Link
                      href={`/v1/services/${d.slug}`}
                      className="flex items-start gap-3 rounded-md px-3 py-2.5 transition hover:bg-navy-700"
                    >
                      <span className="font-display text-sm text-gold-300">
                        {d.index}
                      </span>
                      <span className="text-sm text-cream-100">
                        {tDiv(`${d.key}.name`)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <LanguageSwitcher className="text-cream-100/85 hover:text-gold-200" />

          <Link
            href="/v1/contact"
            className="rounded-sm border border-gold-400 px-5 py-2.5 text-sm font-semibold text-gold-200 transition hover:bg-gold-400 hover:text-navy-900"
          >
            {t('requestConsultation')}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-4 lg:hidden">
          <LanguageSwitcher className="text-cream-100/85" />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t('close') : t('menu')}
            className="text-2xl text-cream-50"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-gold-400/15 bg-navy-900 lg:hidden">
          <div className="mx-auto max-w-7xl px-5 py-4">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-3 text-base text-cream-100 hover:bg-navy-800"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 px-3 pb-1 pt-2 text-xs uppercase tracking-widest text-gold-300/70">
                {t('services')}
              </li>
              {DIVISIONS.map((d) => (
                <li key={d.key}>
                  <Link
                    href={`/v1/services/${d.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-md px-3 py-3 text-base text-cream-100 hover:bg-navy-800"
                  >
                    <span className="font-display text-sm text-gold-300">
                      {d.index}
                    </span>
                    {tDiv(`${d.key}.name`)}
                  </Link>
                </li>
              ))}
              <li className="mt-3">
                <Link
                  href="/v1/contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-sm bg-gold-400 px-3 py-3 text-center text-base font-semibold text-navy-900"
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
