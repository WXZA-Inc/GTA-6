#!/usr/bin/env node
/*
  port-guides.mjs — Phase 2 of PLAN-MULTIPAGE.md. Lifts the six static
  guides, /about/, /by-wxza-inc/ and the three legal pages out of their
  committed gen-content HTML into data files the Astro Long-form Guide
  template renders as first-class pages at the same URLs. Content is
  lifted verbatim (corrections included); the only edits are internal
  links that pointed at one-page anchors, which now point at the
  chapter pages those anchors became. Run BEFORE the public/ originals
  are deleted in Phase 4.

  Usage: node scripts/port-guides.mjs
*/
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src', 'data', 'guides');
mkdirSync(OUT, { recursive: true });

const PAGES = [
  { key: 'gta-6-release-date', src: 'public/guides/gta-6-release-date/index.html', path: '/guides/gta-6-release-date/', kind: 'guide', chapter: 'start' },
  { key: 'gta-6-pc-release', src: 'public/guides/gta-6-pc-release/index.html', path: '/guides/gta-6-pc-release/', kind: 'guide', chapter: 'start' },
  { key: 'gta-6-trailer-3', src: 'public/guides/gta-6-trailer-3/index.html', path: '/guides/gta-6-trailer-3/', kind: 'guide', chapter: 'now' },
  { key: 'gta-6-map-regions-leonida', src: 'public/guides/gta-6-map-regions-leonida/index.html', path: '/guides/gta-6-map-regions-leonida/', kind: 'guide', chapter: 'map' },
  { key: 'how-to-invest-in-gta-6-ttwo-stock', src: 'public/guides/how-to-invest-in-gta-6-ttwo-stock/index.html', path: '/guides/how-to-invest-in-gta-6-ttwo-stock/', kind: 'guide', chapter: 'now' },
  { key: 'how-to-make-money-gta-6-online', src: 'public/guides/how-to-make-money-gta-6-online/index.html', path: '/guides/how-to-make-money-gta-6-online/', kind: 'guide', chapter: 'money' },
  { key: 'about', src: 'public/about/index.html', path: '/about/', kind: 'page', chapter: '' },
  { key: 'by-wxza-inc', src: 'public/by-wxza-inc/index.html', path: '/by-wxza-inc/', kind: 'page', chapter: '' },
  { key: 'legal-disclaimer', src: 'public/legal/disclaimer/index.html', path: '/legal/disclaimer/', kind: 'legal', chapter: '' },
  { key: 'legal-privacy', src: 'public/legal/privacy/index.html', path: '/legal/privacy/', kind: 'legal', chapter: '' },
  { key: 'legal-terms', src: 'public/legal/terms/index.html', path: '/legal/terms/', kind: 'legal', chapter: '' },
];

const CHAPTERS = ['now', 'start', 'money', 'cars', 'map', 'mechanics', 'residents', 'wasted'];
function fixLinks(html) {
  let out = html.replace(/href="\/#timeline"/g, 'href="/now/"');
  for (const c of CHAPTERS) out = out.replaceAll(`href="/#${c}"`, `href="/${c}/"`);
  return out;
}

for (const pg of PAGES) {
  const html = readFileSync(join(ROOT, pg.src), 'utf8');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1]?.replace(/&amp;/g, '&') || '';
  const description = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1]?.replace(/&amp;/g, '&') || '';
  let datePublished = '', dateModified = '';
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const j = JSON.parse(m[1]);
      if (j['@type'] === 'Article') { datePublished = j.datePublished || ''; dateModified = j.dateModified || ''; }
    } catch { /* not JSON or not needed */ }
  }
  if (!dateModified) {
    const t = html.match(/<time datetime="([\d-]+)"/);
    if (t) dateModified = t[1];
  }
  let body = '';
  const art = html.match(/<article>([\s\S]*?)<\/article>/);
  if (art) body = art[1];
  else {
    const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
    body = main ? main[1] : '';
  }
  if (!body) throw new Error('no body extracted for ' + pg.key);
  body = fixLinks(body).trim();
  writeFileSync(join(OUT, pg.key + '.json'), JSON.stringify({ ...pg, title, description, datePublished, dateModified, bodyHtml: body }, null, 2) + '\n');
  console.log(pg.key + ': ' + body.length + ' chars, dates ' + (datePublished || '?') + '/' + (dateModified || '?'));
}
