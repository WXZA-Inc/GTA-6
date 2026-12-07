import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Play, Youtube } from 'lucide-react';

/*
  VICE CAPITAL: the Leonida field manual.
  One page, eight numbered chapters, built only from verified facts
  (see AUDIT.md) to the structure in CONCEPT.md.
  Captions borrow the in-game record format: NAME · PLACE · VERDICT · PAYOUT.
*/

/* Reveal on scroll: restrained, ease-out, reduced-motion handled in CSS. */
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const CHANNEL = 'https://www.youtube.com/@WASTEDonVI';
const short = (id: string) => `https://youtube.com/shorts/${id}`;
const playlist = (id: string) => `https://www.youtube.com/playlist?list=${id}`;

const CHAPTERS = [
  { n: '00', id: 'now', name: 'Now', line: 'What changed in Leonida this week' },
  { n: '01', id: 'start', name: 'Start Right', line: 'Editions, install size, switching, settings' },
  { n: '02', id: 'money', name: 'Make Money', line: 'Methods proven on screen, payouts included' },
  { n: '03', id: 'cars', name: 'Get the Cars', line: 'Every steal, in the order players watch them' },
  { n: '04', id: 'map', name: 'Know the Map', line: 'Six regions and the spots the game hides' },
  { n: '05', id: 'mechanics', name: 'Master the Mechanics', line: 'Tests, verdicts and the settings tabs' },
  { n: '06', id: 'residents', name: 'The Residents', line: 'The eight people the story turns on' },
  { n: '07', id: 'wasted', name: 'WASTED, Daily', line: 'The living edition: 556 Shorts and counting' },
];

function ChapterHead({ n, title, figure, line }: { n: string; title: string; figure: string; line: string }) {
  return (
    <div className="reveal mb-10">
      <div className="flex items-baseline gap-4">
        <span className="chapter-num text-lg sm:text-xl">{n}</span>
        <span className="rec text-[11px]" style={{ color: 'var(--faint-on-skin)' }}>
          Chapter {n}
        </span>
      </div>
      <h2 className="mt-3 text-4xl font-black tracking-tight text-balance sm:text-6xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--muted-on-skin)' }}>
        {line}
      </p>
      <p className="tnum mt-6 text-5xl font-black sm:text-7xl" style={{ color: 'var(--juice)' }}>
        {figure}
      </p>
    </div>
  );
}

function Header() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md"
      style={{ borderColor: 'var(--line-on-skin)', background: 'rgba(8,26,31,0.82)' }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex min-h-[44px] items-center gap-3">
          <span className="text-base font-black tracking-[0.18em]">VICE CAPITAL</span>
          <span className="rec hidden text-[10px] sm:inline" style={{ color: 'var(--faint-on-skin)' }}>
            The Leonida Field Manual
          </span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Chapters">
          {CHAPTERS.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="flex min-h-[44px] items-center gap-1.5 px-2.5 text-[13px] font-medium"
              style={{ color: 'var(--muted-on-skin)' }}
            >
              <span className="chapter-num text-[11px]">{c.n}</span>
              {c.name}
            </a>
          ))}
        </nav>
        <a
          href={CHANNEL}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[44px] items-center gap-2 rounded-md px-3 text-[13px] font-semibold text-white"
          style={{ background: 'var(--juice)' }}
        >
          <Youtube className="h-4 w-4" /> WASTED
        </a>
      </div>
    </header>
  );
}

function MobileRail() {
  const labels: Record<string, string> = {
    now: 'Now', start: 'Start', money: 'Money', cars: 'Cars',
    map: 'Map', mechanics: 'Mechanics', residents: 'Residents', wasted: 'WASTED',
  };
  return (
    <nav className="chapter-rail" aria-label="Chapters">
      {CHAPTERS.map((c) => (
        <a key={c.id} href={`#${c.id}`}>
          <span className="chapter-num">{c.n}</span>
          <span>{labels[c.id]}</span>
        </a>
      ))}
    </nav>
  );
}

