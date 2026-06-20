import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import ContactForm from '@/components/v3/ContactForm';
import { WhatsAppIcon, PinIcon, ClockIcon, ArrowIcon } from '@/components/v3/icons';
import { whatsappLink, MAP_EMBED_SRC } from '@/lib/config';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const ti = await getTranslations('contact.info');
  const tw = await getTranslations('whatsapp');

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-cream-50">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-950 to-navy-950" />
          <div className="absolute left-1/2 top-[-10rem] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-gold-500/15 blur-3xl animate-glow-pulse" />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {t('title')}
          </h1>
          <div className="mt-6 h-px w-24 bg-gold-400/40" />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
            {t('intro')}
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section className="bg-navy-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-5">
            <a
              href={whatsappLink(tw('prefill'))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition hover:border-gold-400/40"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#25D366] text-2xl text-white">
                <WhatsAppIcon />
              </span>
              <div>
                <p className="font-display text-base font-bold text-cream-50">
                  {ti('whatsappLabel')}
                </p>
                <p className="text-sm text-cream-100/60">{ti('whatsappText')}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-gold-200">
                  {ti('whatsappCta')}
                  <ArrowIcon className="flip-rtl text-sm" />
                </span>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-400/10 text-2xl text-gold-300">
                <PinIcon />
              </span>
              <div>
                <p className="font-display text-base font-bold text-cream-50">
                  {ti('locationLabel')}
                </p>
                <p className="text-sm text-cream-100/60">{ti('locationValue')}</p>
                <p className="mt-1 text-xs text-cream-100/40">
                  {ti('locationNote')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-400/10 text-2xl text-gold-300">
                <ClockIcon />
              </span>
              <div>
                <p className="font-display text-base font-bold text-cream-50">
                  {ti('responseLabel')}
                </p>
                <p className="text-sm text-cream-100/60">{ti('responseValue')}</p>
              </div>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title={ti('locationLabel')}
                src={MAP_EMBED_SRC}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
