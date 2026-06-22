import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const base = (await import(`../messages/${locale}.json`)).default;
  // The rich site content lives in a separate file to stay maintainable.
  const extra = (await import(`../messages/site.${locale}.json`)).default;

  return {
    locale,
    // Both files contribute to the `site` namespace (base = brand strings,
    // extra = the rich page content), so that one key is merged, not clobbered.
    messages: {
      ...base,
      ...extra,
      site: { ...base.site, ...extra.site },
    },
  };
});
