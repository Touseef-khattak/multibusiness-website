'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import LanguageSwitcher from './LanguageSwitcher';
import { DivisionIcon, DIVISION_ACCENT, Menu, Close, ChevronDown, ArrowUpRight } from './icons';

export default function Navbar() {
  const t = useTranslations('v4.nav');
  const tDiv = useTranslations('divisions');
  const tItems = useTranslations('v4.divisions.items');
  const tSite = useTranslations('site');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { href: '/v4', label: t('home') },
    { href: '/v4/about', label: t('about') },
    { href: '/v4/projects', label: t('projects') },
    { href: '/v4/contact', label: t('contact') },
  ];
  const isActive = (href: string) =>
    href === '/v4' ? pathname === '/v4' : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-obsidian-950/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/v4" className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-wide text-pearl">
            {tSite('company')}
          </span>
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.34em] text-champagne-300">
            {t('home') && tSite('tagline')}
          </span>
        </Link>

        {/* desktop */}
        <div className="hidden items-center gap-7 lg:flex">
          {links.slice(0, 2).map((l) => (
            <NavLink key={l.href} href={l.href} active={isActive(l.href)} label={l.label} />
          ))}

          {/* divisions mega trigger */}
          <div
            className="relative"
            onMouseEnter={() => setMega(true)}
            onMouseLeave={() => setMega(false)}
          >
            <button
              className={`flex items-center gap-1.5 text-sm tracking-wide transition ${
                pathname.startsWith('/v4/services') ? 'text-champagne-300' : 'text-pearl-dim hover:text-pearl'
              }`}
            >
              {t('services')}
              <ChevronDown className={`text-sm transition ${mega ? 'rotate-180' : ''}`} />
            </button>
            {mega && (
              <div className="absolute start-1/2 top-full -translate-x-1/2 pt-5">
                <div className="w-[34rem] rounded-2xl border border-white/10 bg-obsidian-850/95 p-3 shadow-2xl backdrop-blur-xl">
                  <div className="grid gap-1.5">
                    {DIVISIONS.map((d) => (
                      <Link
                        key={d.key}
                        href={`/v4/services/${d.slug}`}
                        className="group flex items-start gap-4 rounded-xl p-3.5 transition hover:bg-white/[0.04]"
                      >
                        <span
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-xl"
                          style={{
                            backgroundColor: `${DIVISION_ACCENT[d.key]}1a`,
                            color: DIVISION_ACCENT[d.key],
                          }}
                        >
                          <DivisionIcon division={d.key} />
                        </span>
                        <span className="flex-1">
                          <span className="flex items-center gap-1.5 text-sm font-semibold text-pearl">
                            {tDiv(`${d.key}.name`)}
                            <ArrowUpRight className="flip-rtl text-sm text-champagne-300 opacity-0 transition group-hover:opacity-100" />
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-pearl-muted">
                            {tItems(`${d.key}.tagline`)}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {links.slice(2).map((l) => (
            <NavLink key={l.href} href={l.href} active={isActive(l.href)} label={l.label} />
          ))}

          <span className="h-5 w-px bg-white/15" />
          <LanguageSwitcher className="text-pearl-dim hover:text-champagne-200" />
          <Link
            href="/v4/contact"
            className="rounded-full bg-champagne-300 px-5 py-2.5 text-sm font-semibold text-obsidian-900 transition hover:bg-champagne-200"
          >
            {t('getQuote')}
          </Link>
        </div>

        {/* mobile */}
        <div className="flex items-center gap-4 lg:hidden">
          <LanguageSwitcher className="text-pearl-dim" />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'close' : 'menu'}
            className="text-2xl text-pearl"
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* mobile drawer */}
      {open && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 bg-obsidian-950 lg:hidden">
          <div className="mx-auto max-w-7xl px-5 py-5">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-lg px-3 py-3 text-base text-pearl-dim hover:bg-white/5"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="px-3 pb-1 pt-3 text-xs uppercase tracking-[0.25em] text-champagne-300/70">
                {t('services')}
              </li>
              {DIVISIONS.map((d) => (
                <li key={d.key}>
                  <Link
                    href={`/v4/services/${d.slug}`}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-pearl-dim hover:bg-white/5"
                  >
                    <span style={{ color: DIVISION_ACCENT[d.key] }}>
                      <DivisionIcon division={d.key} className="text-xl" />
                    </span>
                    {tDiv(`${d.key}.name`)}
                  </Link>
                </li>
              ))}
              <li className="mt-3">
                <Link
                  href="/v4/contact"
                  className="block rounded-full bg-champagne-300 px-4 py-3 text-center text-base font-semibold text-obsidian-900"
                >
                  {t('getQuote')}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={`relative text-sm tracking-wide transition ${
        active ? 'text-champagne-300' : 'text-pearl-dim hover:text-pearl'
      }`}
    >
      {label}
      {active && <span className="absolute -bottom-1.5 inset-x-0 h-px bg-champagne-300" />}
    </Link>
  );
}
