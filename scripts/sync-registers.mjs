#!/usr/bin/env node
/*
  sync-registers.mjs — builds the site's register data from the channel's
  own records: ~/workspace/gta6-clipping/metadata.csv plus the description
  files in ~/workspace/gta6-clipping/library/. Static chapter data
  (residents, regions, NOW log, mechanics topics with no episode) is
  carried in this file, copied from the verified fact base in AUDIT.md
  and the one-page build's copy. Run locally; the JSON output is
  committed, so Cloudflare builds never touch the clipping workspace.

  Usage: node scripts/sync-registers.mjs
*/
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CLIP = join(ROOT, '..', 'gta6-clipping');
const OUT = join(ROOT, 'src', 'content');
const DATA = join(ROOT, 'src', 'data');

/* ---------- tiny CSV parser (RFC 4180) ---------- */
function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQ = false;
      } else field += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  const head = rows.shift();
  return rows.filter(r => r.length > 1).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

const meta = parseCSV(readFileSync(join(CLIP, 'metadata.csv'), 'utf8'));
const byShortId = new Map();
for (const r of meta) {
  const m = (r.youtube_url || '').match(/shorts\/([\w-]+)/);
  if (m) byShortId.set(m[1], r);
}
const byClipId = new Map(meta.map(r => [r.clip_id, r]));

/* ---------- description file parsing ---------- */
function descPath(row) {
  if (!row) return null;
  const base = join(CLIP, 'library', row.category, row.clip_id);
  for (const p of [base + '.mp4.txt', base + '.txt']) if (existsSync(p)) return p;
  return null;
}
const STEM_RE = /^(STEAL IT|SECRET SPOT|MONEY METHOD|HOW IT WORKS|FACT FILE|MYTH CHECK|PATCH WATCH|FAIL FIX)\s*#\d+/;
/* House style: no em dashes in outward copy. Episode descriptions use
   them; normalize to commas without touching any fact. */
const cleanText = s => s
  .replace(/\s+—\s+/g, ', ')
  .replace(/\s+–\s+/g, ', ')
  .replace(/(\D)\s+-\s+/g, '$1, ')
  .replace(/—/g, ',');
