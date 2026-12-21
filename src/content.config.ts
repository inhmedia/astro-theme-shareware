import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

/**
 * Content collections.
 *
 * Markdown:  releases (the changelog) and pages (privacy, terms, anything simple).
 * Data:      features, tiers, faq and requirements, one YAML file each.
 *            Entries show in the order they appear in the file.
 */

/**
 * Loads a YAML list and records each item's position as `order`, so pages can
 * show entries in file order (collections otherwise come back sorted by id).
 * Use getList() from src/lib/collections.ts to read them.
 */
function yamlList(path: string) {
  return file(path, {
    parser: (text) => {
      const items = parse(text) as Record<string, unknown>[] | null;
      return (items ?? []).map((item, order) => ({ ...item, order }));
    },
  });
}

/** Set by yamlList(); not something to write in the YAML files. */
const order = z.number().int();

const releases = defineCollection({
  loader: glob({ base: './src/content/releases', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    /** The version number, e.g. "2.4.1". */
    version: z.string(),
    date: z.coerce.date(),
    /** One sentence. Shown beside the version, in RSS and in llms.txt. */
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    /** Optional. Falls back to the first paragraph, then the site description. */
    description: z.string().optional(),
    /** Optional H1, when it should differ from the title tag. */
    heading: z.string().optional(),
    updated: z.coerce.date().optional(),
    /** Optional callout shown above the text, e.g. "Sample text, replace it". */
    notice: z.string().optional(),
    noindex: z.boolean().default(false),
  }),
});

const features = defineCollection({
  loader: yamlList('src/content/features.yaml'),
  schema: z.object({
    order,
    title: z.string(),
    text: z.string(),
  }),
});

const tiers = defineCollection({
  loader: yamlList('src/content/tiers.yaml'),
  schema: z.object({
    order,
    name: z.string(),
    /** Price in `currency`, such as 24 or 9.99. 0 means free. */
    price: z.number().min(0),
    currency: z.string().length(3).default('USD'),
    /** Shown after the price, e.g. "once" or "per site, once". */
    per: z.string().default(''),
    /** Who it's for, in one line. */
    audience: z.string(),
    includes: z.array(z.string()).min(1),
    cta: z.object({ label: z.string(), href: z.string() }),
  }),
});

const faq = defineCollection({
  loader: yamlList('src/content/faq.yaml'),
  schema: z.object({
    order,
    question: z.string(),
    /** Plain text. It's also published as FAQPage structured data, word for word. */
    answer: z.string(),
    /** Which page shows it. Each question appears on one page only. */
    page: z.enum(['home', 'pricing']).default('home'),
  }),
});

const requirements = defineCollection({
  loader: yamlList('src/content/requirements.yaml'),
  schema: z.object({
    order,
    label: z.string(),
    value: z.string(),
  }),
});

export const collections = { releases, pages, features, tiers, faq, requirements };
