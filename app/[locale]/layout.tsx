import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  Cormorant_Garamond,
  Manrope,
  Reem_Kufi,
  IBM_Plex_Sans_Arabic,
} from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import ChatWidget from '@/components/site/ChatWidget';
import '../globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});
const reem = Reem_Kufi({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-reem',
  display: 'swap',
});
const plexAr = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-ar',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Khalid Attallah Al Osaimi Est.',
    template: '%s · Khalid Attallah Al Osaimi Est.',
  },
  description:
    'Medical equipment, perfume & cosmetic development, and construction & waterproofing across Saudi Arabia.',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const fontVars =
    locale === 'ar'
      ? ({ '--font-display': 'var(--font-reem)', '--font-body': 'var(--font-plex-ar)' } as CSSProperties)
      : ({ '--font-display': 'var(--font-cormorant)', '--font-body': 'var(--font-manrope)' } as CSSProperties);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${cormorant.variable} ${manrope.variable} ${reem.variable} ${plexAr.variable}`}
    >
      <body>
        <NextIntlClientProvider>
          <div
            style={fontVars}
            className="min-h-screen bg-obsidian-950 font-body text-pearl antialiased selection:bg-champagne-300/30 selection:text-pearl"
          >
            <Navbar />
            <main>{children}</main>
            <Footer />
            <ChatWidget />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
