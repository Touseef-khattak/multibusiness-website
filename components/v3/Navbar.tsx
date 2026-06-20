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
    { href: '/v3', label: t('home') },
    { href: '/v3/about', label: t('about') },
    { href: '/v3/contact', label: t('contact') },
  ];

  const isActive = (href: string) =>
    href === '/v3' ? pathname === '/v3' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-400/15 bg-navy-950/70 text-cream-100 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand */}
        <Link href="/v3" className="group flex flex-col leading-none">
          <span className="font-display text-base font-semibold tracking-tight text-cream-50 sm:text-lg">
            {tSite('company')}
          </span>
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.34em] text-gold-300/80">
            {tSite('tagline')}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`group relative text-sm font-medium tracking-wide transition hover:text-gold-200 ${
                isActive(l.href) ? 'text-gold-200' : 'text-cream-100/80'
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-2 inset-x-0 h-px bg-gold-400 transition-opacity ${
                  isActive(l.href) ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                }`}
              />
            </Link>
          ))}

          {/* Divisions dropdown */}
          <div className="group relative">
            <button className="flex items-center gap-1 text-sm font-medium tracking-wide text-cream-100/80 transition hover:text-gold-200">
              {t('services')}
              <span className="text-[0.6rem]">▾</span>
            </button>
            <div className="invisible absolute end-0 top-full pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
              <ul className="w-72 rounded-xl border border-white/10 bg-navy-900/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                {DIVISIONS.map((d) => (
                  <li key={d.key}>
                    <Link
                      href={`/v3/services/${d.slug}`}
                      className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition hover:bg-white/[0.05]"
                    >
                      <span className="font-display text-sm tabular-nums text-gold-300">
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

          <LanguageSwitcher />

          <Link
            href="/v3/contact"
            className="rounded-full border border-gold-400/60 px-5 py-2 text-sm font-semibold text-gold-200 shadow-[0_0_20px_-6px_rgba(212,164,55,0.6)] transition hover:bg-gold-400 hover:text-navy-950"
          >
            {t('requestConsultation')}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t('close') : t('menu')}
            aria-expanded={open}
            className="text-2xl text-cream-50"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-navy-950/95 backdrop-blur-xl lg:hidden">
          <div className="mx-auto max-w-7xl px-5 py-4">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-base text-cream-100 hover:bg-white/[0.05]"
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
                    href={`/v3/services/${d.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-cream-100 hover:bg-white/[0.05]"
                  >
                    <span className="font-display text-sm tabular-nums text-gold-300">
                      {d.index}
                    </span>
                    {tDiv(`${d.key}.name`)}
                  </Link>
                </li>
              ))}
              <li className="mt-3">
                <Link
                  href="/v3/contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-gold-400 px-3 py-3 text-center text-base font-semibold text-navy-950"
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
