#!/usr/bin/env node
/**
 * Generates the demo artwork for the Shareware theme.
 *
 *   npm run art
 *
 * Everything here is drawn as SVG and rasterised with sharp (installed with Astro):
 *
 *   src/assets/screenshot-ports.png      the fictional app's main window (hero)
 *   src/assets/screenshot-inspector.png  a cropped view of its inspector pane
 *   src/assets/floppy.png                the product disk, for the download section
 *   public/og-default.png                the default 1200×630 Open Graph image
 *   public/apple-touch-icon.png          180×180 home-screen icon
 *
 * DEMO ONLY. Hawser is not a real app. Replace these files with your own
 * screenshots and artwork; you can delete this script afterwards.
 *
 * The colours below mirror src/styles/tokens.css (as hex, because the SVG
 * renderer doesn't read OKLCH). Text uses system fonts, as a desktop app would.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (path) => join(root, path);

// Mirrors tokens.css.
const C = {
  paper: '#f9f7f1',
  label: '#fdfcf7',
  ink: '#111828',
  ink2: '#2e3545',
  muted: '#515866',
  rule: '#c6cbd4',
  block: '#142fa5',
  block2: '#0b207f',
  block3: '#284ab2',
  blockMuted: '#c3d1ef',
  highlight: '#f7e04f',
  metal: '#ced1d8',
  metal2: '#a0a5ae',
  slot: '#272e3d',
  labelRule: '#b6d1ee',
};

// The app's own interface colours: a plain, light desktop UI.
const UI = {
  bg: '#fbfbf9',
  chrome: '#f1f1ee',
  sidebar: '#f4f4f1',
  line: '#dcdcd6',
  lineSoft: '#e9e9e4',
  zebra: '#f6f6f3',
  text: '#1d2230',
  sub: '#5d6370',
  faint: '#8a8f99',
  select: C.block,
  selectText: '#ffffff',
  sideSelect: '#dfe5f6',
  note: '#fdf6c9',
  noteLine: '#e8d77a',
};

const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const MONO = "Menlo, Monaco, 'DejaVu Sans Mono', monospace";
const DISPLAY = "'Avenir Next', 'Helvetica Neue', Helvetica, Arial, sans-serif";

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function text(x, y, value, { size = 13, weight = 400, fill = UI.text, family = SANS, anchor = 'start', spacing = 0 } = {}) {
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${spacing ? ` letter-spacing="${spacing}"` : ''}>${esc(value)}</text>`;
}

/* ─────────────────────────────────────────────────────────────────────────
   The app window (Hawser's own UI, no operating-system frame around it)
   ───────────────────────────────────────────────────────────────────────── */

const PORTS = [
  { port: '3000', proto: 'TCP', name: 'web', project: 'harbour-web', proc: 'node', pid: '48211', user: 'ines', up: '2h 14m' },
  { port: '3001', proto: 'TCP', name: '', project: 'print-queue', proc: 'node', pid: '48390', user: 'ines', up: '6m', clash: 'wanted 3000' },
  { port: '4000', proto: 'TCP', name: 'jobs', project: 'print-queue', proc: 'ruby', pid: '51877', user: 'ines', up: '12m' },
  { port: '5173', proto: 'TCP', name: 'assets', project: 'harbour-web', proc: 'node', pid: '48244', user: 'ines', up: '2h 13m' },
  { port: '5432', proto: 'TCP', name: 'db', project: 'invoices', proc: 'postgres', pid: '812', user: '_postgres', up: '9d 4h' },
  { port: '6379', proto: 'TCP', name: 'cache', project: 'invoices', proc: 'redis-server', pid: '790', user: 'ines', up: '9d 4h' },
  { port: '8080', proto: 'TCP', name: 'api', project: 'invoices', proc: 'java', pid: '50122', user: 'ines', up: '41m' },
  { port: '8443', proto: 'TCP', name: '', project: '', proc: 'caddy', pid: '1203', user: 'root', up: '3d 2h' },
  { port: '9229', proto: 'TCP', name: 'debugger', project: 'harbour-web', proc: 'node', pid: '48211', user: 'ines', up: '2h 14m' },
  { port: '27017', proto: 'TCP', name: '', project: '', proc: 'mongod', pid: '1450', user: 'ines', up: '1d 6h' },
  { port: '631', proto: 'TCP', name: '', project: '', proc: 'cupsd', pid: '512', user: 'root', up: '9d 4h' },
  { port: '5353', proto: 'UDP', name: '', project: '', proc: 'mDNSResponder', pid: '377', user: '_mdnsresponder', up: '9d 4h' },
];

