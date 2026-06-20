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
    <footer className="border-t-4 border-gold-400 bg-navy-900 text-cream-100/80">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-xl font-bold text-cream-50">
              {tSite('company')}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
              {tSite('tagline')}
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-100/60">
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
                    href={`/v2/services/${d.slug}`}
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
                <Link href="/v2" className="transition hover:text-gold-200">
                  {t('home')}
                </Link>
              </li>
              <li>
                <Link href="/v2/about" className="transition hover:text-gold-200">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link href="/v2/contact" className="transition hover:text-gold-200">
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

        <div className="mt-14 border-t border-white/10 pt-6 text-xs text-cream-100/50">
          <p>
            © {year} {tSite('companyFull')}. {tSite('rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
