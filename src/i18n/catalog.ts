export const SUPPORTED_LOCALES = ['ar', 'en'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export interface LocaleMeta {
  code: Locale;
  label: string;
  nativeName: string;
  dir: 'rtl' | 'ltr';
  htmlLang: string;
}

export const LOCALE_CATALOG: Record<Locale, LocaleMeta> = {
  ar: {
    code: 'ar',
    label: 'AR',
    nativeName: 'العربية',
    dir: 'rtl',
    htmlLang: 'ar',
  },
  en: {
    code: 'en',
    label: 'EN',
    nativeName: 'English',
    dir: 'ltr',
    htmlLang: 'en',
  },
};

export function isSupportedLocale(value: string): value is Locale {
  return value === 'ar' || value === 'en';
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'ar' ? 'en' : 'ar';
}
