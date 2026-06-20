import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Inter, Tajawal } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import '../globals.css';

// Base faces for the switcher landing. Each variant loads its own fonts in its subtree.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-base-latin',
  display: 'swap',
});
const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700'],
  variable: '--font-base-arabic',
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

  return (
    <html lang={locale} dir={dir} className={`${inter.variable} ${tajawal.variable}`}>
      <body className={locale === 'ar' ? 'font-[var(--font-base-arabic)]' : ''}>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
