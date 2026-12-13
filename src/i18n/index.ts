import { en, type Copy } from './en.ts';
import { es } from './es.ts';

export type Locale = 'en' | 'es';

export function getCopy(locale: Locale): Copy {
  return locale === 'es' ? es : en;
}

export function localizedPath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') {
    return normalized;
  }
  if (normalized === '/') {
    return '/es/';
  }
  return `/es${normalized}`;
}

export function alternateLocalePath(pathname: string, target: Locale): string {
  let clean = pathname || '/';
  if (clean.startsWith('/es/')) {
    clean = clean.slice(3) || '/';
  } else if (clean === '/es') {
    clean = '/';
  }
  return localizedPath(clean, target);
}
