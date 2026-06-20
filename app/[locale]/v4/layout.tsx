import type { CSSProperties } from 'react';
import {
  Cormorant_Garamond,
  Manrope,
  Reem_Kufi,
  IBM_Plex_Sans_Arabic,
} from 'next/font/google';
import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/v4/Navbar';
import Footer from '@/components/v4/Footer';
import ChatWidget from '@/components/v4/ChatWidget';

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

export default async function V4Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const fontVars =
    locale === 'ar'
      ? ({ '--font-display': 'var(--font-reem)', '--font-body': 'var(--font-plex-ar)' } as CSSProperties)
      : ({ '--font-display': 'var(--font-cormorant)', '--font-body': 'var(--font-manrope)' } as CSSProperties);

  return (
    <div
      style={fontVars}
      className={`${cormorant.variable} ${manrope.variable} ${reem.variable} ${plexAr.variable} min-h-screen bg-obsidian-950 font-body text-pearl antialiased selection:bg-champagne-300/30 selection:text-pearl`}
    >
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
