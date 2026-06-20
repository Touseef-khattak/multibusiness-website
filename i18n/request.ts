import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const base = (await import(`../messages/${locale}.json`)).default;
  // v4 (flagship) keeps its richer copy in a separate file to stay maintainable.
  const v4 = (await import(`../messages/v4.${locale}.json`)).default;

  return {
    locale,
    messages: { ...base, ...v4 },
  };
});
