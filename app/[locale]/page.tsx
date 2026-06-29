import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import HeroSlider from '@/components/site/home/HeroSlider';
import StatsBand from '@/components/site/home/StatsBand';
import IntroStatement from '@/components/site/home/IntroStatement';
import DivisionsShowcase from '@/components/site/home/DivisionsShowcase';
import WhyChoose from '@/components/site/home/WhyChoose';
import ProcessSteps from '@/components/site/home/ProcessSteps';
import Certifications from '@/components/site/home/Certifications';
import ProjectsPreview from '@/components/site/home/ProjectsPreview';
import Testimonials from '@/components/site/home/Testimonials';
import ClosingCTA from '@/components/site/home/ClosingCTA';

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
      <HeroSlider />
      <StatsBand />
      <IntroStatement />
      <DivisionsShowcase />
      <WhyChoose />
      <ProcessSteps />
      {/* <Certifications /> */}
      <ProjectsPreview />
      {/* <Testimonials /> */}
      <ClosingCTA />
    </>
  );
}
