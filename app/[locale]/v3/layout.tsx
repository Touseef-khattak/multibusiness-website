import type { CSSProperties } from 'react';
import { Sora, Inter, Cairo } from 'next/font/google';
import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/v3/Navbar';
import Footer from '@/components/v3/Footer';
import WhatsAppFloat from '@/components/v3/WhatsAppFloat';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

export default async function V3Layout({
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
          '--font-display': 'var(--font-cairo)',
          '--font-body': 'var(--font-cairo)',
        } as CSSProperties)
      : ({
          '--font-display': 'var(--font-sora)',
          '--font-body': 'var(--font-inter)',
        } as CSSProperties);

  return (
    <div
      style={fontVars}
      className={`${sora.variable} ${inter.variable} ${cairo.variable} flex min-h-screen flex-col bg-navy-950 font-body text-cream-100 antialiased`}
    >
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
