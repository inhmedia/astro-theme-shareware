import { getCollection, type CollectionEntry } from 'astro:content';

type ListName = 'features' | 'tiers' | 'faq' | 'requirements';

/** A YAML data collection, in the order the entries appear in its file. */
export async function getList<C extends ListName>(name: C): Promise<CollectionEntry<C>[]> {
  const entries = (await getCollection(name)) as CollectionEntry<C>[];
  return entries.sort((a, b) => (a.data as { order: number }).order - (b.data as { order: number }).order);
}
