# VICE CAPITAL Revamp — Audit (2026-12-07)

Read-only audit of WXZA-Inc/GTA-6 @ claude/award-winning-strategy-6fo9g3
(c4d1701), prepared for the success-manual revamp. Fact sources:
~/workspace/gta6-clipping/{UPDATE-PACK, FRESHNESS-CANDIDATES,
OFFICIAL-SOURCES, VISUAL-LIBRARY}.md and metadata.csv (573 rows,
556 posted).

## What the site is today

- Stack: React 19 + Vite 7 + Tailwind 3.4, shadcn-style Radix component
  set, fonts Inter Variable + JetBrains Mono Variable (fontsource).
  Build: `tsc -b && vite build`, output dist, Cloudflare Pages project
  vice-capital auto-deploys the production branch.
- One 1,639-line src/App.tsx. Sections, in order: Hero (email capture,
  days-live counter, TTWO stats, scrolling ticker), Thesis Dashboard
  (revenue comparisons), Regions of Leonida, Characters (the eight
  official residents), Stock Hub (TTWO + analyst table + peripherals),
  In-Game Economy (strategy cards, Mission ROI calculator, Property
  Investment Matrix), Content Suite (creator monetization), Clips
  (WASTED), Arbitrage (affiliate programs), Toolkit (download tiles),
  Timeline & Risk, Footer.
- Static guides under public/guides/ (URLs must not break): /guides/,
  gta-6-release-date, how-to-invest-in-gta-6-ttwo-stock,
  how-to-make-money-gta-6-online, gta-6-map-regions-leonida,
  gta-6-trailer-3, gta-6-pc-release. Plus /about/, /by-wxza-inc/,
  /legal/{disclaimer,privacy,terms}, feed.xml, sitemap.xml, robots.txt,
  404.html, llms.txt.
- The framing is a "capitalist command center": stocks, content empire,
  affiliate arbitrage. It is not a player-success manual. Almost nothing
  on it answers what a player needs to know to succeed in the game.

## Verified-fact violations and staleness found

1. TTWO snapshot is dated Nov 19, 2026 ($216.61 close). Candidate #11
   (Dec 7) supersedes it: close Fri Dec 4 $232.38 +1.39%, market cap
   $43.50B, 52-week $183.86–$265.94, Moderate Buy, mean target $290.25,
   range $196–$350, 25 analysts (MarketBeat, refreshed Dec 4).
2. Property Investment Matrix invents GTA VI property costs and hourly
   incomes ("Based on GTA Online economic models"). No such figures are
   verified for GTA VI. Must not survive the revamp.
3. Timeline lists "Q1 2027 Online Mode Launch, CRITICAL" as a scheduled
   event. Verified fact: GTA VI launched single-player only; no online
   mode or date has been announced (PlayStation FAQ, Xbox Store).
4. Risk Radar assigns invented probabilities (35%, 25%, 30%...).
5. Hero ticker mixes unverified claims: "64-player lobbies targeting
   96", "700+ enterable interiors", "Shark Cards ~$5B", "Year-1
   forecast $3.2B".
6. Regions section frames the six official regions as an investment
   map with invented price tiers and "heat" ratings, and floats a
   "rumored Gloriana" expansion. Region names themselves are correct
   (Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia,
   Mount Kalaga National Park).
7. Toolkit download tiles are demo stubs: clicking one toasts
   "Demo asset — wire this tile to your real file delivery."
