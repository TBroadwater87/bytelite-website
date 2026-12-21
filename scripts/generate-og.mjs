/* global process, console, Buffer */
// Generates the social preview images in public/og/ from original SVG drawings.
// Usage: node scripts/generate-og.mjs
// Output is deterministic: the same script always draws the same images.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = path.resolve('public/og');
const W = 1200;
const H = 630;

function escapeXml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function seeded(seed) {
  let state = seed >>> 0;
  return () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
}

function motif(kind) {
  const parts = [];
  if (kind === 'lattice') {
    for (let x = 0; x < 9; x++) for (let y = 0; y < 9; y++) {
      const px = 760 + x * 44 + y * 10, py = 120 + y * 44 - x * 6;
      parts.push(`<circle cx="${px}" cy="${py}" r="3" fill="#3ddc97" opacity="${0.35 + ((x + y) % 4) * 0.15}"/>`);
      if (x < 8) parts.push(`<line x1="${px}" y1="${py}" x2="${px + 44}" y2="${py - 6}" stroke="#2fd0dc" stroke-opacity="0.18"/>`);
      if (y < 8) parts.push(`<line x1="${px}" y1="${py}" x2="${px + 10}" y2="${py + 44}" stroke="#2fd0dc" stroke-opacity="0.18"/>`);
    }
  } else if (kind === 'network') {
    const random = seeded(11);
    const nodes = [];
    for (let layer = 0; layer < 5; layer++) for (let i = 0; i < 6; i++) nodes.push([780 + layer * 85, 130 + i * 70 + random() * 30, layer]);
    for (const a of nodes) for (const b of nodes) if (b[2] === a[2] + 1 && random() < 0.4) parts.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#2fd0dc" stroke-opacity="0.25"/>`);
    for (const [x, y] of nodes) parts.push(`<circle cx="${x}" cy="${y}" r="5" fill="#3ddc97"/>`);
  } else if (kind === 'plane') {
    const pattern = '0110100110010110';
    for (let i = 0; i < 16; i++) {
      const x = 800 + (i % 4) * 78, y = 150 + Math.floor(i / 4) * 78;
      parts.push(`<rect x="${x}" y="${y}" width="70" height="70" rx="6" fill="${pattern[i] === '1' ? '#05070a' : '#e9eff2'}" stroke="#3ddc97" stroke-opacity="${pattern[i] === '1' ? 0.6 : 0}"/>`);
    }
  } else if (kind === 'wave') {
    let d = '';
    for (let x = 0; x <= 420; x += 4) {
      const t = (x / 420) * Math.PI * 4;
      const y = 315 - (Math.sin(t) + 0.45 * Math.sin(3 * t) + 0.22 * Math.sin(7 * t)) * 90;
      d += `${x === 0 ? 'M' : 'L'}${740 + x},${y.toFixed(1)} `;
    }
    parts.push(`<line x1="740" y1="315" x2="1160" y2="315" stroke="#2d3a4a"/>`);
    parts.push(`<path d="${d}" fill="none" stroke="#2fd0dc" stroke-width="4"/>`);
  } else if (kind === 'stars') {
    const random = seeded(1978);
    for (let i = 0; i < 160; i++) parts.push(`<circle cx="${(random() * W).toFixed(1)}" cy="${(random() * H).toFixed(1)}" r="${(0.6 + random() * 1.8).toFixed(2)}" fill="#dfe8ee" opacity="${(0.2 + random() * 0.7).toFixed(2)}"/>`);
    const line = [[760, 470], [830, 400], [900, 420], [960, 330], [1040, 300], [1100, 220], [1150, 240]];
    parts.push(`<polyline points="${line.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#9ff3e1" stroke-opacity="0.5" stroke-width="2"/>`);
    for (const [x, y] of line) parts.push(`<circle cx="${x}" cy="${y}" r="6" fill="#eef3f6"/><circle cx="${x}" cy="${y}" r="16" fill="#5fe3c8" opacity="0.15"/>`);
  }
  return parts.join('');
}