function appWindow({ width, height, inspector = false, selected = '3000' }) {
  const TOOL_H = 52;
  const STATUS_H = 30;
  const SIDE_W = 212;
  const INSPECT_W = inspector ? 430 : 0;
  const tableX = SIDE_W;
  const tableW = width - SIDE_W - INSPECT_W;
  const ROW_H = 36;
  const HEAD_H = 34;
  const parts = [];

  parts.push(`<rect width="${width}" height="${height}" fill="${UI.bg}"/>`);

  // Toolbar
  parts.push(`<rect width="${width}" height="${TOOL_H}" fill="${UI.chrome}"/>`);
  parts.push(`<line x1="0" y1="${TOOL_H - 0.5}" x2="${width}" y2="${TOOL_H - 0.5}" stroke="${UI.line}"/>`);
  // App mark: a tiny disk
  parts.push(`<g transform="translate(20 15)">
    <path d="M0 3a3 3 0 0 1 3-3h14l5 5v14a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3z" fill="${C.block}"/>
    <rect x="6" y="0" width="9" height="7" fill="${C.metal}"/><rect x="11" y="1.5" width="2.5" height="4" fill="${C.slot}"/>
    <rect x="4" y="11" width="14" height="9" rx="1" fill="${C.label}"/>
  </g>`);
  parts.push(text(52, 32, 'Hawser', { size: 15, weight: 700 }));
  // Search field
  const sx = SIDE_W + 18;
  parts.push(`<rect x="${sx}" y="11" width="320" height="30" rx="7" fill="#ffffff" stroke="${UI.line}"/>`);
  parts.push(`<circle cx="${sx + 18}" cy="25" r="5.5" fill="none" stroke="${UI.faint}" stroke-width="1.6"/><line x1="${sx + 22}" y1="29" x2="${sx + 26}" y2="33" stroke="${UI.faint}" stroke-width="1.6" stroke-linecap="round"/>`);
  parts.push(text(sx + 34, 31, 'Filter by port, process or project', { size: 13, fill: UI.faint }));
  // Segmented control
  const segX = sx + 336;
  const segs = ['Listening', 'All', 'Named'];
  parts.push(`<rect x="${segX}" y="11" width="234" height="30" rx="7" fill="#e7e7e2"/>`);
  parts.push(`<rect x="${segX + 2}" y="13" width="84" height="26" rx="6" fill="#ffffff" stroke="${UI.line}"/>`);
  segs.forEach((s, i) => {
    const w = [86, 66, 82][i];
    const x0 = segX + [0, 86, 152][i];
    parts.push(text(x0 + w / 2, 31, s, { size: 12.5, weight: i === 0 ? 600 : 400, fill: i === 0 ? UI.text : UI.sub, anchor: 'middle' }));
  });
  // Right side of toolbar
  if (!inspector) {
    parts.push(text(width - 150, 31, 'Refresh: 2 s', { size: 12, fill: UI.sub, anchor: 'end' }));
    parts.push(`<rect x="${width - 128}" y="11" width="110" height="30" rx="7" fill="${C.block}"/>`);
    parts.push(text(width - 73, 31, 'Free port', { size: 13, weight: 600, fill: UI.selectText, anchor: 'middle' }));
  } else {
    parts.push(text(width - 18, 31, 'Refresh: 2 s', { size: 12, fill: UI.sub, anchor: 'end' }));
  }

  // Sidebar
  const sideBottom = height - STATUS_H;
  parts.push(`<rect x="0" y="${TOOL_H}" width="${SIDE_W}" height="${sideBottom - TOOL_H}" fill="${UI.sidebar}"/>`);
  parts.push(`<line x1="${SIDE_W - 0.5}" y1="${TOOL_H}" x2="${SIDE_W - 0.5}" y2="${sideBottom}" stroke="${UI.line}"/>`);
  let sy = TOOL_H + 30;
  const sideGroup = (title, items) => {
    parts.push(text(20, sy, title, { size: 10.5, weight: 600, fill: UI.faint, spacing: 0.8 }));
    sy += 12;
    for (const [label, count, active] of items) {
      if (active) parts.push(`<rect x="10" y="${sy}" width="${SIDE_W - 20}" height="28" rx="6" fill="${UI.sideSelect}"/>`);
      parts.push(text(22, sy + 19, label, { size: 13, weight: active ? 600 : 400 }));
      parts.push(text(SIDE_W - 22, sy + 19, count, { size: 12, fill: UI.sub, anchor: 'end', family: MONO }));
      sy += 30;
    }
    sy += 18;
  };
  sideGroup('MACHINE', [['All ports', '12', true], ['Named', '7'], ['System', '4']]);
  sideGroup('PROJECTS', [['harbour-web', '3'], ['invoices', '3'], ['print-queue', '2']]);

  // Table
  const cols = inspector
    ? [
        { key: 'port', label: 'PORT', x: 20, w: 64, mono: true },
        { key: 'name', label: 'NAME', x: 92, w: 180 },
        { key: 'proc', label: 'PROCESS', x: 286, w: 130 },
        { key: 'pid', label: 'PID', x: tableW - 20, w: 70, mono: true, end: true },
      ]
    : [
        { key: 'port', label: 'PORT', x: 20, w: 64, mono: true },
        { key: 'proto', label: 'PROTO', x: 96, w: 50 },
        { key: 'name', label: 'NAME', x: 162, w: 110 },
        { key: 'project', label: 'PROJECT', x: 280, w: 130 },
        { key: 'proc', label: 'PROCESS', x: 420, w: 140 },
        { key: 'pid', label: 'PID', x: 626, w: 60, mono: true, end: true },
        { key: 'user', label: 'USER', x: 652, w: 130 },
        { key: 'up', label: 'UP FOR', x: tableW - 20, w: 70, mono: true, end: true },
      ];
  const headY = TOOL_H;
  parts.push(`<line x1="${tableX}" y1="${headY + HEAD_H - 0.5}" x2="${tableX + tableW}" y2="${headY + HEAD_H - 0.5}" stroke="${UI.line}"/>`);
  for (const col of cols) {
    parts.push(text(tableX + col.x, headY + 22, col.label, { size: 10.5, weight: 600, fill: UI.faint, spacing: 0.8, anchor: col.end ? 'end' : 'start' }));
  }
  // sort marker on PORT
  parts.push(`<path d="M${tableX + 58} ${headY + 15}l4 5h-8z" fill="${UI.faint}"/>`);

  let ry = headY + HEAD_H;
  PORTS.forEach((row, i) => {
    if (ry + ROW_H > sideBottom) return;
    const isSel = row.port === selected;
    if (isSel) parts.push(`<rect x="${tableX}" y="${ry}" width="${tableW}" height="${ROW_H}" fill="${UI.select}"/>`);
    else if (i % 2 === 1) parts.push(`<rect x="${tableX}" y="${ry}" width="${tableW}" height="${ROW_H}" fill="${UI.zebra}"/>`);
    const base = ry + 23;
    const fg = isSel ? UI.selectText : UI.text;
    const sub = isSel ? C.blockMuted : UI.sub;
    for (const col of cols) {
      const x = tableX + col.x;
      const anchor = col.end ? 'end' : 'start';
      if (col.key === 'port') {
        parts.push(text(x, base, row.port, { size: 13.5, weight: 700, fill: fg, family: MONO }));
      } else if (col.key === 'name') {
        const withProject = inspector && row.project;
        if (row.name) {
          parts.push(text(x, base, row.name, { size: 13, weight: 600, fill: fg }));
          if (withProject) parts.push(text(x + 76, base, row.project, { size: 12.5, fill: sub }));
        } else if (row.clash) {
          parts.push(`<rect x="${x}" y="${ry + 9}" width="92" height="19" rx="4" fill="${UI.note}" stroke="${UI.noteLine}"/>`);
          parts.push(text(x + 46, base - 1, row.clash, { size: 11.5, weight: 600, fill: UI.text, anchor: 'middle' }));
        } else {
          parts.push(text(x, base, '—', { size: 13, fill: isSel ? C.blockMuted : UI.faint }));
        }
      } else if (col.key === 'project') {
        parts.push(text(x, base, row.project || '—', { size: 12.5, fill: row.project ? sub : isSel ? C.blockMuted : UI.faint }));
      } else if (col.key === 'proto') {
        parts.push(text(x, base, row.proto, { size: 12, fill: sub }));
      } else if (col.key === 'proc') {
        parts.push(text(x, base, row.proc, { size: 13, fill: fg }));
      } else if (col.key === 'pid' || col.key === 'up') {
        parts.push(text(x, base, row[col.key], { size: 12.5, fill: col.key === 'pid' ? fg : sub, family: MONO, anchor }));
      } else if (col.key === 'user') {
        parts.push(text(x, base, row.user, { size: 12.5, fill: sub }));
      }
    }
    ry += ROW_H;
  });

  // Inspector pane
  if (inspector) {
    const ix = width - INSPECT_W;
    parts.push(`<rect x="${ix}" y="${TOOL_H}" width="${INSPECT_W}" height="${sideBottom - TOOL_H}" fill="#ffffff"/>`);
    parts.push(`<line x1="${ix + 0.5}" y1="${TOOL_H}" x2="${ix + 0.5}" y2="${sideBottom}" stroke="${UI.line}"/>`);
    const px = ix + 26;
    let y = TOOL_H + 46;
    parts.push(text(px, y, ':3000', { size: 28, weight: 700, family: MONO }));
    parts.push(text(px + 108, y - 2, 'web', { size: 16, weight: 600 }));
    parts.push(text(px + 145, y - 2, 'harbour-web', { size: 15, fill: UI.sub }));
    y += 24;
    parts.push(text(px, y, 'TCP · listening on 127.0.0.1 and ::1', { size: 12.5, fill: UI.sub }));
    y += 22;
    // Buttons
    const btn = (x, w, label, primary) =>
      `<rect x="${x}" y="${y}" width="${w}" height="30" rx="7" fill="${primary ? C.block : '#ffffff'}" stroke="${primary ? C.block : UI.line}"/>` +
      text(x + w / 2, y + 20, label, { size: 12.5, weight: 600, fill: primary ? UI.selectText : UI.text, anchor: 'middle' });
    parts.push(btn(px, 104, 'Free port', true));
    parts.push(btn(px + 114, 122, 'Send SIGTERM', false));
    parts.push(btn(px + 246, 104, 'Copy PID', false));
    y += 58;

    const section = (title) => {
      parts.push(`<line x1="${px}" y1="${y - 22}" x2="${width - 26}" y2="${y - 22}" stroke="${UI.lineSoft}"/>`);
      parts.push(text(px, y, title, { size: 10.5, weight: 600, fill: UI.faint, spacing: 0.8 }));
      y += 24;
    };
    const kv = (k, v, mono = false) => {
      parts.push(text(px, y, k, { size: 12.5, fill: UI.sub }));
      parts.push(text(px + 110, y, v, { size: 12.5, fill: UI.text, family: mono ? MONO : SANS }));
      y += 23;
    };
    const markers = {};
    markers.process = { x: px - 14, y: y - 4 };
    section('PROCESS');
    kv('Process', 'node');
    kv('PID', '48211', true);
    kv('Parent', 'zsh (48102)');
    kv('User', 'ines');
    kv('Started', 'Today at 10:42');
    y += 26;
    markers.command = { x: px - 14, y: y - 4 };
    section('COMMAND LINE');
    parts.push(`<rect x="${px}" y="${y - 14}" width="${INSPECT_W - 52}" height="52" rx="6" fill="${UI.zebra}" stroke="${UI.lineSoft}"/>`);
    parts.push(text(px + 12, y + 4, 'node server.js --port 3000', { size: 12, family: MONO }));
    parts.push(text(px + 12, y + 24, '  --inspect=9229', { size: 12, family: MONO }));
    y += 58;
    parts.push(text(px, y, 'in ~/code/harbour-web', { size: 12.5, fill: UI.sub }));
    y += 46;
    markers.clash = { x: px - 14, y: y - 4 };
    section('ALSO WANTED THIS PORT');
    parts.push(`<rect x="${px}" y="${y - 14}" width="${INSPECT_W - 52}" height="64" rx="6" fill="${UI.note}" stroke="${UI.noteLine}"/>`);
    parts.push(text(px + 12, y + 6, 'npm run dev in ~/code/print-queue', { size: 12.5, weight: 600 }));
    parts.push(text(px + 12, y + 28, 'asked at 12:56. Hawser moved it to :3001.', { size: 12.5, fill: C.ink2 }));
    appWindow.markers = markers;
  }

  // Status bar
  parts.push(`<rect x="0" y="${height - STATUS_H}" width="${width}" height="${STATUS_H}" fill="${UI.chrome}"/>`);
  parts.push(`<line x1="0" y1="${height - STATUS_H + 0.5}" x2="${width}" y2="${height - STATUS_H + 0.5}" stroke="${UI.line}"/>`);
  parts.push(`<circle cx="22" cy="${height - 15}" r="4" fill="#3d9a5b"/>`);
  parts.push(text(34, height - 10, '12 ports · 11 processes · updated 2 s ago', { size: 12, fill: UI.sub }));
  parts.push(text(width - 18, height - 10, 'Unregistered · personal use', { size: 12, fill: UI.sub, anchor: 'end' }));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${parts.join('')}</svg>`;
}

/* ─────────────────────────────────────────────────────────────────────────
   The disk
   ───────────────────────────────────────────────────────────────────────── */

function floppySvg({ rotate = -5 } = {}) {
  const W = 1000;
  const H = 1040;
  const x = 90;
  const y = 70;
  const w = 820;
  const h = 860;
  const r = 26;
  const ch = 54; // chamfer, top-right
  const body = `M${x + r} ${y} H${x + w - ch} L${x + w} ${y + ch} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
  const shX = x + 230;
  const shW = 380;
  const shH = 300;
  const lx = x + 70;
  const lw = w - 140;
  const ly = y + 360;
  const lh = 420;
  const line = 58;
  const ruled = [];
  for (let i = 1; i < 6; i++) ruled.push(`<line x1="${lx + 34}" y1="${ly + 100 + i * line}" x2="${lx + lw - 34}" y2="${ly + 100 + i * line}" stroke="${C.labelRule}" stroke-width="2"/>`);
  const typed = (row, value, opts = {}) => text(lx + 40, ly + 100 + row * line - 12, value, { size: 30, family: MONO, fill: C.ink2, ...opts });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="plastic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.block3}"/><stop offset="1" stop-color="${C.block}"/></linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.metal}"/><stop offset="1" stop-color="${C.metal2}"/></linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <g transform="rotate(${rotate} ${W / 2} ${H / 2})">
    <path d="${body}" transform="translate(10 26)" fill="${C.ink}" opacity="0.28" filter="url(#shadow)"/>
    <path d="${body}" fill="url(#plastic)"/>
    <path d="${body}" fill="none" stroke="${C.block2}" stroke-width="4"/>
    <!-- shutter track and shutter -->
    <rect x="${shX - 40}" y="${y}" width="${shW + 80}" height="${shH + 14}" fill="${C.block2}" opacity="0.55"/>
    <rect x="${shX}" y="${y}" width="${shW}" height="${shH}" fill="url(#metal)"/>
    <rect x="${shX + shW - 130}" y="${y + 50}" width="70" height="${shH - 100}" rx="6" fill="${C.slot}"/>
    <line x1="${shX}" y1="${y + shH}" x2="${shX + shW}" y2="${y + shH}" stroke="${C.metal2}" stroke-width="3"/>
    <!-- insert arrow -->
    <path d="M${x + 70} ${y + 120} l26 -40 l26 40 z" fill="${C.block3}" stroke="${C.block2}" stroke-width="2"/>
    <!-- write-protect and density holes -->
    <rect x="${x + 30}" y="${y + h - 66}" width="40" height="44" rx="4" fill="${C.ink}"/>
    <rect x="${x + w - 70}" y="${y + h - 66}" width="40" height="44" rx="4" fill="${C.ink}"/>
    <!-- label -->
    <rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="10" fill="${C.label}"/>
    <rect x="${lx}" y="${ly}" width="${lw}" height="92" rx="10" fill="${C.ink}"/>
    <rect x="${lx}" y="${ly + 60}" width="${lw}" height="32" fill="${C.ink}"/>
    ${text(lx + 40, ly + 64, 'HAWSER', { size: 48, weight: 800, family: DISPLAY, fill: C.label, spacing: 3 })}
    ${text(lx + lw - 40, ly + 62, 'v2.4.1', { size: 30, family: MONO, fill: C.highlight, anchor: 'end' })}
    ${ruled.join('')}
    ${typed(1, 'Port inspector')}
    ${typed(2, 'macOS · Windows · Linux')}
    ${typed(3, 'Disk 1 of 1')}
    ${typed(4, 'Registered to:')}
    ${text(lx + 330, ly + 100 + 4 * line - 14, 'you, eventually', { size: 30, family: MONO, fill: C.block, weight: 400 })}
  </g>
