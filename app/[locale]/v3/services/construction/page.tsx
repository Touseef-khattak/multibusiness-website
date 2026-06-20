import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import ServicePage from '@/components/v3/ServicePage';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services.construction' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function ConstructionServicePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServicePage division="construction" />;
}
