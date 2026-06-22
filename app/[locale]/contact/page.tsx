import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import Reveal from '@/components/site/Reveal';
import ContactForm from '@/components/site/ContactForm';
import { WhatsApp, Clock, Pin, Phone, ArrowUpRight } from '@/components/site/icons';
import { whatsappLink, MAP_EMBED_SRC } from '@/lib/config';

interface Branch {
  city: string;
  address: string;
  phone: string;
}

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
  const tv4 = await getTranslations('site.contact');
  const tw = await getTranslations('whatsapp');

  const branches = tv4.raw('branches') as Branch[];

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(80% 60% at 50% -10%, rgba(223,187,94,0.12) 0%, transparent 60%)',
          }}
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-pearl sm:text-6xl">
              {t('title')}
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-pearl-dim sm:text-lg">
              {t('intro')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Form (glass card) */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm sm:p-10">
                <h2 className="font-display text-2xl font-medium text-pearl">
                  {tv4('formTitle')}
                </h2>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-5">
            {/* WhatsApp */}
            <Reveal delay={0.06}>
              <a
                href={whatsappLink(tw('prefill'))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-obsidian-900/50 p-6 transition hover:border-champagne-300/40"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#25D366] text-2xl text-white">
                  <WhatsApp />
                </span>
                <div>
                  <p className="font-display text-base font-medium text-pearl">
                    {ti('whatsappLabel')}
                  </p>
                  <p className="text-sm text-pearl-muted">
                    {ti('whatsappText')}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-champagne-300">
                    {ti('whatsappCta')}
                    <ArrowUpRight className="flip-rtl text-sm" />
                  </span>
                </div>
              </a>
            </Reveal>

            {/* Response time */}
            <Reveal delay={0.12}>
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-obsidian-900/50 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-champagne-300/25 bg-champagne-300/10 text-2xl text-champagne-300">
                  <Clock />
                </span>
                <div>
                  <p className="font-display text-base font-medium text-pearl">
                    {ti('responseLabel')}
                  </p>
                  <p className="text-sm text-pearl-muted">
                    {ti('responseValue')}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Store locator */}
            <Reveal delay={0.18}>
              <div className="rounded-2xl border border-white/10 bg-obsidian-900/50 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
                  {tv4('locatorTitle')}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-pearl-dim">
                  {tv4('locatorBody')}
                </p>

                <ul className="mt-5 space-y-5">
                  {branches.map((b) => (
                    <li
                      key={b.city}
                      className="border-t border-white/8 pt-5 first:border-t-0 first:pt-0"
                    >
                      <p className="font-display text-base font-medium text-pearl">
                        {b.city}
                      </p>
                      <p className="mt-2 flex items-start gap-2 text-sm text-pearl-muted">
                        <Pin className="mt-0.5 shrink-0 text-base text-champagne-300" />
                        <span>{b.address}</span>
                      </p>
                      <p className="mt-1.5 flex items-center gap-2 text-sm text-pearl-muted">
                        <Phone className="shrink-0 text-base text-champagne-300" />
                        <a
                          href={`tel:${b.phone.replace(/\s+/g, '')}`}
                          dir="ltr"
                          className="text-start transition hover:text-pearl"
                        >
                          {b.phone}
                        </a>
                      </p>
                    </li>
                  ))}
                </ul>

                {/* Map */}
                <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
                  <iframe
                    title={tv4('mapTitle')}
                    src={MAP_EMBED_SRC}
                    className="h-56 w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>

            {/* Prefer to chat note */}
            <Reveal delay={0.22}>
              <div className="rounded-2xl border border-white/10 bg-obsidian-900/50 p-6">
                <p className="font-display text-base font-medium text-pearl">
                  {tv4('chatTitle')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-pearl-muted">
                  {tv4('chatBody')}
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </main>
  );
}
