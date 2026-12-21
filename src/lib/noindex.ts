/**
 * Finds Markdown pages marked `noindex: true` so the sitemap can leave them out.
 *
 * This runs inside astro.config.mjs, before content collections exist, so it
 * reads frontmatter straight from disk. It only needs one flag, so a small
 * line match is enough; no YAML parser required.
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

/** Collections that become pages, and the URL prefix each one is served under. */
const ROUTED_COLLECTIONS: { dir: string; prefix: string }[] = [{ dir: 'src/content/pages', prefix: '/' }];

/** Pages built from .astro files that should never be in the sitemap. */
const STATIC_NOINDEX: string[] = [];

export function noindexPaths(root: string = process.cwd()): string[] {
  const paths = [...STATIC_NOINDEX];
  for (const { dir, prefix } of ROUTED_COLLECTIONS) {
    const abs = join(root, dir);
    if (!existsSync(abs)) continue;
    for (const file of readdirSync(abs)) {
      if (!/\.mdx?$/.test(file) || file.startsWith('_')) continue;
      const source = readFileSync(join(abs, file), 'utf8');
      const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      if (/^noindex:\s*true\s*$/m.test(frontmatter)) {
        paths.push(`${prefix}${file.replace(/\.mdx?$/, '')}/`);
      }
    }
  }
  return paths;
}