8. Analyst table lists per-firm targets dated Oct 28 – Nov 18 that no
   longer match the Dec 4 consensus range ($196–$350, BofA top $350;
   the table's top is $330).
9. The money guide URL slug and title say "GTA 6 Online"; there is no
   online mode. URL stays (do not break links); title/framing must be
   corrected to story-mode money.
10. Clips section shows only 4 of the 6 playlists, none linked to the
    actual playlists (all cards point at the channel home), and omits
    Money & Loot and the Steal Every Car series entirely, despite
    vehicle steal/get guides being the channel's top performers
    (556 Shorts posted; top searches are exact names: "bravado banshee
    gta 6", "coquette d10 gta 6", fastest boat).

## Verified facts the revamp may build on

- Launched Thu Nov 19, 2026, PS5 and Xbox Series X|S, $79.99 Standard /
  $99.99 Ultimate; physical box holds a download code, no disc; up to
  212 GB install; ESRB M 17+.
- Day one: $3.79B retail sales, 32.5M pre-release units, Metacritic 99
  (Take-Two release, Nov 20). "Highest rated game of all time" (Take-Two).
- No online mode at launch, none announced. 55 trophies, all offline
  single-player. Story length: reviewers 50–90 hours; Rockstar's Rob
  Nelson ~80 hours for his own playthrough.
- Character switching: hold Right on D-pad for the Partner Menu, R1/RB
  to swap; free switching unlocks in Chapter 2 after Breakfast Run.
- Five settings that make the game easier (Settings > Gameplay >
  Accessibility): Accessible Combat, Reduced Vehicle Damage, Simplified
  Mini-Games, Auto Drive, Tap/Hold Assist. They do not disable trophies.
  Eight settings tabs per Rockstar Support.
- Rendering: PS5 and Series X 1440p upscaled to 4K; PS5 Pro 1440p with
  PSSR2; Series S 720p to 1080p; 30 fps target on every console
  (Rockstar tech team via Wccftech, Digital Foundry corroborated).
- Latest Title Update 930.087.001 (Nov 30, 2026).
- The Game Awards: Thu Dec 10, 2026, 7:30 PM ET, GTA VI live
  performance expected. Justice Original Score releases Dec 11
  (30 tracks, adaptive score). The Album: 34 tracks + Deluxe Edition
  23 more (57 total).
- Six regions (above), 61 official Places stills held locally; printable
  Leonida map held locally (5775x7900).
- Eight residents, all name-verified with official portraits held:
  Jason Duval, Lucia Caminos, Cal Hampton, Boobie Ike, Dre'Quan Priest,
  Real Dimez, Raul Bautista, Brian Heder.
- Filename-verified vehicles: Vapid Stanier, Grotti Cheetah, Vapid
  Ganado, Squalo (model level). Year badges and the makes Shitzu/Annis
  are LEADs and must not ship as fact (VISUAL-LIBRARY discipline).
- Channel-demonstrated (posted, on screen): Bravado Banshee (rare car
  and location guides), Coquette D10 for Randy (top video, 2,015
  views), Benefactor Schutzen, Maibatsu Sanchez, Progen Emerus,
  Piccia Furia, Pegassi Vitello, Clarion speed boat, Flying School
  Seaplane. MYTH CHECK verdicts posted Dec 7: train derailment BUSTED;
  flatten a car CONFIRMED. Fire physics vs RDR2 tested.
- Playlists: Steal Every Car in GTA 6 (PLG0GaI_HEuGk), Gameplay
  Moments (PLe_-VEiNm1Vk), Cars & Map Tours (PLSxXWmRttrRQ), Money &
  Loot (PLDDl-Bcc4IR4), Trailers & Reveals (PLVHtOlKU8kRo), Funny
  Fails (PLRdGDkYP741Y).
- Official media held locally: 647 MB in inbox/official-media
  (138 screenshots, People and Places folders, Ultimate Edition and
  Vintage packs, artwork, printable map and poster).

## Assets already in the repo (public/)

hero-bg.jpg, playbook-bg.jpg, stock-desk.jpg, vault-wealth.jpg,
content-empire.jpg, mobile-finance.jpg, yacht-lifestyle.jpg,
virtual-economy.jpg, ttwo-full-chart.png, og-image.png, favicon.ico.
The current design system is ad-hoc Tailwind classes plus vc-* custom
CSS in src/index.css; no token layer exists. index.html still carries
the "Capitalist Command Center" title and meta.
