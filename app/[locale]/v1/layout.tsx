import type { CSSProperties } from 'react';
import { Playfair_Display, Inter, Noto_Naskh_Arabic } from 'next/font/google';
import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/v1/Navbar';
import Footer from '@/components/v1/Footer';
import WhatsAppFloat from '@/components/v1/WhatsAppFloat';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const naskh = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  variable: '--font-naskh',
  display: 'swap',
});

export default async function V1Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Map display/body fonts to the right face for the active locale.
  const fontVars =
    locale === 'ar'
      ? ({
          '--font-display': 'var(--font-naskh)',
          '--font-body': 'var(--font-naskh)',
        } as CSSProperties)
      : ({
          '--font-display': 'var(--font-playfair)',
          '--font-body': 'var(--font-inter)',
        } as CSSProperties);

  return (
    <div
      style={fontVars}
      className={`${playfair.variable} ${inter.variable} ${naskh.variable} flex min-h-screen flex-col bg-cream-50 font-body text-navy-900 antialiased`}
    >
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