</svg>`;
}

/* ─────────────────────────────────────────────────────────────────────────
   Open Graph card and icons
   ───────────────────────────────────────────────────────────────────────── */

function ogSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.paper}"/>
  <rect y="0" width="1200" height="14" fill="${C.block}"/>
  ${text(80, 150, 'Hawser', { size: 44, weight: 800, family: DISPLAY, fill: C.ink })}
  ${text(268, 150, '2.4.1', { size: 26, family: MONO, fill: C.muted })}
  ${text(80, 262, 'Know what’s on', { size: 70, weight: 800, family: DISPLAY, fill: C.ink, spacing: -2 })}
  ${text(80, 344, 'every port.', { size: 70, weight: 800, family: DISPLAY, fill: C.ink, spacing: -2 })}
  ${text(80, 440, 'A small port inspector for', { size: 30, family: SANS, fill: C.ink2 })}
  ${text(80, 482, 'macOS, Windows and Linux.', { size: 30, family: SANS, fill: C.ink2 })}
  <rect x="80" y="530" width="232" height="50" rx="6" fill="${C.highlight}" stroke="${C.ink}" stroke-width="2"/>
  ${text(196, 563, 'Free to try', { size: 22, weight: 700, family: SANS, fill: C.ink, anchor: 'middle' })}
</svg>`;
}

