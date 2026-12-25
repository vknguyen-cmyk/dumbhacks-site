import en from './en.json';
import vi from './vi.json';

export const dictionaries = { en, vi } as const;
export type Locale = keyof typeof dictionaries;
export type Dict = typeof en;

export function getDict(locale: string | undefined): Dict {
  return dictionaries[(locale as Locale) ?? 'en'] ?? en;
}

export function pathFor(locale: Locale) {
  return locale === 'en' ? '/' : `/${locale}/`;
}
