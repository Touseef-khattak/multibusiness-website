import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export const dynamic = 'force-static';

const VARIANTS = [
  {
    id: 'v1',
    href: '/v1',
    titleKey: 'v1Title',
    descKey: 'v1Desc',
    swatch: ['#0b1124', '#1a2747', '#d4a437'],
    label: 'Editorial Heritage',
  },
  {
    id: 'v2',
    href: '/v2',
    titleKey: 'v2Title',
    descKey: 'v2Desc',
    swatch: ['#f8f3e9', '#d4a437', '#1a2747'],
    label: 'Modern Corporate',
  },
  {
    id: 'v3',
    href: '/v3',
    titleKey: 'v3Title',
    descKey: 'v3Desc',
    swatch: ['#060a18', '#0b1124', '#dfbb5e'],
    label: 'Dark Luxe',
  },
] as const;

export default async function SwitcherPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('switcher');
  const tSite = await getTranslations('site');
  const otherLocale = locale === 'ar' ? 'en' : 'ar';
  const otherLabel = locale === 'ar' ? 'EN' : 'AR';

  return (
    <main className="min-h-screen bg-navy-950 text-cream-50 font-[var(--font-base-latin)] selection:bg-gold-400/30">
      {/* ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 start-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute bottom-0 end-0 h-80 w-80 rounded-full bg-navy-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <header className="mb-12 flex items-start justify-between gap-6">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-gold-300">
              {t('eyebrow')}
            </p>
            <h1 className="font-[var(--font-base-arabic)] text-3xl font-bold tracking-tight sm:text-5xl">
              {t('title')}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream-200/70 sm:text-base">
              {t('subtitle')}
            </p>
          </div>
          <Link
            href="/"
            locale={otherLocale}
            className="shrink-0 rounded-full border border-gold-400/40 px-4 py-2 text-sm font-semibold text-gold-200 transition hover:bg-gold-400/10"
            aria-label={t('langLabel')}
          >
            {otherLabel}
          </Link>
        </header>

        {/* Featured flagship — v4 */}
        <Link
          href="/v4"
          className="group relative mb-6 block overflow-hidden rounded-3xl border border-[#e6c98c]/30 bg-gradient-to-br from-[#0e0e11] via-[#0a0a0c] to-[#1b1b22] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#e6c98c]/60 sm:p-10"
        >
          <div className="pointer-events-none absolute -top-20 end-0 h-64 w-64 rounded-full bg-[#e6c98c]/10 blur-3xl transition group-hover:bg-[#e6c98c]/20" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e6c98c] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[#0a0a0c]">
                ★ {t('flagshipBadge')}
              </span>
              <h2 className="mt-4 font-[var(--font-base-arabic)] text-2xl font-bold text-[#f5f5f2] sm:text-3xl">
                {t('v4Title')}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cfcfca] sm:text-base">
                {t('v4Desc')}
              </p>
              <div className="mt-5 flex gap-1.5">
                {['#0a0a0c', '#1b1b22', '#e6c98c', '#5bb8b0', '#cf9a87', '#d9a05b'].map(
                  (c) => (
                    <span
                      key={c}
                      className="h-7 w-7 rounded-md ring-1 ring-white/10"
                      style={{ backgroundColor: c }}
                    />
                  ),
                )}
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e6c98c] px-6 py-3.5 text-sm font-semibold text-[#0a0a0c] transition group-hover:bg-[#f5ead0]">
              {t('enter')}
              <span className="flip-rtl transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
        </Link>

        {/* Alternative directions */}
        <div className="grid gap-6 md:grid-cols-3">
          {VARIANTS.map((v) => (
            <Link
              key={v.id}
              href={v.href}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:bg-white/[0.05]"
            >
              <div className="mb-5 flex gap-1.5">
                {v.swatch.map((c, i) => (
                  <span
                    key={i}
                    className="h-8 w-8 rounded-md ring-1 ring-white/10"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-300/80">
                {v.id.toUpperCase()} · {v.label}
              </span>
              <h3 className="mt-2 font-[var(--font-base-arabic)] text-xl font-bold text-cream-50">
                {t(v.titleKey)}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-200/70">
                {t(v.descKey)}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-200">
                {t('enter')}
                <span className="flip-rtl transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>

        <footer className="mt-16 border-t border-white/10 pt-6 text-xs text-cream-200/40">
          <p>{t('note')}</p>
          <p className="mt-1">{tSite('companyFull')}</p>
        </footer>
      </div>
    </main>
  );
}
