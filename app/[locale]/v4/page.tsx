import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import Hero from '@/components/v4/home/Hero';
import StatsBand from '@/components/v4/home/StatsBand';
import IntroStatement from '@/components/v4/home/IntroStatement';
import DivisionsShowcase from '@/components/v4/home/DivisionsShowcase';
import WhyChoose from '@/components/v4/home/WhyChoose';
import ProcessSteps from '@/components/v4/home/ProcessSteps';
import Certifications from '@/components/v4/home/Certifications';
import ProjectsPreview from '@/components/v4/home/ProjectsPreview';
import Testimonials from '@/components/v4/home/Testimonials';
import ClosingCTA from '@/components/v4/home/ClosingCTA';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function V4Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <StatsBand />
      <IntroStatement />
      <DivisionsShowcase />
      <WhyChoose />
      <ProcessSteps />
      <Certifications />
      <ProjectsPreview />
      <Testimonials />
      <ClosingCTA />
    </>
  );
}
