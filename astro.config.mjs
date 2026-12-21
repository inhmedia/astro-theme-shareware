// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { site } from './src/site.config.ts';
import { baseLinks, pathWithoutBase, readBase } from './src/lib/base-links.mjs';
import { noindexPaths } from './src/lib/noindex.ts';

const hidden = new Set(noindexPaths());

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  markdown: {
    processor: satteri({ hastPlugins: [baseLinks] }),
  },
  integrations: [
    readBase,
    mdx(),
    sitemap({
      // Pages with `noindex: true` in their frontmatter stay out of the sitemap.
      filter: (page) => !hidden.has(pathWithoutBase(page)),
    }),
  ],
  image: {
    responsiveStyles: true,
  },
  // Fonts are downloaded from Fontsource at build time and self-hosted.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-bricolage',
      weights: [800],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Figtree',
      cssVariable: '--font-figtree',
      weights: [400, 600],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      weights: [400, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
});