function parseDesc(row) {
  const p = descPath(row);
  if (!p) return null;
  const raw = readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  const lines = raw.split('\n').map(s => cleanText(s.trim()));
  const title = lines.find(l => l) || '';
  let episode = '', verdict = '', stemText = '';
  const steps = [], body = [];
  let seenTitle = false;
  for (const line of lines) {
    if (!line) continue;
    if (!seenTitle) { seenTitle = true; continue; }
    if (/^#\w/.test(line)) continue;
    let m;
    if ((m = line.match(/^\d+\.\s+(.*)/))) { steps.push(m[1]); continue; }
    if ((m = line.match(/^STEP \d+:\s*(.*)/i))) { steps.push(m[1]); continue; }
    if ((m = line.match(/^TEST \d+,?\s+(.*)/i))) { steps.push(m[1]); continue; }
    if (STEM_RE.test(line)) {
      episode = line;
      const rest = line.replace(/^(STEAL IT|SECRET SPOT|MONEY METHOD|HOW IT WORKS|FACT FILE|MYTH CHECK|PATCH WATCH|FAIL FIX)\s*#\d+,\s*/, '');
      if (rest && rest !== line) stemText = rest;
      continue;
    }
    if (/^(Gameplay:|Footage and imagery|WASTED posts|Explore Leonida|Source:|Red Dead Redemption 2 footage)/.test(line)) continue;
    if (/^Verdict:/i.test(line)) {
      verdict = /CONFIRMED/i.test(line) ? 'Confirmed' : /BUSTED/i.test(line) ? 'Busted' : /MIXED/i.test(line) ? 'Mixed' : '';
      body.push(line);
      continue;
    }
    if (/Tell us in the comments/.test(line)) continue;
    if (line.endsWith('?') && line.split(' ').length <= 20 && steps.length) continue;
    body.push(line);
  }
  if (!body.length && stemText) body.push(stemText);
  return { title, episode, verdict, steps, body };
}

function itemFromShort(shortId) {
  const row = byShortId.get(shortId);
  if (!row) throw new Error('metadata row not found for short ' + shortId);
  const d = parseDesc(row);
  return { row, d };
}
function itemFromClip(clipId) {
  const row = byClipId.get(clipId);
  if (!row) throw new Error('metadata row not found for clip ' + clipId);
  const d = parseDesc(row);
  return { row, d };
}

function writeCollection(name, entries) {
  const dir = join(OUT, name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  for (const e of entries) writeFileSync(join(dir, e.slug + '.json'), JSON.stringify(e.data, null, 2) + '\n');
  console.log(name + ': ' + entries.length + ' entries');
}
function writeData(name, obj) {
  mkdirSync(DATA, { recursive: true });
  writeFileSync(join(DATA, name + '.json'), JSON.stringify(obj, null, 2) + '\n');
  console.log('data/' + name + ': written');
}

const shortUrl = id => 'https://youtube.com/shorts/' + id;

/* ---------- VEHICLES: the Steal Every Car register, in view order ---------- */
const VEHICLE_DEFS = [
  { slug: 'coquette-d10', name: 'Coquette D10, for Randy', note: 'The most-watched steal on the channel', shortId: 'Bb45MwqkTCk' },
  { slug: 'clarion-speed-boat', name: 'Clarion speed boat', note: 'The fastest way off the coast', shortId: 'zFY7XHIzozo' },
  { slug: 'bravado-banshee', name: 'Bravado Banshee, the rare car', note: 'The rare spec, found and taken', shortId: 'iajNpJpgBVk', fallback: 'The rare Bravado Banshee, found and taken on screen in a launch-day WASTED guide. No written breakdown survives for this episode, so the method here is the episode itself: watch the steal, then take the same car.' },
  { slug: 'flying-school-seaplane', name: 'Flying School Seaplane', note: 'From the flying school ramp', shortId: 'hPCzYvliUyo', fallback: 'The Flying School Seaplane, taken from the flying school ramp on screen in a posted WASTED episode. No written breakdown survives for this episode, so the method here is the episode itself.' },
  { slug: 'benefactor-schutzen', name: 'Benefactor Schutzen', note: 'Located, started, gone', shortId: 'FLRvJB7s1A4' },
  { slug: 'charred-toros', name: 'Charred Toros', note: 'Burned out, still driveable, still yours', shortId: 'foTQdcN9Sho' },
  { slug: 'maibatsu-sanchez', name: 'Maibatsu Sanchez', note: 'The dirt bike, where it waits', shortId: 'YnIyLD_6mGg' },
  { slug: 'progen-seaspray-emerus', name: 'Progen Seaspray Emerus', note: 'The Seaspray spec, in view order', shortId: 'D5SEFBcRpEI' },
  { slug: 'bravado-banshee-location', name: 'Bravado Banshee, where to find it', note: 'The location guide behind the rare car', shortId: 'Y7HdlDBB6W4' },
  { slug: 'piccia-big-cat-furia', name: 'Piccia Big Cat Furia', note: 'The Big Cat, tracked down', shortId: 'kG4IeRETZQo' },
  { slug: 'pegassi-splattered-vitello', name: 'Pegassi Splattered Vitello', note: 'The splattered one, last in the register', shortId: 'R3akFwTFNGU' },
];
writeCollection('vehicles', VEHICLE_DEFS.map((v, i) => {
  const { row, d } = itemFromShort(v.shortId);
  return { slug: v.slug, data: {
    name: v.name, note: v.note, order: i + 1,
    title: d?.title || v.name,
    answer: d?.body[0] || v.fallback || v.note,
    steps: d?.steps || [], body: (d?.body || []).slice(1),
    shortId: v.shortId, youtubeUrl: shortUrl(v.shortId),
    status: row.status, postedAt: row.posted_at || '', durationSec: Number(row.duration_sec) || 0,
    episode: d?.episode || '',
  }};
}));

/* ---------- MONEY METHODS: payouts as demonstrated ---------- */
const METHOD_DEFS = [
  { slug: 'house-safe-code-1819', name: 'House safe, code 1819', payout: '$5,000', shortId: '9yrc5fMZBDo' },
  { slug: 'mud-club-race', name: 'Mud Club race win', payout: '$3,000', shortId: 'pxrGzEblcU8' },
  { slug: 'first-house-floor-stash', name: 'First house floor stash', payout: '$2,480', shortId: 'eT-biljLrms' },
  { slug: 'luxury-house-gold-rifle', name: 'Luxury house: the gold rifle', payout: '$2,400', shortId: 'DKLSC80jxDs' },
  { slug: 'same-car-two-prices', name: 'The same car, two prices', payout: '$10,100 → $4,750', shortId: 'nmRM7YwHE20' },
  { slug: 'how-to-rob-people', name: 'How to rob people: the hidden menu', payout: 'Method', shortId: 'IVOP3OpRerk' },
  { slug: 'lombank-vault', name: 'The Lombank vault', payout: 'Method', shortId: 'whLjdX-E1JE' },
];
writeCollection('methods', METHOD_DEFS.map((m, i) => {
  const { row, d } = itemFromShort(m.shortId);
  return { slug: m.slug, data: {
    name: m.name, payout: m.payout, order: i + 1,
    title: d?.title || m.name,
    answer: d?.body[0] || '',
    steps: d?.steps || [], body: (d?.body || []).slice(1),
    shortId: m.shortId, youtubeUrl: shortUrl(m.shortId),
    status: row.status, postedAt: row.posted_at || '', durationSec: Number(row.duration_sec) || 0,
    episode: d?.episode || '',
  }};
}));

/* ---------- MYTH CHECK verdicts ---------- */
const MYTH_DEFS = [
  { slug: 'can-you-derail-the-train', shortId: 'MR3VrE1nxD0' },
  { slug: 'can-you-flatten-a-car', shortId: '6mJMkuUbiGg' },
  { slug: 'how-high-can-you-fly', clipId: '2026-12-07-gameplay-moments-how-high-can-you-fly-gta-6' },
  { slug: 'how-far-can-you-go-in-the-ocean', clipId: '2026-12-07-gameplay-moments-how-far-can-you-go-ocean-gta-6' },
  { slug: 'how-deep-can-you-go', clipId: '2026-12-07-gameplay-moments-how-deep-can-you-go-gta-6' },
];
writeCollection('myths', MYTH_DEFS.map((m, i) => {
  const { row, d } = m.shortId ? itemFromShort(m.shortId) : itemFromClip(m.clipId);
  return { slug: m.slug, data: {
    name: (d?.title || m.slug).replace(/\?$/, '') + '',
    claim: d?.title || m.slug,
    verdict: d?.verdict || '',
    order: i + 1,
    title: d?.title || m.slug,
    answer: d?.body.find(b => /^Verdict:/i.test(b)) || d?.body[0] || '',
    steps: d?.steps || [],
    body: (d?.body || []).filter(b => !/^Verdict:/i.test(b)),
    shortId: m.shortId || '', youtubeUrl: m.shortId ? shortUrl(m.shortId) : (row.youtube_url || ''),
    status: row.status, postedAt: row.posted_at || '', durationSec: Number(row.duration_sec) || 0,
    episode: d?.episode || '',
  }};
}));

/* ---------- SECRET SPOTS ---------- */
const SPOT_DEFS = [
  { slug: 'bravado-youga-abandoned-van', name: 'Bravado Youga, the free abandoned van', clipId: '2026-12-07-cars-and-map-tours-bravado-youga-abandoned-van' },
  { slug: 'burning-cypher', name: 'The Burning Cypher', clipId: '2026-12-07-cars-and-map-tours-where-to-find-burning-cypher' },
  { slug: 'sandblast-cliffhanger', name: 'Western Sandblast Cliffhanger', clipId: '2026-12-07-cars-and-map-tours-where-to-find-sandblast-cliffhanger' },
];
writeCollection('spots', SPOT_DEFS.map((s, i) => {
  const { row, d } = itemFromClip(s.clipId);
  return { slug: s.slug, data: {
    name: s.name, order: i + 1,
    title: d?.title || s.name,
    answer: d?.body[0] || '',
    steps: d?.steps || [], body: (d?.body || []).slice(1),
    shortId: '', youtubeUrl: row.youtube_url || '',
    status: row.status, postedAt: row.posted_at || '', durationSec: Number(row.duration_sec) || 0,
    episode: d?.episode || '',
  }};
}));

/* ---------- MECHANICS TOPICS ---------- */
const fire = itemFromShort('boCGpMSlvm0');
const forzaRow = byClipId.get('2026-12-07-gameplay-moments-gta-6-vs-forza-car-physics');
const forza = forzaRow ? { row: forzaRow, d: parseDesc(forzaRow) } : null;
writeCollection('topics', [
  { slug: 'fire-physics-vs-rdr2', data: {
    name: 'Fire physics: GTA 6 vs RDR2', order: 1,
    title: fire.d?.title || 'GTA 6 vs RDR2: Did Rockstar Downgrade Fire Physics?',
    answer: fire.d?.body[0] || '',
    steps: fire.d?.steps || [], body: (fire.d?.body || []).slice(1),
    shortId: 'boCGpMSlvm0', youtubeUrl: shortUrl('boCGpMSlvm0'),
    status: fire.row.status, postedAt: fire.row.posted_at || '', durationSec: Number(fire.row.duration_sec) || 0,
    episode: fire.d?.episode || '',
  }},
  ...(forza ? [{ slug: 'gta-6-vs-forza-car-physics', data: {
    name: 'Car physics: GTA 6 vs Forza Horizon 6', order: 2,
    title: forza.d?.title || 'GTA 6 vs Forza Horizon 6: Which Has Better Car Physics?',
    answer: forza.d?.body[0] || '',
    steps: forza.d?.steps || [], body: (forza.d?.body || []).slice(1),
    shortId: '', youtubeUrl: forza.row.youtube_url || '',
    status: forza.row.status, postedAt: forza.row.posted_at || '', durationSec: Number(forza.row.duration_sec) || 0,
    episode: forza.d?.episode || '',
  }}] : []),
  { slug: 'best-settings', data: {
    name: 'The five settings that make GTA 6 easier', order: 3,
    title: 'GTA 6 Best Settings: The Five Accessibility Options That Make the Game Easier',
    answer: 'Settings, then Gameplay, then Accessibility. Five options make GTA VI more forgiving in exactly the place you are stuck, and none of them disables trophies: Accessible Combat, Reduced Vehicle Damage, Simplified Mini-Games, Auto Drive, and Tap/Hold Assist.',
    steps: [
      'Open Settings, then the Gameplay tab, then Accessibility.',
      'Accessible Combat softens the fighting.',
      'Reduced Vehicle Damage keeps your car alive longer.',
      'Simplified Mini-Games lowers the skill bar on interactive jobs.',
      'Auto Drive lets the game handle the wheel on long runs.',
      'Tap/Hold Assist swaps rapid tapping and long holds for simpler inputs.',
    ],
    body: [
      'The game ships with eight settings tabs, per Rockstar Support. These five are the ones that change how hard the game feels; the rest is display, audio and control preference.',
      'None of the five disables trophies: all 55 trophies stay earnable with every one of them on.',
    ],
    shortId: '', youtubeUrl: '', status: 'site', postedAt: '', durationSec: 0, episode: '',
  }},
  { slug: 'console-rendering', data: {
    name: 'Rendering, console by console', order: 4,
    title: 'GTA 6 Resolution and Frame Rate on Every Console',
    answer: 'Every console targets 30 frames per second. PlayStation 5 and Xbox Series X render at 1440p, upscaled to 4K. PlayStation 5 Pro renders at 1440p with PSSR2. Xbox Series S renders at 720p, upscaled to 1080p.',
    steps: [],
    body: [
      'PlayStation 5: 1440p, upscaled to 4K, 30 fps.',
      'PlayStation 5 Pro: 1440p with PSSR2, 30 fps.',
      'Xbox Series X: 1440p, upscaled to 4K, 30 fps.',
      'Xbox Series S: 720p to 1080p, 30 fps.',
      'Source: Rockstar\u2019s tech team via Wccftech, corroborated by Digital Foundry.',
    ],
    shortId: '', youtubeUrl: '', status: 'site', postedAt: '', durationSec: 0, episode: '',
  }},
]);

/* ---------- RESIDENTS ---------- */
const RESIDENT_LINES = [
  { slug: 'jason-duval', name: 'Jason Duval', role: 'Protagonist', img: '/manual/residents/jason-duval.jpg', line: 'Runs work for the Keys\u2019 drug runners and wants an easy life. Instead he meets Lucia, and the two are pulled into a criminal conspiracy that spans the whole state.', epMatch: /meet.*jason|jason-duval/ },
  { slug: 'lucia-caminos', name: 'Lucia Caminos', role: 'Protagonist', img: '/manual/residents/lucia-caminos.jpg', line: 'Fresh out of Leonida Penitentiary, where she landed fighting for her family. She is done leaving things to chance: this time the plan is hers.', epMatch: /meet.*lucia|lucia-caminos/ },
  { slug: 'cal-hampton', name: 'Cal Hampton', role: 'Jason\u2019s friend', img: '/manual/residents/cal-hampton.jpg', line: 'Lives online at the top of the conspiracy boards. Paranoid, wired, and convinced the tide is always coming in on somebody.', epMatch: /meet.*cal|cal-hampton/ },
  { slug: 'boobie-ike', name: 'Boobie Ike', role: 'Vice City nightlife', img: '/manual/residents/boobie-ike.jpg', line: 'A Vice City legend who turned a club empire into real money. In his world, business and pleasure run through the same ledger.', epMatch: /meet.*boobie|boobie-ike/ },
  { slug: 'drequan-priest', name: "Dre'Quan Priest", role: 'Only Raw Records', img: '/manual/residents/drequan-priest.jpg', line: 'Hustles harder for the music business than the streets. His label, Only Raw Records, is both the way out and the way up.', epMatch: /meet.*drequan|drequan/ },
  { slug: 'real-dimez', name: 'Real Dimez', role: 'Rap duo', img: '/manual/residents/real-dimez.jpg', line: 'Bae-Luxe and Roxy: viral rappers with a knack for high-value scores, and an even better one for turning them into content.', epMatch: /meet.*real-dimez|real-dimez/ },
  { slug: 'raul-bautista', name: 'Raul Bautista', role: 'Veteran crew chief', img: '/manual/residents/raul-bautista.jpg', line: 'A seasoned bank robber with an eye for talent. Charm first, discipline always, and the exit planned before the entrance.', epMatch: /meet.*raul|raul-bautista/ },
  { slug: 'brian-heder', name: 'Brian Heder', role: 'Keys smuggler', img: '/manual/residents/brian-heder.jpg', line: 'Old-school drug runner working out of a Leonida boatyard. Jason\u2019s employer, a man who has outlived every era of the trade.', epMatch: /brian-heder/ },
];
writeCollection('residents', RESIDENT_LINES.map((r, i) => {
  const ep = meta.find(m => m.status === 'posted' && r.epMatch.test(m.slug));
  const d = ep ? parseDesc(ep) : null;
  return { slug: r.slug, data: {
    name: r.name, role: r.role, line: r.line, img: r.img, order: i + 1,
    episodeUrl: ep ? ep.youtube_url : '', episodeTitle: d?.title || ep?.hook_line || '',
  }};
}));

/* ---------- REGIONS ---------- */
writeCollection('regions', [
  { slug: 'vice-city', name: 'Vice City', img: '/manual/regions/vice-city.jpg', stills: 27, line: 'The capital: neon, money, and the name on the box.' },
  { slug: 'leonida-keys', name: 'Leonida Keys', img: '/manual/regions/leonida-keys.jpg', stills: 7, line: 'The island chain south of the city. Boatyards, smuggling runs, Brian Heder\u2019s country.' },
  { slug: 'grassrivers', name: 'Grassrivers', img: '/manual/regions/grassrivers.jpg', stills: 8, line: 'The wetlands, where the roads give out: airboats, gators and open water.' },
  { slug: 'port-gellhorn', name: 'Port Gellhorn', img: '/manual/regions/port-gellhorn.jpg', stills: 7, line: 'The working port town on the coast: cranes, cargo and cheap motels.' },
  { slug: 'ambrosia', name: 'Ambrosia', img: '/manual/regions/ambrosia.jpg', stills: 6, line: 'The heartland. Sugar country in the middle of the state.' },
  { slug: 'mount-kalaga', name: 'Mount Kalaga National Park', img: '/manual/regions/mount-kalaga.jpg', stills: 6, line: 'The high country: mountains, forest and wildlife at the top of the map.' },
].map((r, i) => ({ slug: r.slug, data: { ...r, order: i + 1 } })));

/* ---------- NOW log ---------- */
writeData('now', [
  { date: '2026-12-10', display: 'Dec 10', item: 'The Game Awards', detail: 'GTA VI live performance expected. Thursday, 7:30 PM ET.', link: '', linkLabel: '' },
  { date: '2026-12-11', display: 'Dec 11', item: 'Justice: the original score', detail: '30 tracks. The adaptive score from the game, released as an album.', link: '', linkLabel: '' },
  { date: '2026-12-07', display: 'Dec 7', item: 'MYTH CHECK opens: two verdicts in one day', detail: 'Can you derail the train? Busted. Can you flatten a car? Confirmed. Both tested on screen and posted.', link: '/mechanics/', linkLabel: 'Read the verdicts' },
  { date: '2026-12-07', display: 'Dec 7', item: 'The Album hits No. 1', detail: 'GTA 6: The Album tops the Billboard 200. 34 tracks on the album; the Deluxe Edition adds 23 more, 57 in total.', link: '', linkLabel: '' },
  { date: '2026-11-30', display: 'Nov 30', item: 'Title Update 930.087.001', detail: 'The latest patch. Check your install is current before you chase a method.', link: '', linkLabel: '' },
  { date: '2026-11-19', display: 'Nov 19', item: 'Day one, for the record', detail: '$3.79B in retail sales and 32.5M pre-release units. Take-Two called it the highest rated game of all time.', link: '', linkLabel: '' },
]);

/* ---------- TTWO snapshot ---------- */
writeData('ttwo', {
  asOf: 'Dec 7, 2026',
  rows: [
    { k: 'Close, Fri Dec 4', v: '$232.38', sub: '+1.39% on the day' },
    { k: 'Market cap', v: '$43.50B', sub: 'Take-Two Interactive' },
    { k: '52-week range', v: '$183.86–$265.94', sub: 'Low to high' },
    { k: 'Consensus', v: 'Moderate Buy', sub: '25 analysts' },
    { k: 'Mean target', v: '$290.25', sub: 'MarketBeat' },
    { k: 'Target range', v: '$196–$350', sub: 'BofA at the top' },
  ],
  note: 'A dated snapshot, not a live quote and not financial advice. Figures: MarketBeat consensus, refreshed Dec 4, 2026.',
});

/* ---------- Latest episodes for /wasted/ ---------- */
const posted = meta.filter(r => r.status === 'posted' && r.youtube_url)
  .sort((a, b) => (b.posted_at || '').localeCompare(a.posted_at || ''));
writeData('latest', posted.slice(0, 12).map(r => {
  const d = parseDesc(r);
  return {
    title: d?.title || r.hook_line || r.slug,
    url: r.youtube_url, category: r.category, postedAt: r.posted_at || '',
    durationSec: Number(r.duration_sec) || 0, episode: d?.episode || '',
  };
}));
writeData('counts', {
  postedTotal: posted.length,
  postedByCategory: Object.fromEntries([...new Set(posted.map(r => r.category))].map(c => [c, posted.filter(r => r.category === c).length])),
});
console.log('posted total:', posted.length);
