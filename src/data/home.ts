/**
 * Home page copy, section by section, top to bottom.
 *
 * Lists with their own schema (features, pricing tiers, FAQ, system
 * requirements) live in src/content/*.yaml. Images live in src/assets/.
 */
import type { ImageMetadata } from 'astro';
import screenshotPorts from '../assets/screenshot-ports.png';
import screenshotInspector from '../assets/screenshot-inspector.png';
import floppy from '../assets/floppy.png';

export interface Quote {
  quote: string;
  name: string;
  role: string;
}

interface Shot {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export const home = {
  /** The <title> (before " | Hawser") and meta description. The H1 is hero.heading. */
  seo: {
    title: 'Port inspector for macOS, Windows and Linux',
    description:
      'See every port your machine is listening on and the process holding it, then free the port in one click. Free for personal use.',
  },

  hero: {
    heading: 'Know what’s on every port.',
    lede: 'Hawser lists every port your machine is listening on, names the process holding it, and frees it when you need it back. A small desktop app for macOS, Windows and Linux.',
    secondary: { label: 'See pricing', href: '/pricing/' },
    shot: {
      src: screenshotPorts,
      alt: 'Hawser’s main window. A sidebar lists machine views and three projects. The table shows twelve listening ports with name, project, process, PID, user and uptime; port 3000, named web in the harbour-web project, is selected, and port 3001 carries a “wanted 3000” tag.',
      caption: 'Hawser 2.4 on macOS, showing every listening port.',
    } satisfies Shot,
  },

  features: {
    heading: 'What’s on the disks',
    intro: 'Hawser does four things and stays quiet the rest of the time. It runs on your machine, needs no account and never phones home.',
  },

  inspector: {
    heading: 'Before you stop it, see what it is',
    intro: 'Select a port and the inspector shows the whole story behind it, so you never stop the wrong node process.',
    /** Each note gets a numbered marker on the screenshot at x%, y% (from the top left). */
    notes: [
      { text: 'The process, its parent and when it started.', x: 41.1, y: 31.9 },
      { text: 'The exact command line and the folder it runs in.', x: 41.1, y: 58.5 },
      { text: 'Anything else that asked for this port, and where Hawser moved it.', x: 41.1, y: 79.2 },
    ],
    shot: {
      src: screenshotInspector,
      alt: 'Hawser’s inspector for port 3000. It shows the process node, PID 48211, parent zsh, the command line “node server.js --port 3000 --inspect=9229” in ~/code/harbour-web, and a note that npm run dev in ~/code/print-queue asked for the port at 12:56 and was moved to 3001.',
      caption: 'The inspector, open on :3000.',
    } satisfies Shot,
  },

  howItWorks: {
    heading: 'How it works',
    intro: 'The same four steps as the README that comes in the download.',
    file: 'README.TXT',
    steps: [
      {
        title: 'Install',
        text: 'Run the installer for your system. Hawser lives in the menu bar on macOS, the tray on Windows and your app launcher on Linux.',
      },
      {
        title: 'Look',
        text: 'Open it. Every listening port is already there, with its process, PID, user and uptime. Start typing to filter.',
      },
      {
        title: 'Free a port',
        text: 'Select a row and choose Free port. Hawser asks the process to quit, waits, and only offers to force it if it won’t.',
      },
      {
        title: 'Or use the terminal',
        text: 'The hawser command comes with the app and reads the same port names.',
        commands: ['hawser ls', 'hawser free 3000', 'hawser run -- npm run dev'],
      },
    ],
  },

  testimonials: {
    heading: 'From people who use it',
    /**
     * Real quotes only, from real people who agreed to be quoted. While this is
     * empty, a clearly labelled placeholder shows instead (set showPlaceholder
     * to false to hide the section entirely).
     */
    quotes: [] as Quote[],
    showPlaceholder: true,
  },

  pricing: {
    heading: 'Use it free. Register if you keep it.',
    intro: 'The free version isn’t a trial. Nothing expires and nothing is locked. Registering is for work use: it removes the note in the status bar and pays for the next release.',
    more: { label: 'Compare the editions', href: '/pricing/' },
  },

  faq: {
    heading: 'Questions',
    intro: 'Something else on your mind?',
    more: { label: 'Write to us', href: '/contact/' },
  },

  download: {
    /** "{version}" is replaced with the newest version from the changelog. */
    heading: 'Download Hawser {version}',
    text: 'One installer per system, signed and notarised. Free for personal use, with no time limit.',
    requirementsHeading: 'System requirements',
    art: {
      src: floppy,
      alt: 'A blue 3.5-inch floppy disk. Its label reads: Hawser v2.4.1, port inspector, macOS, Windows, Linux, disk 1 of 1, registered to: you, eventually.',
    },
  },
};
