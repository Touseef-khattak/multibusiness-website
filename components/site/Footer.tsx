import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import { CONTACT_EMAIL, CONTACT_PHONE, whatsappLink } from '@/lib/config';
import { Mail, Phone, Pin, WhatsApp, Shield, ArrowUpRight } from './icons';

export default function Footer() {
  const t = useTranslations('site.nav');
  const tf = useTranslations('site.footer');
  const tDiv = useTranslations('divisions');
  const tSite = useTranslations('site');
  const tInfo = useTranslations('contact.info');
  const tw = useTranslations('whatsapp');

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-obsidian-950 text-pearl-dim">
      <div className="pointer-events-none absolute -top-32 start-1/4 h-72 w-72 rounded-full bg-champagne-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* brand */}
          <div className="lg:col-span-4">
            <Image
              src="/assets/logo-light.png"
              alt={tSite('company')}
              width={1024}
              height={1024}
              className="h-20 w-auto"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-pearl-muted">
              {tf('about')}
            </p>
            <a
              href={whatsappLink(tw('prefill'))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-champagne-300/30 px-4 py-2 text-sm font-medium text-champagne-200 transition hover:bg-champagne-300/10"
            >
              <WhatsApp className="text-base" />
              {tw('float')}
            </a>
          </div>

          {/* quick links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-champagne-300">
              {tf('quickLinks')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="transition hover:text-pearl">{t('home')}</Link></li>
              <li><Link href="/about" className="transition hover:text-pearl">{t('about')}</Link></li>
              <li><Link href="/projects" className="transition hover:text-pearl">{t('projects')}</Link></li>
              <li><Link href="/contact" className="transition hover:text-pearl">{t('contact')}</Link></li>
            </ul>
          </div>

          {/* divisions */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-champagne-300">
              {tf('divisionsTitle')}
            </h3>
            <ul className="space-y-3 text-sm">
              {DIVISIONS.map((d) => (
                <li key={d.key}>
                  <Link
                    href={`/services/${d.slug}`}
                    className="group inline-flex items-center gap-1.5 transition hover:text-pearl"
                  >
                    {tDiv(`${d.key}.name`)}
                    <ArrowUpRight className="flip-rtl text-xs text-champagne-300 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-champagne-300">
              {tf('contactTitle')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="text-base text-champagne-300" />
                <span dir="ltr" className="text-start">{CONTACT_PHONE}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-base text-champagne-300" />
                <span dir="ltr" className="text-start">{CONTACT_EMAIL}</span>
              </li>
              <li className="flex items-center gap-3">
                <Pin className="text-base text-champagne-300" />
                <span>{tInfo('locationValue')}</span>
              </li>
            </ul>
            <p className="mt-5 text-xs text-pearl-muted">{tf('newsletterNote')}</p>
          </div>
        </div>

        {/* vision strip */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-pearl-muted">
            {/* <Shield className="text-sm text-champagne-300" />
            {tf('vision')} */}
            {tf('credit')}{' '}
            <a
              href="https://digitalkarvan.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-champagne-300 underline-offset-2 transition hover:text-champagne-200 hover:underline"
            >
              DigitalKarvan
            </a>
          </p>
          <p className="text-xs text-pearl-muted">
            © 2026 {tSite('companyFull')}. {tSite('rights')}
          </p>
        </div>

        {/* development credit */}
        {/* <div className="text-center text-xs text-pearl-muted">
          {tf('credit')}{' '}
          <a
            href="https://digitalkarvan.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-champagne-300 underline-offset-2 transition hover:text-champagne-200 hover:underline"
          >
            DigitalKarvan
          </a>
        </div> */}
      </div>
    </footer>
  );
}