function iconSvg(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="${C.paper}"/>
  <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h17L28 8.5v17a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 4 25.5z" fill="${C.block}"/>
  <rect x="10" y="4" width="11" height="8" fill="${C.metal}"/>
  <rect x="16.5" y="5.5" width="2.5" height="5" fill="${C.slot}"/>
  <rect x="7.5" y="15" width="17" height="11" rx="1" fill="${C.label}"/>
  <rect x="7.5" y="15" width="17" height="3" rx="1" fill="${C.ink}"/>
  <line x1="10" y1="21.5" x2="22" y2="21.5" stroke="${C.labelRule}" stroke-width="1"/>
</svg>`;
}

/* ─────────────────────────────────────────────────────────────────────────
   Render
   ───────────────────────────────────────────────────────────────────────── */

async function png(svg, file, { density = 72, extract, resize } = {}) {
  let img = sharp(Buffer.from(svg), { density });
  if (extract) img = sharp(await img.png().toBuffer()).extract(extract);
  if (resize) img = img.resize(resize);
  const path = out(file);
  await mkdir(dirname(path), { recursive: true });
  const info = await img.png({ compressionLevel: 9, palette: false }).toFile(path);
  console.log(`  ${file}  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  return info;
}

console.log('Generating demo artwork…');

// 1. Main window. Drawn at 1180×620 and rendered at 2× for sharp text.
await png(appWindow({ width: 1180, height: 620 }), 'src/assets/screenshot-ports.png', { density: 144 });

