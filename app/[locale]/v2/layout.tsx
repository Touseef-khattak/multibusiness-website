import type { CSSProperties } from 'react';
import { Space_Grotesk, Inter, Tajawal } from 'next/font/google';
import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/v2/Navbar';
import Footer from '@/components/v2/Footer';
import WhatsAppFloat from '@/components/v2/WhatsAppFloat';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700'],
  variable: '--font-tajawal',
  display: 'swap',
});

export default async function V2Layout({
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
          '--font-display': 'var(--font-tajawal)',
          '--font-body': 'var(--font-tajawal)',
        } as CSSProperties)
      : ({
          '--font-display': 'var(--font-space)',
          '--font-body': 'var(--font-inter)',
        } as CSSProperties);

  return (
    <div
      style={fontVars}
      className={`${spaceGrotesk.variable} ${inter.variable} ${tajawal.variable} flex min-h-screen flex-col bg-cream-50 font-body text-navy-900 antialiased`}
    >
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
