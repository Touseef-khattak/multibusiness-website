import { useTranslations } from 'next-intl';
import { whatsappLink } from '@/lib/config';
import { WhatsAppIcon } from './icons';

export default function WhatsAppFloat() {
  const t = useTranslations('whatsapp');
  return (
    <a
      href={whatsappLink(t('prefill'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('float')}
      className="group fixed bottom-6 end-6 z-50 flex items-center gap-3 rounded-full bg-[#25D366] py-3 ps-3 pe-4 text-white shadow-xl shadow-black/30 transition hover:scale-105"
    >
      <WhatsAppIcon className="text-2xl" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-xs sm:inline">
        {t('float')}
      </span>
    </a>
  );
}