// 2. Inspector, cropped to the right-hand side of the window.
const inspectorSvg = appWindow({ width: 1180, height: 620, inspector: true });
const crop = { left: 470, top: 0, width: 710, height: 620 };
await png(inspectorSvg, 'src/assets/screenshot-inspector.png', {
  density: 144,
  extract: { left: crop.left * 2, top: crop.top * 2, width: crop.width * 2, height: crop.height * 2 },
});
// Marker positions for src/data/home.ts, as percentages of the cropped image.
const m = appWindow.markers;
const pct = (p) => ({ x: +(((p.x - crop.left) / crop.width) * 100).toFixed(1), y: +(((p.y - crop.top) / crop.height) * 100).toFixed(1) });
console.log('  inspector markers (x%, y%):', JSON.stringify({ process: pct(m.process), command: pct(m.command), clash: pct(m.clash) }));

// 3. The disk.
await png(floppySvg(), 'src/assets/floppy.png', { density: 72 });

// 4. Open Graph card: text on the left, the disk on the right.
{
  const disk = await sharp(Buffer.from(floppySvg({ rotate: 7 }))).resize({ width: 480 }).png().toBuffer();
  const base = await sharp(Buffer.from(ogSvg())).png().toBuffer();
  const path = out('public/og-default.png');
  const info = await sharp(base)
    .composite([{ input: disk, left: 690, top: 60 }])
    .png({ compressionLevel: 9 })
    .toFile(path);
  console.log(`  public/og-default.png  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}

// 5. Home-screen icon.
await png(iconSvg(180), 'public/apple-touch-icon.png', { density: 72 * (180 / 32) / 1, resize: { width: 180, height: 180 } });

// 6. The SVG favicon: the same disk, on a transparent background.
await writeFile(out('public/favicon.svg'), iconSvg(32).replace(/\s*<rect width="32" height="32"[^>]*\/>/, '') + '\n');
console.log('  public/favicon.svg');

console.log('Done. These images are demo art for the fictional Hawser app: replace them with your own.');
