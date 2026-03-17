import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as 'de' | 'en')) {
    locale = routing.defaultLocale;
  }

  const messages = (await import(`../messages/${locale}.json`)).default as Record<string, unknown>;
  const fallbackLocale = locale === 'de' ? 'en' : 'de';
  const fallbackMessages = (await import(`../messages/${fallbackLocale}.json`)).default as Record<string, unknown>;

  return {
    locale,
    messages,
    getMessageFallback({ key, namespace }) {
      const ns = namespace as string | undefined;
      if (ns && fallbackMessages?.[ns]) {
        const value = (fallbackMessages[ns] as Record<string, string>)?.[key];
        if (typeof value === 'string') return value;
      }
      return key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase()).trim();
    },
  };
});
