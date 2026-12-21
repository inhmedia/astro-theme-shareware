import { site } from '../site.config';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** The site's address: `site` in astro.config.mjs, which is `url` in site.config.ts. */
const ORIGIN = import.meta.env.SITE || site.url;

const isExternal = (href: string): boolean => /^([a-z][a-z\d+.-]*:|\/\/|#)/i.test(href);

/** Prefix a site path with the configured `base`, so the theme works from a subfolder. */
export function withBase(href: string): string {
  if (isExternal(href)) return href;
  return `${BASE}${href.startsWith('/') ? href : `/${href}`}`;
}

/** Absolute URL for a site path, e.g. for canonical links, feeds and JSON-LD. */
export function absoluteUrl(href: string): string {
  return new URL(withBase(href), ORIGIN).href;
}

/** Absolute URL for a file Astro built, whose path has the base already. */
export function assetUrl(src: string): string {
  return new URL(src, ORIGIN).href;
}

/** The current path with the base removed, e.g. `/pricing/`. */
export function stripBase(pathname: string): string {
  const path = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return path.startsWith('/') ? path : `/${path}`;
}
