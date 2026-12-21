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
      'Hawser is free for personal use. For work, it is $24 once for one person on up to three machines, or $240 once for up to 50 people in one location.',
  },
  heading: 'Hawser pricing',
  intro:
    'Every edition is the same app with the same features. The editions differ in how many people and machines they cover, and in whether you can use Hawser for work. You pay once, with no subscription.',
  compare: {
    heading: 'Compare the editions',
    columns: ['free', 'registered', 'site'] as const,
    rows: [
      { label: 'Every app feature', values: [true, true, true] },
      { label: 'The hawser command', values: [true, true, true] },
      { label: 'Port maps', values: [true, true, true] },
      { label: 'Commercial use', values: [false, true, true] },
      { label: 'People', values: ['1', '1', 'Up to 50'] },
      { label: 'Machines', values: ['Any you own', '3', 'Any'] },
      { label: 'Updates', values: ['2.x', '2.x', '2.x'] },
      { label: 'No status-bar note', values: [false, true, true] },
      { label: 'Support', values: ['Issue tracker', 'Email', 'Email'] },
      { label: 'Licence file', values: [false, false, true] },
      { label: 'Pay by invoice', values: [false, false, true] },
    ] satisfies { label: string; values: Cell[] }[],
  },
  faq: {
    heading: 'Licence questions',
    more: { label: 'Read the licence terms', href: '/terms/' },
  },
};