/* ── Front door: the arrivals board. The contents IS the first screen. ── */
function IndexHero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <img
        src="/hero-bg.jpg"
        alt="GTA VI key art: Jason and Lucia in Vice City at dusk"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(8,26,31,0.62) 0%, rgba(8,26,31,0.86) 58%, var(--skin) 100%)' }}
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
        <p className="rec text-[11px]" style={{ color: 'var(--juice-soft)' }}>
          Vice Capital · A field manual for Grand Theft Auto VI
        </p>
        <h1 className="mt-4 text-[13.5vw] font-black leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl">
          You just landed in Leonida. Read this before you walk out the door.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--muted-on-skin)' }}>
          Everything a new arrival needs to know to succeed in GTA VI: start right, make money,
          get the cars, know the map, master the mechanics. Every figure on this page is verified:
          official material, or demonstrated on screen by the WASTED channel.
        </p>
        <div className="rec mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[11px]" style={{ color: 'var(--muted-on-skin)' }}>
          <span>Launched Thu Nov 19, 2026</span>
          <span className="tnum">$3.79B sold on day one</span>
          <span className="tnum">Metacritic 99</span>
          <span>No online mode. Story mode is the game.</span>
        </div>

        <nav className="mt-12" aria-label="Contents">
          <p className="rec mb-2 text-[11px]" style={{ color: 'var(--faint-on-skin)' }}>
            Contents · Eight chapters
          </p>
          {CHAPTERS.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="index-row group">
              <span className="chapter-num text-xl">{c.n}</span>
              <span>
                <span className="index-name block text-xl font-bold transition-colors sm:text-2xl">{c.name}</span>
                <span className="mt-0.5 block text-sm" style={{ color: 'var(--muted-on-skin)' }}>
                  {c.line}
                </span>
              </span>
              <ArrowRight className="h-5 w-5 self-center" style={{ color: 'var(--juice)' }} />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* ── 00 NOW ── */
const NOW_ROWS = [
  { date: 'Dec 10', item: 'The Game Awards', detail: 'GTA VI live performance expected. Thursday, 7:30 PM ET.' },
  { date: 'Dec 11', item: 'Justice: the original score', detail: '30 tracks. The adaptive score from the game, released as an album.' },
  { date: 'Nov 30', item: 'Title Update 930.087.001', detail: 'The latest patch. Check your install is current before you chase a method.' },
  { date: 'Music', item: 'The Album, and its Deluxe', detail: '34 tracks on the album; the Deluxe Edition adds 23 more, 57 in total.' },
  { date: 'Nov 19', item: 'Day one, for the record', detail: '$3.79B in retail sales and 32.5M pre-release units. Take-Two called it the highest rated game of all time.' },
];

function NowSection() {
  return (
    <section id="now" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <ChapterHead n="00" title="Now" figure="Dec 10" line="The freshness strip. What is happening in Leonida this week, dated and sourced, with the one standing market snapshot for readers who follow the stock as well as the state." />
      <div className="reveal">
        {NOW_ROWS.map((r) => (
          <div key={r.item} className="register-row">
            <div>
              <h3 className="text-lg font-bold">{r.item}</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>
                {r.detail}
              </p>
            </div>
            <span className="rec tnum text-xs" style={{ color: 'var(--juice-soft)' }}>
              {r.date}
            </span>
          </div>
        ))}
      </div>

      <div className="flesh-panel reveal mt-12 p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-xl font-black">Take-Two Interactive · TTWO · NASDAQ</h3>
          <span className="rec text-[11px]" style={{ color: 'var(--muted-on-flesh)' }}>
            Snapshot · As of Dec 7, 2026
          </span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { k: 'Close, Fri Dec 4', v: '$232.38', sub: '+1.39% on the day' },
            { k: 'Market cap', v: '$43.50B', sub: 'Take-Two Interactive' },
            { k: '52-week range', v: '$183.86–$265.94', sub: 'Low to high' },
            { k: 'Consensus', v: 'Moderate Buy', sub: '25 analysts' },
            { k: 'Mean target', v: '$290.25', sub: 'MarketBeat' },
            { k: 'Target range', v: '$196–$350', sub: 'BofA at the top' },
          ].map((s) => (
            <div key={s.k}>
              <p className="rec text-[10px]" style={{ color: 'var(--muted-on-flesh)' }}>{s.k}</p>
              <p className="tnum mt-1 text-xl font-black sm:text-2xl">{s.v}</p>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--muted-on-flesh)' }}>{s.sub}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm" style={{ color: 'var(--muted-on-flesh)' }}>
          A dated snapshot, not a live quote and not financial advice. Figures: MarketBeat consensus, refreshed Dec 4, 2026.{' '}
          <a href="/guides/how-to-invest-in-gta-6-ttwo-stock/" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4">
            Read the full TTWO guide
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/* ── 01 START RIGHT ── */
const START_ROWS = [
  { k: 'Platforms', v: 'PlayStation 5 and Xbox Series X|S. No PC version at launch, and no PC date announced.' },
  { k: 'Editions', v: 'Standard $79.99. Ultimate $99.99.' },
  { k: 'The box', v: 'Physical copies hold a download code. There is no disc.' },
  { k: 'Install size', v: 'Up to 212 GB. Clear the space before you start the download.' },
  { k: 'Trophies', v: '55 trophies, every one offline and single-player.' },
  { k: 'Online', v: 'There is no online mode at launch, and none has been announced. Anyone selling you an online method is selling a different game.' },
  { k: 'Story length', v: 'Reviewers put the story at 50 to 90 hours. Rockstar\u2019s Rob Nelson took about 80 hours on his own playthrough.' },
  { k: 'Character switching', v: 'Hold Right on the D-pad to open the Partner Menu, then tap R1/RB to swap between Jason and Lucia. Free switching unlocks in Chapter 2, after Breakfast Run.' },
];

const ACCESSIBILITY = ['Accessible Combat', 'Reduced Vehicle Damage', 'Simplified Mini-Games', 'Auto Drive', 'Tap/Hold Assist'];

function StartSection() {
  return (
    <section id="start" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <ChapterHead n="01" title="Start Right" figure="212 GB" line="The launch facts a new player actually needs, in the order you meet them: buy it, install it, switch characters, and set the five options that make the game easier." />
      <div className="reveal">
        {START_ROWS.map((r) => (
          <div key={r.k} className="register-row">
            <p className="max-w-3xl text-base leading-relaxed">{r.v}</p>
            <span className="rec text-xs" style={{ color: 'var(--juice-soft)' }}>{r.k}</span>
          </div>
        ))}
      </div>
      <div className="reveal mt-12 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div>
          <h3 className="text-2xl font-black">Five settings that make the game easier</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>
            Settings, then Gameplay, then Accessibility. Turn on any of the five and the game gets
            more forgiving in exactly the place you are stuck. None of them disables trophies.
          </p>
          <ol className="mt-6 space-y-0">
            {ACCESSIBILITY.map((s, i) => (
              <li key={s} className="register-row" style={{ gridTemplateColumns: '1fr' }}>
                <span className="flex items-baseline gap-4">
                  <span className="chapter-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-lg font-bold">{s}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="plate p-6" style={{ background: 'var(--skin-2)' }}>
          <p className="rec text-[11px]" style={{ color: 'var(--faint-on-skin)' }}>Go deeper</p>
          <a href="/guides/gta-6-release-date/" className="mt-4 flex min-h-[44px] items-center justify-between gap-3 font-bold">
            Release date, editions and pre-orders <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: 'var(--juice)' }} />
          </a>
          <a href="/guides/gta-6-pc-release/" className="flex min-h-[44px] items-center justify-between gap-3 font-bold">
            Is GTA 6 coming to PC? <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: 'var(--juice)' }} />
          </a>
          <a href="/guides/gta-6-trailer-3/" className="flex min-h-[44px] items-center justify-between gap-3 font-bold">
            The trailers, honestly labelled <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: 'var(--juice)' }} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── 02 MAKE MONEY ── */
const MONEY_ROWS = [
  { method: 'House safe, code 1819', detail: 'A house safe, opened on screen with the code shown. The first safe most players can reach.', payout: '$5,000', url: short('9yrc5fMZBDo') },
  { method: 'Mud Club race win', detail: 'Win the Mud Club race and the prize money lands on screen.', payout: '$3,000', url: short('pxrGzEblcU8') },
  { method: 'First house floor stash', detail: 'Cash under the floorboards of the first house. Small, certain, and there from the start.', payout: '$2,480', url: short('eT-biljLrms') },
  { method: 'Luxury house: the gold rifle', detail: 'A luxury house holds a gold rifle worth real money at the pawn shop.', payout: '$2,400', url: short('DKLSC80jxDs') },
  { method: 'The same car, two prices', detail: 'One car, sold twice on screen: $10,100 at one buyer, $4,750 at another. Where you sell is a money decision.', payout: '$10,100 → $4,750', url: short('nmRM7YwHE20') },
  { method: 'How to rob people: the hidden menu', detail: 'The interaction the game never points at. Demonstrated step by step.', payout: 'Method', url: short('IVOP3OpRerk') },
  { method: 'The Lombank vault', detail: 'How the vault robbery is set up and run, from a posted episode.', payout: 'Method', url: short('whLjdX-E1JE') },
];

function MoneySection() {
  return (
    <section id="money" className="scroll-mt-20 border-y" style={{ borderColor: 'var(--line-on-skin)', background: 'var(--skin-2)' }}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <ChapterHead n="02" title="Make Money" figure="$5,000" line="Story mode only. Every payout in this register was demonstrated on screen in a posted WASTED episode: nothing estimated, nothing copied from another game's economy, and no glitch methods, ever." />
        <div className="reveal">
          {MONEY_ROWS.map((r) => (
            <div key={r.method} className="register-row">
              <div>
                <h3 className="text-lg font-bold">{r.method}</h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>
                  {r.detail}
                </p>
              </div>
              <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
                <span className="tnum text-xl font-black" style={{ color: 'var(--juice)' }}>{r.payout}</span>
                <a href={r.url} target="_blank" rel="noreferrer" className="rec flex min-h-[44px] items-center gap-1.5 text-[11px] font-semibold" style={{ color: 'var(--ink-on-skin)' }}>
                  <Play className="h-3.5 w-3.5" style={{ color: 'var(--juice)' }} /> Watch it proven
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="reveal mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <a href={playlist('PLDDl-Bcc4IR4')} target="_blank" rel="noreferrer" className="flex min-h-[44px] items-center gap-2 font-bold">
            The Money &amp; Loot playlist <ArrowUpRight className="h-5 w-5" style={{ color: 'var(--juice)' }} />
          </a>
          <a href="/guides/how-to-make-money-gta-6-online/" className="flex min-h-[44px] items-center gap-2 font-bold">
            The money guide, corrected to story mode <ArrowUpRight className="h-5 w-5" style={{ color: 'var(--juice)' }} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── 03 GET THE CARS ── */
const STEALS = [
  { name: 'Coquette D10, for Randy', note: 'The most-watched steal on the channel', url: short('Bb45MwqkTCk') },
  { name: 'Clarion speed boat', note: 'The fastest way off the coast', url: short('zFY7XHIzozo') },
  { name: 'Bravado Banshee, the rare car', note: 'The rare spec, found and taken', url: short('iajNpJpgBVk') },
  { name: 'Flying School Seaplane', note: 'From the flying school ramp', url: short('hPCzYvliUyo') },
  { name: 'Benefactor Schutzen', note: 'Located, started, gone', url: short('FLRvJB7s1A4') },
  { name: 'Charred Toros', note: 'Burned out, still driveable, still yours', url: short('foTQdcN9Sho') },
  { name: 'Maibatsu Sanchez', note: 'The dirt bike, where it waits', url: short('YnIyLD_6mGg') },
  { name: 'Progen Seaspray Emerus', note: 'The Seaspray spec, in view order', url: short('D5SEFBcRpEI') },
  { name: 'Bravado Banshee, where to find it', note: 'The location guide behind the rare car', url: short('Y7HdlDBB6W4') },
  { name: 'Piccia Big Cat Furia', note: 'The Big Cat, tracked down', url: short('kG4IeRETZQo') },
  { name: 'Pegassi Splattered Vitello', note: 'The splattered one, last in the register', url: short('R3akFwTFNGU') },
];

const GARAGE = [
  { name: 'Vapid Stanier', img: '/manual/garage/stanier.jpg', source: 'Official still · Vintage Vice City Pack' },
  { name: 'Grotti Cheetah', img: '/manual/garage/cheetah.jpg', source: 'Official still · Ultimate Edition' },
  { name: 'Vapid Ganado', img: '/manual/garage/ganado.jpg', source: 'Official still · Ultimate Edition' },
  { name: 'Squalo', img: '/manual/garage/squalo.jpg', source: 'Official still · Ultimate Edition' },
];

function CarsSection() {
  return (
    <section id="cars" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <ChapterHead n="03" title="Get the Cars" figure="11 guides" line="Vehicle guides are what players search for by exact name, and they are the channel's most-watched work. The Steal Every Car register runs in view order: start at the top and take them in sequence." />
      <div className="reveal">
        {STEALS.map((s, i) => (
          <div key={s.name} className="register-row">
            <div className="flex items-baseline gap-4">
              <span className="chapter-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-lg font-bold">{s.name}</h3>
                <p className="mt-0.5 text-sm" style={{ color: 'var(--muted-on-skin)' }}>{s.note}</p>
              </div>
            </div>
            <a href={s.url} target="_blank" rel="noreferrer" className="rec flex min-h-[44px] items-center gap-1.5 text-[11px] font-semibold">
              <Play className="h-3.5 w-3.5" style={{ color: 'var(--juice)' }} /> Watch the steal
            </a>
          </div>
        ))}
      </div>
      <a href={playlist('PLG0GaI_HEuGk')} target="_blank" rel="noreferrer" className="reveal mt-8 flex min-h-[44px] items-center gap-2 font-bold">
        Play the whole series: Steal Every Car in GTA 6 <ArrowUpRight className="h-5 w-5" style={{ color: 'var(--juice)' }} />
      </a>

      <h3 className="reveal mt-16 text-2xl font-black">The verified garage</h3>
      <p className="reveal mt-3 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>
        Four vehicles whose names are verified against official Rockstar filenames, shown in official
        stills. No year badges appear here: they are not verified, so they do not ship.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {GARAGE.map((g) => (
          <figure key={g.name} className="plate reveal">
            <img src={g.img} alt={`${g.name}, official Rockstar still`} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3" style={{ background: 'var(--skin-2)' }}>
              <span className="font-bold">{g.name}</span>
              <span className="rec text-[10px]" style={{ color: 'var(--faint-on-skin)' }}>{g.source}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ── 04 KNOW THE MAP ── */
const REGIONS = [
  { name: 'Vice City', img: '/manual/regions/vice-city.jpg', stills: 27, line: 'The capital: neon, money, and the name on the box.' },
  { name: 'Leonida Keys', img: '/manual/regions/leonida-keys.jpg', stills: 7, line: 'The island chain south of the city. Boatyards, smuggling runs, Brian Heder\u2019s country.' },
  { name: 'Grassrivers', img: '/manual/regions/grassrivers.jpg', stills: 8, line: 'The wetlands, where the roads give out: airboats, gators and open water.' },
  { name: 'Port Gellhorn', img: '/manual/regions/port-gellhorn.jpg', stills: 7, line: 'The working port town on the coast: cranes, cargo and cheap motels.' },
  { name: 'Ambrosia', img: '/manual/regions/ambrosia.jpg', stills: 6, line: 'The heartland. Sugar country in the middle of the state.' },
  { name: 'Mount Kalaga National Park', img: '/manual/regions/mount-kalaga.jpg', stills: 6, line: 'The high country: mountains, forest and wildlife at the top of the map.' },
];

const SECRET_SPOTS = [
  { name: 'Bravado Youga, the free abandoned van', detail: 'An abandoned van, free to take, at a spot the game never marks.' },
  { name: 'The Burning Cypher', detail: 'A hidden car with a name worth the hunt.' },
  { name: 'Western Sandblast Cliffhanger', detail: 'The cliffhanger find, documented by the SECRET SPOT register.' },
];

function MapSection() {
  return (
    <section id="map" className="scroll-mt-20 border-y" style={{ borderColor: 'var(--line-on-skin)', background: 'var(--skin-2)' }}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <ChapterHead n="04" title="Know the Map" figure="6 regions" line="Leonida is one state with six regions. Learn the shape of it from the official printable map, then learn the spots the game hides from you." />
        <figure className="plate reveal">
          <a href="/guides/gta-6-map-regions-leonida/">
            <img src="/manual/leonida-map.jpg" alt="The official printable map of Leonida, the state in GTA VI" loading="lazy" decoding="async" className="w-full object-cover" />
          </a>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3" style={{ background: 'var(--skin)' }}>
            <span className="rec text-[10px]" style={{ color: 'var(--faint-on-skin)' }}>Official printable map · Rockstar Games</span>
            <a href="/guides/gta-6-map-regions-leonida/" className="rec flex min-h-[44px] items-center gap-1.5 text-[11px] font-semibold">
              Every region, explained <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--juice)' }} />
            </a>
          </figcaption>
        </figure>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REGIONS.map((r) => (
            <figure key={r.name} className="plate reveal">
              <img src={r.img} alt={`${r.name}, official Rockstar still`} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
              <figcaption className="px-4 py-3" style={{ background: 'var(--skin)' }}>
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold">{r.name}</span>
                  <span className="rec tnum text-[10px]" style={{ color: 'var(--faint-on-skin)' }}>{r.stills} official stills</span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>{r.line}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="reveal mt-16 text-2xl font-black">The SECRET SPOT register</h3>
        <p className="reveal mt-3 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>
          Hidden finds the channel documents episode by episode: places the map does not mark and
          the game does not mention. New spots land on WASTED first.
        </p>
        <div className="reveal">
          {SECRET_SPOTS.map((s) => (
            <div key={s.name} className="register-row">
              <div>
                <h4 className="text-lg font-bold">{s.name}</h4>
                <p className="mt-0.5 text-sm" style={{ color: 'var(--muted-on-skin)' }}>{s.detail}</p>
              </div>
              <span className="rec text-[11px]" style={{ color: 'var(--juice-soft)' }}>Secret Spot</span>
            </div>
          ))}
        </div>
        <a href={playlist('PLSxXWmRttrRQ')} target="_blank" rel="noreferrer" className="reveal mt-8 flex min-h-[44px] items-center gap-2 font-bold">
          Watch the lane: Cars &amp; Map Tours <ArrowUpRight className="h-5 w-5" style={{ color: 'var(--juice)' }} />
        </a>
      </div>
    </section>
  );
}

/* ── 05 MASTER THE MECHANICS ── */
const MYTHS = [
  {
    claim: 'Can you derail the train?',
    verdict: 'Busted',
    stampClass: 'stamp-busted',
    detail: 'A rock-loaded dump truck parked on the crossing. The train hit it at full speed, plowed through the wreckage, and never left the rails.',
    url: short('MR3VrE1nxD0'),
  },
  {
    claim: 'Can you flatten a car?',
    verdict: 'Confirmed',
    stampClass: 'stamp-confirmed',
    detail: 'The roof crushes flat under the test, and the car still pulls away and drives the highway like any other car.',
    url: short('6mJMkuUbiGg'),
  },
];

const RENDERING = [
  { console: 'PlayStation 5', res: '1440p, upscaled to 4K', fps: '30 fps' },
  { console: 'PlayStation 5 Pro', res: '1440p, with PSSR2', fps: '30 fps' },
  { console: 'Xbox Series X', res: '1440p, upscaled to 4K', fps: '30 fps' },
  { console: 'Xbox Series S', res: '720p to 1080p', fps: '30 fps' },
];

function MechanicsSection() {
  return (
    <section id="mechanics" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <ChapterHead n="05" title="Master the Mechanics" figure="2 verdicts" line="Claims about how GTA VI works, tested on screen and stamped. Plus the rendering facts for every console and the settings layout, so your game looks and plays the way the developers shipped it." />
      <div className="grid gap-4 lg:grid-cols-2">
        {MYTHS.map((m) => (
          <article key={m.claim} className="plate reveal p-6" style={{ background: 'var(--skin-2)' }}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h3 className="max-w-xs text-2xl font-black">{m.claim}</h3>
              <span className={`stamp ${m.stampClass}`}>{m.verdict}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>{m.detail}</p>
            <p className="rec mt-4 text-[10px]" style={{ color: 'var(--faint-on-skin)' }}>Myth Check · Tested on screen · Posted Dec 7, 2026</p>
            <a href={m.url} target="_blank" rel="noreferrer" className="rec mt-2 flex min-h-[44px] items-center gap-1.5 text-[11px] font-semibold">
              <Play className="h-3.5 w-3.5" style={{ color: 'var(--juice)' }} /> Watch the test
            </a>
          </article>
        ))}
      </div>

      <div className="reveal mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl font-black">How it works: fire, compared</h3>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>
            GTA 6 against Red Dead Redemption 2, fire physics side by side: the posted HOW IT WORKS
            episode that started the mechanics register.
          </p>
          <a href={short('boCGpMSlvm0')} target="_blank" rel="noreferrer" className="rec mt-3 flex min-h-[44px] items-center gap-1.5 text-[11px] font-semibold">
            <Play className="h-3.5 w-3.5" style={{ color: 'var(--juice)' }} /> Watch the comparison
          </a>
          <h3 className="mt-10 text-2xl font-black">The settings layout</h3>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>
            Eight settings tabs, per Rockstar Support. The five accessibility options that make the
            game easier are listed in Chapter 01, and none of them costs you a trophy.
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-black">Rendering, console by console</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="rec text-[10px]" style={{ color: 'var(--faint-on-skin)' }}>
                  <th className="py-2 pr-4 font-medium">Console</th>
                  <th className="py-2 pr-4 font-medium">Resolution</th>
                  <th className="py-2 font-medium">Frame rate</th>
                </tr>
              </thead>
              <tbody>
                {RENDERING.map((r) => (
                  <tr key={r.console} className="border-t" style={{ borderColor: 'var(--line-on-skin)' }}>
                    <td className="py-3 pr-4 font-bold">{r.console}</td>
                    <td className="tnum py-3 pr-4" style={{ color: 'var(--muted-on-skin)' }}>{r.res}</td>
                    <td className="tnum py-3" style={{ color: 'var(--muted-on-skin)' }}>{r.fps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs" style={{ color: 'var(--faint-on-skin)' }}>
            Source: Rockstar\u2019s tech team via Wccftech, corroborated by Digital Foundry.
          </p>
          <a href={playlist('PLe_-VEiNm1Vk')} target="_blank" rel="noreferrer" className="mt-4 flex min-h-[44px] items-center gap-2 font-bold">
            The Gameplay Moments playlist <ArrowUpRight className="h-5 w-5" style={{ color: 'var(--juice)' }} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── 06 THE RESIDENTS ── */
const RESIDENTS = [
  { name: 'Jason Duval', role: 'Protagonist', img: '/manual/residents/jason-duval.jpg', line: 'Runs work for the Keys\u2019 drug runners and wants an easy life. Instead he meets Lucia, and the two are pulled into a criminal conspiracy that spans the whole state.' },
  { name: 'Lucia Caminos', role: 'Protagonist', img: '/manual/residents/lucia-caminos.jpg', line: 'Fresh out of Leonida Penitentiary, where she landed fighting for her family. She is done leaving things to chance: this time the plan is hers.' },
  { name: 'Cal Hampton', role: 'Jason\u2019s friend', img: '/manual/residents/cal-hampton.jpg', line: 'Lives online at the top of the conspiracy boards. Paranoid, wired, and convinced the tide is always coming in on somebody.' },
  { name: 'Boobie Ike', role: 'Vice City nightlife', img: '/manual/residents/boobie-ike.jpg', line: 'A Vice City legend who turned a club empire into real money. In his world, business and pleasure run through the same ledger.' },
  { name: 'Dre\u2019Quan Priest', role: 'Only Raw Records', img: '/manual/residents/drequan-priest.jpg', line: 'Hustles harder for the music business than the streets. His label, Only Raw Records, is both the way out and the way up.' },
  { name: 'Real Dimez', role: 'Rap duo', img: '/manual/residents/real-dimez.jpg', line: 'Bae-Luxe and Roxy: viral rappers with a knack for high-value scores, and an even better one for turning them into content.' },
  { name: 'Raul Bautista', role: 'Veteran crew chief', img: '/manual/residents/raul-bautista.jpg', line: 'A seasoned bank robber with an eye for talent. Charm first, discipline always, and the exit planned before the entrance.' },
  { name: 'Brian Heder', role: 'Keys smuggler', img: '/manual/residents/brian-heder.jpg', line: 'Old-school drug runner working out of a Leonida boatyard. Jason\u2019s employer, a man who has outlived every era of the trade.' },
];

function ResidentsSection() {
  return (
    <section id="residents" className="scroll-mt-20 border-y" style={{ borderColor: 'var(--line-on-skin)', background: 'var(--skin-2)' }}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <ChapterHead n="06" title="The Residents" figure="8 people" line="Eight named residents anchor the story. Know who they are before the plot introduces them: every name and portrait here is official." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RESIDENTS.map((r) => (
            <article key={r.name} className="plate reveal" style={{ background: 'var(--skin)' }}>
              <img src={r.img} alt={`${r.name}, official Rockstar still`} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
              <div className="p-4">
                <p className="rec text-[10px]" style={{ color: 'var(--juice-soft)' }}>{r.role}</p>
                <h3 className="mt-1.5 text-lg font-black">{r.name}</h3>
                <p className="mt-2 text-[13px] leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>{r.line}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 07 WASTED, DAILY ── */
const STEMS = [
  { name: 'STEAL IT', what: 'Car steals, start to finish' },
  { name: 'SECRET SPOT', what: 'Hidden locations the map never marks' },
  { name: 'MONEY METHOD', what: 'Money, demonstrated on screen' },
  { name: 'HOW IT WORKS', what: 'Mechanics, explained while they happen' },
  { name: 'FACT FILE', what: 'Official facts, one set at a time' },
  { name: 'MYTH CHECK', what: 'Circulating claims, tested and stamped' },
];

const PLAYLISTS = [
  { name: 'Steal Every Car in GTA 6', id: 'PLG0GaI_HEuGk', desc: 'Every vehicle guide, in the order players watch them.' },
  { name: 'Trailers & Reveals', id: 'PLVHtOlKU8kRo', desc: 'Every official drop, clipped the day it lands.' },
  { name: 'Gameplay Moments', id: 'PLe_-VEiNm1Vk', desc: 'Mechanics, tests and the moments worth replaying.' },
  { name: 'Cars & Map Tours', id: 'PLSxXWmRttrRQ', desc: 'The named machines and the six regions, toured properly.' },
  { name: 'Money & Loot', id: 'PLDDl-Bcc4IR4', desc: 'The money register, episode by episode.' },
  { name: 'Funny Fails', id: 'PLRdGDkYP741Y', desc: 'What went wrong in Leonida, and how to avoid it.' },
];

function WastedSection() {
  return (
    <section id="wasted" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <ChapterHead n="07" title="WASTED, Daily" figure="556 Shorts" line="This manual is the printed edition. WASTED is the living one: the same registers, updated every day on YouTube, each episode a numbered entry in one of six series." />
      <div className="reveal grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
        {STEMS.map((s) => (
          <div key={s.name} className="register-row" style={{ gridTemplateColumns: '1fr' }}>
            <p className="rec text-sm font-bold" style={{ color: 'var(--juice-soft)' }}>{s.name}</p>
            <p className="text-sm" style={{ color: 'var(--muted-on-skin)' }}>{s.what}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PLAYLISTS.map((p) => (
          <a key={p.id} href={playlist(p.id)} target="_blank" rel="noreferrer" className="plate reveal group block p-5" style={{ background: 'var(--skin-2)' }}>
            <Play className="h-5 w-5 transition-transform group-hover:scale-110" style={{ color: 'var(--juice)' }} />
            <h3 className="mt-3 font-bold">{p.name}</h3>
            <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--muted-on-skin)' }}>{p.desc}</p>
          </a>
        ))}
      </div>
      <a
        href={CHANNEL}
        target="_blank"
        rel="noreferrer"
        className="reveal mt-10 inline-flex min-h-[52px] items-center gap-2 rounded-md px-6 text-base font-bold text-white"
        style={{ background: 'var(--juice)' }}
      >
        <Youtube className="h-5 w-5" /> Watch WASTED on YouTube
      </a>
    </section>
  );
}

/* ── Footer: radical front, boring back. The complete sitemap. ── */
function Footer() {
  const col = 'flex flex-col gap-1';
  const link = 'flex min-h-[44px] items-center text-sm';
  const muted = { color: 'var(--muted-on-skin)' } as const;
  return (
    <footer className="border-t pb-24 lg:pb-10" style={{ borderColor: 'var(--line-on-skin)', background: 'var(--skin-2)' }}>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-black tracking-[0.18em]">VICE CAPITAL</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed" style={muted}>
              The field manual for succeeding in GTA VI, and the printed companion to the WASTED
              channel. By WXZA Inc., Ottawa.
            </p>
          </div>
          <nav className={col} aria-label="The manual">
            <p className="rec mb-2 text-[11px]" style={{ color: 'var(--faint-on-skin)' }}>The Manual</p>
            {CHAPTERS.map((c) => (
              <a key={c.id} href={`#${c.id}`} className={link} style={muted}>
                <span className="chapter-num mr-2 text-[11px]">{c.n}</span> {c.name}
              </a>
            ))}
          </nav>
          <nav className={col} aria-label="Guides">
            <p className="rec mb-2 text-[11px]" style={{ color: 'var(--faint-on-skin)' }}>Guides</p>
            <a href="/guides/" className={link} style={muted}>All guides</a>
            <a href="/guides/gta-6-release-date/" className={link} style={muted}>Release date and editions</a>
            <a href="/guides/how-to-make-money-gta-6-online/" className={link} style={muted}>Make money in GTA 6 (story mode)</a>
            <a href="/guides/gta-6-map-regions-leonida/" className={link} style={muted}>The map: six regions of Leonida</a>
            <a href="/guides/how-to-invest-in-gta-6-ttwo-stock/" className={link} style={muted}>Investing: the TTWO guide</a>
            <a href="/guides/gta-6-trailer-3/" className={link} style={muted}>The trailers</a>
            <a href="/guides/gta-6-pc-release/" className={link} style={muted}>GTA 6 on PC</a>
          </nav>
          <nav className={col} aria-label="Company and watch">
            <p className="rec mb-2 text-[11px]" style={{ color: 'var(--faint-on-skin)' }}>Company · Watch</p>
            <a href="/about/" className={link} style={muted}>About and methodology</a>
            <a href="/by-wxza-inc/" className={link} style={muted}>By WXZA Inc.</a>
            <a href="/legal/disclaimer/" className={link} style={muted}>Disclaimer</a>
            <a href="/legal/privacy/" className={link} style={muted}>Privacy</a>
            <a href="/legal/terms/" className={link} style={muted}>Terms</a>
            <a href={CHANNEL} target="_blank" rel="noreferrer" className={link} style={muted}>WASTED on YouTube</a>
            <a href="/feed.xml" className={link} style={muted}>RSS feed</a>
          </nav>
        </div>
        <div className="mt-12 border-t pt-6" style={{ borderColor: 'var(--line-on-skin)' }}>
          <p className="max-w-3xl text-xs leading-relaxed" style={{ color: 'var(--faint-on-skin)' }}>
            Vice Capital is an unofficial fan publication. Not affiliated with Rockstar Games or
            Take-Two Interactive. Footage and imagery: Rockstar Games. Market figures are dated
            snapshots for information only, not financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <IndexHero />
        <NowSection />
        <StartSection />
        <MoneySection />
        <CarsSection />
        <MapSection />
        <MechanicsSection />
        <ResidentsSection />
        <WastedSection />
      </main>
      <Footer />
      <MobileRail />
    </div>
  );
}
