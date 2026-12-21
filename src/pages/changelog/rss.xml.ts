import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getReleases } from '../../lib/releases';
import { versionAnchor } from '../../lib/format';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const releases = await getReleases();
  return rss({
    title: `${site.product.name} changelog`,
    description: `New releases of ${site.product.name}: what was added, changed and fixed.`,
    site: context.site ?? site.url,
    trailingSlash: false,
    items: releases.map((release) => ({
      title: `${site.product.name} ${release.data.version}`,
      description: release.data.summary,
      pubDate: release.data.date,
      link: `/changelog/#${versionAnchor(release.data.version)}`,
      content: release.rendered?.html,
    })),
    customData: `<language>${site.locale}</language>`,
  });
}
