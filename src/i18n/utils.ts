import ar from './ar.json';
import en from './en.json';
import { LOCALE_CATALOG, type Locale } from './catalog';

export type Dictionary = typeof en;

const DICTIONARIES: Record<Locale, Dictionary> = {
  ar,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}

export function getLocaleMeta(locale: Locale) {
  return LOCALE_CATALOG[locale];
}

export function localizePath(locale: Locale, subpath: string = ''): string {
  const clean = subpath.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}
