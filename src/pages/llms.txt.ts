/**
 * /llms.txt: a plain-text map of the site for AI crawlers and assistants.
 * Format: https://llmstxt.org
 */
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { getList } from '../lib/collections';
import { site } from '../site.config';
import { getReleases } from '../lib/releases';
import { formatPrice, isoDate } from '../lib/format';

export async function GET(_context: APIContext) {
  const url = (path: string) => new URL(path, site.url + '/').href;
  const [latest, ...older] = await getReleases();
  const tiers = await getList('tiers');
  const features = await getList('features');
  const pages = (await getCollection('pages')).filter((page) => !page.data.noindex);

  const lines = [
    `# ${site.title}`,
    '',
    `> ${site.description}`,
    '',
    latest ? `Current version: ${latest.data.version}, released ${isoDate(latest.data.date)}. Platforms: ${site.product.platforms.join(', ')}.` : '',
    '',
    '## Pages',
    '',
    `- [Home](${url('/')}): what ${site.product.name} does, screenshots, pricing summary and FAQ`,
    `- [Pricing](${url('/pricing/')}): the editions compared, and licence questions`,
    `- [Changelog](${url('/changelog/')}): every release, newest first`,
    `- [Contact](${url('/contact/')}): how to reach us`,
    ...pages.map((page) => `- [${page.data.title}](${url(`/${page.id}/`)})${page.data.description ? `: ${page.data.description}` : ''}`),
    '',
    '## Features',
    '',
    ...features.map((f) => `- ${f.data.title}: ${f.data.text}`),
    '',
    '## Pricing',
    '',
    ...tiers.map((t) => `- ${t.data.name}: ${formatPrice(t.data.price, t.data.currency)}${t.data.per ? ` (${t.data.per})` : ''}. ${t.data.audience}`),
    '',
    '## Recent releases',
    '',
    ...[latest, ...older]
      .filter(Boolean)
      .slice(0, 5)
      .map((r) => `- ${r!.data.version} (${isoDate(r!.data.date)}): ${r!.data.summary}`),
    '',
    '## Optional',
    '',
    `- [Changelog RSS](${url('/changelog/rss.xml')})`,
    `- [Sitemap](${url('/sitemap-index.xml')})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
