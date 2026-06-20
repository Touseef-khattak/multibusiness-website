'use client';

import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { GlobeIcon } from './icons';

export default function LanguageSwitcher({
  className = '',
}: {
  className?: string;
}) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const other = locale === 'ar' ? 'en' : 'ar';

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() =>
        startTransition(() => router.replace(pathname, { locale: other }))
      }
      className={`inline-flex items-center gap-1.5 rounded-full border border-navy-900/15 px-3.5 py-2 text-sm font-semibold tracking-wide transition hover:border-gold-400 hover:bg-gold-50 disabled:opacity-50 ${className}`}
      aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
    >
      <GlobeIcon className="text-base" />
      <span>{locale === 'ar' ? 'EN' : 'العربية'}</span>
    </button>
  );
}
