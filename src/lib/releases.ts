import { getCollection, type CollectionEntry } from 'astro:content';

export type Release = CollectionEntry<'releases'>;

/** Published releases, newest first. Drafts show in `astro dev` only. */
export async function getReleases(): Promise<Release[]> {
  const releases = await getCollection('releases', ({ data }) => import.meta.env.DEV || !data.draft);
  return releases.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The newest published release. Its version number is the one shown across the site. */
export async function getLatestRelease(): Promise<Release> {
  const [latest] = await getReleases();
  if (!latest) throw new Error('Add at least one release to src/content/releases/ — the site shows its version number.');
  return latest;
}
