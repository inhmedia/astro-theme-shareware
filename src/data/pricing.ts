/**
 * Pricing page copy and the comparison table.
 * Tier names, prices and buttons come from src/content/tiers.yaml; the table
 * columns follow the tier ids below.
 *
 * Cell values: true = included, false = not included, or a short string.
 */
export type Cell = boolean | string;

export const pricing = {
  seo: {
    title: 'Pricing',
    description:
      'Hawser is free for personal use with no time limit. Registered is $24 once for work on three machines. A site licence covers an office.',
  },
  heading: 'Free, Registered or Site licence',
  intro:
    'Every edition is the same app with the same features. What changes is who may use it, and for what. Pay once; there’s no subscription.',
  compare: {
    heading: 'Compare the editions',
    columns: ['free', 'registered', 'site'] as const,
    rows: [
      { label: 'Every app feature', values: [true, true, true] },
      { label: 'The hawser command', values: [true, true, true] },
      { label: 'Port maps', values: [true, true, true] },
      { label: 'Commercial use', values: [false, true, true] },
      { label: 'People', values: ['1', '1', 'Up to 50'] },
      { label: 'Machines', values: ['Yours', '3', 'Any'] },
      { label: 'Updates', values: ['2.x', '2.x', '2.x'] },
      { label: 'No status-bar note', values: [false, true, true] },
      { label: 'Support', values: ['Issues', 'Email', 'Email'] },
      { label: 'Licence file', values: [false, false, true] },
      { label: 'Pay by invoice', values: [false, false, true] },
    ] satisfies { label: string; values: Cell[] }[],
  },
  faq: {
    heading: 'Licence questions',
    intro: 'The short answers. The full text is in the terms.',
    more: { label: 'Read the terms', href: '/terms/' },
  },
};
