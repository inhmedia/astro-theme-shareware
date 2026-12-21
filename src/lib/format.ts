import { site } from '../site.config';

/** "$24", "$0", "$9.99". Cents only when there are some; narrow symbol (so en-GB shows "$", not "US$"). */
export function formatPrice(amount: number, currency: string): string {
  const digits = Number(amount.toFixed(2)) % 1 === 0 ? 0 : 2;
  return new Intl.NumberFormat(site.locale, {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
}

/** "2 December 2026" (or the locale's equivalent). */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

/** "2 Dec 2026" for tight spots. */
export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

/** ISO date without time, for <time datetime> and structured data. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** The changelog anchor for a version: "2.4.1" → "v2-4-1". */
export function versionAnchor(version: string): string {
  return `v${version.replace(/[^\w]+/g, '-')}`;
}
