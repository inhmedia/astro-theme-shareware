/**
 * JSON-LD builders. Seo.astro assembles these into one @graph per page:
 *
 *   WebSite ──publisher──▶ Organization (or Person)
 *      ▲
 *   WebPage ──isPartOf──┘   + BreadcrumbList on inner pages
 *
 * Pages add SoftwareApplication (with offers) and FAQPage where they show them.
 */
import type { CollectionEntry } from 'astro:content';
import { site } from '../site.config';
import { absolute } from './seo';
import { isoDate } from './format';

export type JsonLdNode = Record<string, unknown>;

export const ids = {
  website: absolute('/#website'),
  organization: absolute('/#organization'),
  person: absolute('/#person'),
  software: absolute('/#software'),
  publisher: () => (site.organization ? ids.organization : ids.person),
};

export function websiteNode(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: absolute('/'),
    name: site.title,
    description: site.description,
    inLanguage: site.locale,
    publisher: { '@id': ids.publisher() },
  };
}

export function publisherNodes(): JsonLdNode[] {
  const sameAs = site.social.map((s) => s.href);
  const person: JsonLdNode = {
    '@type': 'Person',
    '@id': ids.person,
    name: site.author.name,
    ...(site.author.url ? { url: site.author.url } : {}),
    ...(!site.organization && sameAs.length ? { sameAs } : {}),
  };
  if (!site.organization) return [person];
  const org: JsonLdNode = {
    '@type': 'Organization',
    '@id': ids.organization,
    name: site.organization.name,
    url: site.organization.url,
    ...(site.organization.logo ? { logo: { '@type': 'ImageObject', url: absolute(site.organization.logo) } } : {}),
    founder: { '@id': ids.person },
    ...(sameAs.length ? { sameAs } : {}),
  };
  return [org, person];
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbNode(pageUrl: string, crumbs: Crumb[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  };
}

/** Question/Answer pairs for a page that shows them. The text must match what's visible. */
export function faqEntities(items: CollectionEntry<'faq'>[]): JsonLdNode[] {
  return items.map((item) => ({
    '@type': 'Question',
    name: item.data.question,
    acceptedAnswer: { '@type': 'Answer', text: item.data.answer },
  }));
}

interface SoftwareInput {
  release: CollectionEntry<'releases'>;
  tiers: CollectionEntry<'tiers'>[];
  screenshot?: string;
}

/** The product, with one Offer per pricing tier. No ratings: add real ones or none. */
export function softwareNode({ release, tiers, screenshot }: SoftwareInput): JsonLdNode {
  return {
    '@type': 'SoftwareApplication',
    '@id': ids.software,
    name: site.product.name,
    description: site.description,
    url: absolute('/'),
    applicationCategory: site.product.category,
    operatingSystem: site.product.platforms.join(', '),
    softwareVersion: release.data.version,
    dateModified: isoDate(release.data.date),
    releaseNotes: absolute('/changelog/'),
    downloadUrl: new URL(site.product.downloadUrl, site.url + '/').href,
    fileSize: site.product.downloadSize,
    ...(screenshot ? { screenshot: absolute(screenshot) } : {}),
    author: { '@id': ids.person },
    publisher: { '@id': ids.publisher() },
    offers: tiers.map((tier) => ({
      '@type': 'Offer',
      name: tier.data.name,
      price: tier.data.price.toFixed(2),
      priceCurrency: tier.data.currency,
      description: tier.data.audience,
      url: absolute(`/pricing/#${tier.id}`),
      availability: 'https://schema.org/InStock',
    })),
  };
}
