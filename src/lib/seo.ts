import { site } from '../site.config';

const MAX_TITLE = 60;

/**
 * The <title>: "{title} | {site title}". The brand is dropped when the result
 * would pass 60 characters, and a page titled with the site name gets just that.
 */
export function pageTitle(title?: string): string {
  if (!title || title === site.title) return site.title;
  const full = `${title} | ${site.title}`;
  return full.length > MAX_TITLE ? title : full;
}

/**
 * A plain-text excerpt of the first real paragraph of some Markdown, about
 * `max` characters long, cut at a word boundary.
 */
export function excerpt(markdown: string | undefined, max = 155): string | undefined {
  if (!markdown) return undefined;
  const paragraphs = markdown
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block && !/^(#|>|[-*+] |\d+\. |\||!\[|import |export )/.test(block));
  const first = paragraphs[0];
  if (!first) return undefined;
  const text = first
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.]$/, '')}…`;
}

/** An absolute URL on this site. */
export function absolute(path: string): string {
  return new URL(path, site.url + '/').href;
}
