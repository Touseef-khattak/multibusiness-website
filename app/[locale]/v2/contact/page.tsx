import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import ContactForm from '@/components/v2/ContactForm';
import { WhatsAppIcon, PinIcon, ClockIcon, ArrowIcon } from '@/components/v2/icons';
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
      <section className="bg-cream-50">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <h1 className="font-display text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
            {t('title')}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-700 sm:text-lg">
            {t('intro')}
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section className="border-t border-navy-900/10 bg-cream-100">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-navy-900/10 bg-cream-50 p-6 shadow-sm sm:p-8">
              <ContactForm />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-5">
            <a
              href={whatsappLink(tw('prefill'))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-navy-900/10 bg-white p-6 transition hover:border-gold-400 hover:shadow-md"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#25D366] text-2xl text-white">
                <WhatsAppIcon />
              </span>
              <div>
                <p className="font-display text-base font-bold text-navy-900">
                  {ti('whatsappLabel')}
                </p>
                <p className="text-sm text-navy-600">{ti('whatsappText')}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-gold-700">
                  {ti('whatsappCta')}
                  <ArrowIcon className="flip-rtl text-sm" />
                </span>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-navy-900/10 bg-white p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-100 text-2xl text-gold-700">
                <PinIcon />
              </span>
              <div>
                <p className="font-display text-base font-bold text-navy-900">
                  {ti('locationLabel')}
                </p>
                <p className="text-sm text-navy-600">{ti('locationValue')}</p>
                <p className="mt-1 text-xs text-navy-400">{ti('locationNote')}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-navy-900/10 bg-white p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-100 text-2xl text-gold-700">
                <ClockIcon />
              </span>
              <div>
                <p className="font-display text-base font-bold text-navy-900">
                  {ti('responseLabel')}
                </p>
                <p className="text-sm text-navy-600">{ti('responseValue')}</p>
              </div>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-navy-900/10">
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
