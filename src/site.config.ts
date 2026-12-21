/**
 * Site settings for Shareware.
 *
 * Everything that describes your site and your product lives here, in one typed
 * object. Landing-page lists (features, pricing, FAQ, system requirements) live
 * in src/content/, and the home page copy lives in src/data/home.ts.
 *
 * The demo describes Hawser, a fictional port inspector. Replace it with yours.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  /** Your product or site name. Used in the <title>, the header and the footer. */
  title: string;
  /** One or two sentences. The fallback meta description for every page. */
  description: string;
  /** The production URL, with no trailing slash. Used for canonical URLs, the sitemap and RSS. */
  url: string;
  /** BCP 47 language tag, e.g. "en-GB" or "en-US". Sets <html lang> and og:locale. */
  locale: string;
  /** The person behind the site. */
  author: { name: string; url?: string };
  /** Optional. When set, it becomes the publisher in structured data. */
  organization?: { name: string; url: string; logo?: string };
  /** Header links. The download button is added after these. */
  nav: NavLink[];
  /** Footer links for the legal pages, RSS and so on. */
  footerNav: NavLink[];
  /** Profiles elsewhere. Shown in the footer and used as sameAs in structured data. */
  social: NavLink[];
  /** A one-line note under the footer links. Set to an empty string to hide it. */
  footerNote: string;
  /** A short release strip above the header. Set to null to hide it. */
  announcement: { text: string; link?: NavLink } | null;
  /** Default Open Graph image, relative to /public. 1200×630 PNG. */
  ogImage: { src: string; alt: string };
  /** The product itself. The version number comes from the newest changelog entry. */
  product: {
    name: string;
    tagline: string;
    /** schema.org applicationCategory, e.g. "DeveloperApplication" or "BusinessApplication". */
    category: string;
    /** Platforms, as shown to people and in structured data. */
    platforms: string[];
    /** Download size, as shown next to the download button. */
    downloadSize: string;
    /**
     * Where the download button in the download section goes: your installer,
     * a releases page or a store listing. The header and hero buttons scroll
     * to that section (/#download) so people see the requirements first.
     */
    downloadUrl: string;
    downloadLabel: string;
  };
  /** The contact form posts to `action`. Leave it empty and the form shows as not connected. */
  contact: {
    action: string;
    method: 'post' | 'get';
    email: string;
  };
  /** Shows "Theme: Shareware by PixelRaider" in the footer. Set to false to remove it. */
  credit: boolean;
}

export const site: SiteConfig = {
  title: 'Hawser',
  description:
    'Hawser shows every port your machine is listening on, the process holding it, and frees it when you need it back. A small desktop app for macOS, Windows and Linux.',
  url: 'https://shareware.pixelraider.com',
  locale: 'en-GB',
  author: { name: 'Ines Calloway' },
  organization: {
    name: 'Calloway Software',
    url: 'https://shareware.pixelraider.com',
  },
  nav: [
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Changelog', href: '/changelog/' },
    { label: 'Contact', href: '/contact/' },
  ],
  footerNav: [
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Changelog', href: '/changelog/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Privacy', href: '/privacy/' },
    { label: 'Terms', href: '/terms/' },
    { label: 'RSS', href: '/changelog/rss.xml' },
  ],
  social: [],
  footerNote: 'Hawser is a fictional app. This site is the demo for the Shareware theme.',
  announcement: {
    text: 'Hawser 2.4 names your ports per project.',
    link: { label: "What's new", href: '/changelog/#v2-4-0' },
  },
  ogImage: {
    src: '/og-default.png',
    alt: 'A blue 3.5-inch floppy disk labelled Hawser, next to the words: know what’s on every port.',
  },
  product: {
    name: 'Hawser',
    tagline: 'A port inspector for people who run too many dev servers.',
    category: 'DeveloperApplication',
    platforms: ['macOS 12+', 'Windows 10+', 'Linux'],
    downloadSize: '14 MB',
    // .example is a reserved domain: replace it with your real download link.
    downloadUrl: 'https://hawser.example/download/',
    downloadLabel: 'Download free',
  },
  contact: {
    action: '',
    method: 'post',
    email: 'hello@hawser.example',
  },
  credit: true,
};