function svg({ eyebrow, title, subtitle, kind, celestial }) {
  const background = celestial
    ? `<radialGradient id="bg" cx="75%" cy="25%" r="85%"><stop offset="0" stop-color="#0f3a3a"/><stop offset="0.5" stop-color="#0a1c2c"/><stop offset="1" stop-color="#05070a"/></radialGradient>`
    : `<radialGradient id="bg" cx="80%" cy="10%" r="90%"><stop offset="0" stop-color="#0b1830"/><stop offset="1" stop-color="#05070a"/></radialGradient>`;
  const titleLines = title.split('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${background}<linearGradient id="signal" x1="0" x2="1"><stop offset="0" stop-color="#3ddc97"/><stop offset="1" stop-color="#2fd0dc"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${motif(kind)}
  <text x="132" y="104" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" fill="#eef3f6">ByteLite <tspan fill="#8f9dab" font-weight="400">LLC</tspan></text>
  <text x="72" y="250" font-family="Consolas, monospace" font-size="22" letter-spacing="4" fill="#3ddc97">${escapeXml(eyebrow.toUpperCase())}</text>
  ${titleLines.map((line, index) => `<text x="72" y="${320 + index * 72}" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="800" fill="#eef3f6">${escapeXml(line)}</text>`).join('')}
  <text x="72" y="${320 + titleLines.length * 72 + 20}" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#b9c4ce">${escapeXml(subtitle)}</text>
  <rect x="72" y="566" width="160" height="4" rx="2" fill="url(#signal)"/>
  <text x="250" y="572" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#8f9dab">thebytelite.com</text>
</svg>`;
}

const IMAGES = {
  company: { eyebrow: 'Independent research and software', title: 'Engineering the\nImpossible.', subtitle: 'Helena, Montana', kind: 'lattice' },
  celestial: { eyebrow: 'ByteLite Celestial for Android', title: 'Your stars.\nYour story. Every day.', subtitle: 'Horoscope and Tarot, with two original decks', kind: 'stars', celestial: true },
  research: { eyebrow: 'Research', title: 'Four questions.\nOne standard of evidence.', subtitle: 'Cognition, data, vision and audio', kind: 'lattice' },
  cognition: { eyebrow: 'Machine Cognition', title: 'Answers that can\nshow their work.', subtitle: 'Research by ByteLite LLC', kind: 'network' },
  data: { eyebrow: 'Data Representation', title: 'Every byte,\nexactly.', subtitle: 'Research by ByteLite LLC', kind: 'lattice' },
  vision: { eyebrow: 'Vision', title: '16 squares.\n65,536 images.', subtitle: 'A small world, counted completely', kind: 'plane' },
  audio: { eyebrow: 'Audio', title: 'The structure\nof sound.', subtitle: 'Early research by ByteLite LLC', kind: 'wave' },
  discoveries: { eyebrow: 'Discoveries', title: 'Every result, and how\nfar it has been checked.', subtitle: 'Dated, scoped and labeled', kind: 'lattice' },
  validation: { eyebrow: 'Validation', title: 'What has been shown,\nand by whom.', subtitle: 'How ByteLite labels evidence', kind: 'lattice' },
  approaches: { eyebrow: 'Approaches to AI', title: 'A different bet\nfrom mainstream AI.', subtitle: 'Compared, with sources', kind: 'network' },
  products: { eyebrow: 'Products', title: 'Software and games,\nbuilt with care.', subtitle: 'From ByteLite LLC', kind: 'lattice' },
  cordel: { eyebrow: 'Cordel Play - adults only', title: 'A consent-first\nboard game.', subtitle: 'Prototype stage', kind: 'network' },
  partnerships: { eyebrow: 'Partnerships', title: 'Work with\nByteLite.', subtitle: 'Evaluate, collaborate, fund, license', kind: 'network' },
  about: { eyebrow: 'About', title: 'One inventor.\nA lifetime of questions.', subtitle: 'Helena, Montana', kind: 'network' },
  contact: { eyebrow: 'Contact', title: 'Talk to\nByteLite.', subtitle: 'Answered personally', kind: 'lattice' },
};

await mkdir(OUT_DIR, { recursive: true });
for (const [name, spec] of Object.entries(IMAGES)) {
  const output = path.join(OUT_DIR, `${name}.jpg`);
  const logo = await sharp(path.resolve('public/bytelite-mark-256.png')).resize(48, 48).png().toBuffer();
  await sharp(Buffer.from(svg(spec))).composite([{ input: logo, left: 70, top: 70 }]).jpeg({ quality: 84, mozjpeg: true }).toFile(output);
  console.log(`wrote ${path.relative(process.cwd(), output)}`);
}
