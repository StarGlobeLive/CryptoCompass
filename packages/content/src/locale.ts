import { locales, type L10n, type Locale } from './types';

export { locales };
export type { Locale };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function tx(locale: Locale, value: L10n): string {
  return value[locale] || value.en;
}

export function L(en: string, nl: string, fr: string, de: string): L10n {
  return { en, nl, fr, de };
}

export function matchLocale(languageCode: string | null | undefined): Locale {
  const code = (languageCode || '').toLowerCase().slice(0, 2);
  if (code === 'nl' || code === 'fr' || code === 'de') return code;
  return 'en';
}
