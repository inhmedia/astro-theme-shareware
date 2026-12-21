# Shareware

A free Astro landing-page template for apps and developer tools, styled after the shareware
disks of the early nineties: feature panels that look like 3.5" floppy labels, a version
badge, a README-style "How it works", a "System requirements" spec sheet, and pricing as
Free / Registered / Site licence. It uses light paper, ink, DOS blue, and one highlighter
yellow that's kept for the main download button.

The demo shows **Hawser**, a fictional port inspector. Replace it with your own product.

Made by [PixelRaider](https://pixelraider.com/themes/shareware/).

## Features

- **Pages:** home, pricing (with a comparison table), changelog, contact, privacy, terms,
  a 404, and `/llms.txt`.
- **Changelog as content:** one Markdown file per release. The newest one sets the version
  number everywhere: header, hero, download button, structured data. It also has an RSS feed
  at `/changelog/rss.xml`.
- **Structured data:** `SoftwareApplication` with one `Offer` per pricing tier, and no
  ratings. `FAQPage` is built from the questions shown on the page, word for word. A
  WebSite → Organization/Person → WebPage graph and breadcrumbs are on every page.
- **SEO basics:** title tags, meta descriptions with fallbacks, canonical URLs, Open Graph
  and Twitter cards, a sitemap, `robots.txt`, and `noindex` per page.
- **No client JavaScript.** The FAQ uses `<details>`, the mobile nav needs no toggle, and
  form validation messages are CSS only.
- **Accessible:** WCAG 2.2 AA contrast for every colour pair, a skip link, visible focus
  rings, labelled landmarks, and reduced motion respected.
- **Fonts self-hosted** through Astro's fonts API: Bricolage Grotesque, Figtree and
  JetBrains Mono.
- **Plain CSS:** design tokens in one file (OKLCH colours), with no Tailwind and no UI
  framework.

## Quick start

```sh
npm create astro@latest -- --template inhmedia/astro-theme-shareware
cd your-project
npm install
npm run dev
```

You need Node 22.23.4 or newer. `.nvmrc` pins Node 24.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server at `http://localhost:4321` |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves `dist/` locally |
| `npm run check` | Type-checks the project with `astro check` |
| `npm run art` | Re-draws the demo screenshots, floppy, OG image and icons |

## Configuration

Most settings live in **`src/site.config.ts`**. Each field has a comment. The ones to change
first:

- `title`, `description`, `url` (your production domain, with no trailing slash) and `locale`.
- `author`, and `organization` if a company publishes the product.
- `nav` and `footerNav`, for the header and footer links.
- `announcement`, the release strip above the header. Set it to `null` to hide it.
- `product`: name, tagline, platforms, download size, `downloadUrl` and `downloadLabel`. The
  demo download link uses the reserved `.example` domain. Replace it with yours.
- `contact.action`: where the contact form posts. This can be a form service (Formspree,
  Basin, Netlify Forms and similar) or your own endpoint. While it's empty, the form says
  it isn't connected and the send button is disabled. There's no fake "thanks" screen.
- `credit`: see [Removing the credit](#removing-the-credit).

Also change the domain in **`public/robots.txt`** when you change `url`.

The home and pricing copy lives in **`src/data/home.ts`** and **`src/data/pricing.ts`**. That
covers headings, intros, screenshot alt text, the README steps, and the pricing comparison
table.

## Content model

Everything you'd edit regularly is in `src/content/`. The schemas are in
`src/content.config.ts`.

| Collection | Where | What |
| --- | --- | --- |
| `releases` | `src/content/releases/*.md` | One file per version: `version`, `date`, `summary`, optional `draft`. Use `### Added`, `### Changed`, `### Fixed` and `### Removed` in the body. |
| `pages` | `src/content/pages/*.md` | Simple pages. The file name becomes the URL (`about.md` → `/about/`). Fields: `title`, `description`, `heading`, `updated`, `notice`, `noindex`. |
| `features` | `src/content/features.yaml` | The floppy-disk feature panels: `title`, `text`. |
| `tiers` | `src/content/tiers.yaml` | Pricing tiers: `name`, `price`, `currency`, `per`, `audience`, `includes`, `cta`. Each tier also becomes an `Offer` in structured data. |
| `faq` | `src/content/faq.yaml` | `question`, `answer` (plain text) and `page` (`home` or `pricing`). |
| `requirements` | `src/content/requirements.yaml` | The "System requirements" list: `label`, `value`. |

Entries in the YAML files appear in the order you write them.

A release with `draft: true` shows in `npm run dev` but not in the build. The newest
non-draft release supplies the version number across the site.

The testimonial section shows a labelled placeholder until you add real quotes to
`testimonials.quotes` in `src/data/home.ts`. Set `showPlaceholder: false` to hide it. Use
real quotes, with permission.

## Images

The screenshots, the floppy disk, the OG image and the icons are **demo art**. They're drawn
by `scripts/generate-art.mjs` with sharp and show the fictional Hawser app. Swap in real
screenshots of your product:

- `src/assets/screenshot-ports.png`, the hero image. It's loaded eagerly with high fetch
  priority, because it's the LCP image.
- `src/assets/screenshot-inspector.png`, the close-up. The numbered markers are placed by
  percentage in `home.inspector.notes`.
- `src/assets/floppy.png`, in the download section.
- `public/og-default.png` (1200×630), `public/favicon.svg` and `public/apple-touch-icon.png`.

Images in `src/assets/` are resized and converted to WebP at build time.

## Customising tokens

All design decisions are CSS custom properties in **`src/styles/tokens.css`**: colours (all
OKLCH), fonts, the type scale, spacing, radii, shadows and motion. `src/styles/global.css`
holds the base styles, the split layout and the buttons. Components keep their own scoped
styles and use only tokens. There are no hard-coded colours outside `tokens.css`.

- **Block colour:** change the hue in `--color-block`, `--color-block-2`, `--color-block-3`,
  `--color-link` and `--color-focus` together. Keep the lightness values, and the contrast
  with the paper and ink colours holds.
- **Highlight:** `--color-highlight` is used for the main download button and text
  selection only. Keep it rare.
- **Fonts:** change the families in `astro.config.mjs` (the `fonts` array). Then point
  `--font-display`, `--font-body` and `--font-mono` in `tokens.css` at the new CSS
  variables.

If you change the colours, run `npm run art` after updating the matching hex values at the
top of `scripts/generate-art.mjs`, so the demo images match.

## Deployment

The build is fully static, so `dist/` runs on any static host. Set `url` in
`src/site.config.ts` first: canonical URLs, the sitemap and RSS all use it.

- **Cloudflare Pages:** build command `npm run build`, output directory `dist`. Set the
  `NODE_VERSION` environment variable to `24`.
- **Netlify:** build command `npm run build`, publish directory `dist`. Netlify reads
  `.nvmrc`.
- **Vercel:** choose the Astro framework preset. It builds to `dist` with no extra
  settings.

All three serve `dist/404.html` for missing pages.

**A site in a subfolder:** for an address like `https://example.com/blog/`, add
`base: '/blog'` to `astro.config.mjs`. Menus, feeds, the sitemap and the links and images
in your Markdown follow it. Links you write as HTML tags don't, so include the folder in
those.

## Removing the credit

Set `credit: false` in `src/site.config.ts` to remove the "Theme: Shareware by PixelRaider"
footer link completely.

## License

MIT © 2026 PixelRaider (Ian Howells). See [LICENSE](./LICENSE). The demo copy and demo art
are yours to replace. Hawser and Calloway Software are fictional.
