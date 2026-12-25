import en from './en.json';
import vi from './vi.json';

export const dictionaries = { en, vi } as const;
export type Locale = keyof typeof dictionaries;
export type Dict = typeof en;

// Vietnamese is the default language: it is served at the site root, English at /en/.
export const defaultLocale: Locale = 'vi';

export function getDict(locale: string | undefined): Dict {
  return dictionaries[(locale as Locale) ?? defaultLocale] ?? dictionaries[defaultLocale];
}

// The site can live under a subpath (GitHub Pages serves it at /dumbhacks-site/).
// Run every root-relative path through withBase so links and images work there too.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string) {
  return BASE + (path.startsWith('/') ? path : `/${path}`);
}

export function pathFor(locale: Locale) {
  return withBase(locale === defaultLocale ? '/' : `/${locale}/`);
}
