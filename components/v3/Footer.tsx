import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import { CONTACT_EMAIL, CONTACT_PHONE } from '@/lib/config';
import { MailIcon, PhoneIcon, PinIcon } from './icons';

export default function Footer() {
  const t = useTranslations('nav');
  const tDiv = useTranslations('divisions');
  const tSite = useTranslations('site');
  const tContact = useTranslations('contact.info');
  const year = 2026;

  return (
    <footer className="relative overflow-hidden border-t border-gold-400/15 bg-navy-950 text-cream-100/75">
      <div
        className="pointer-events-none absolute -top-20 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-lg font-semibold text-cream-50">
              {tSite('company')}
            </p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-[0.3em] text-gold-300/80">
              {tSite('tagline')}
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-100/55">
              {tDiv('medical.short')}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold-300">
              {t('services')}
            </h3>
            <ul className="space-y-3 text-sm">
              {DIVISIONS.map((d) => (
                <li key={d.key}>
                  <Link
                    href={`/v3/services/${d.slug}`}
                    className="transition hover:text-gold-200"
                  >
                    {tDiv(`${d.key}.name`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold-300">
              {t('menu')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/v3" className="transition hover:text-gold-200">
                  {t('home')}
                </Link>
              </li>
              <li>
                <Link href="/v3/about" className="transition hover:text-gold-200">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link href="/v3/contact" className="transition hover:text-gold-200">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold-300">
              {t('contact')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <PhoneIcon className="text-base text-gold-300" />
                <span dir="ltr" className="text-start">
                  {CONTACT_PHONE}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="text-base text-gold-300" />
                <span dir="ltr" className="text-start">
                  {CONTACT_EMAIL}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <PinIcon className="text-base text-gold-300" />
                <span>{tContact('locationValue')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 h-px bg-gold-400/15" />
        <p className="mt-6 text-xs text-cream-100/45">
          © {year} {tSite('companyFull')}. {tSite('rights')}
        </p>
      </div>
    </footer>
  );
}
