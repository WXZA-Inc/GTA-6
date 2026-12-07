# VICE CAPITAL Revamp — Build Notes (2026-12-07)

Branch: `revamp-preview` (preview only; production branch untouched).
Design basis: AUDIT.md and CONCEPT.md in this repo.
Method: ~/workspace/custom-skills/cutting_edge_web_design/SKILL.md.

## What was built

`src/App.tsx` rewritten as the Leonida field manual: an index-as-homepage
front door (numbered contents over the official key art) over a chaptered
scroll, 00 NOW through 07 WASTED, DAILY, with a complete footer sitemap
(radical front, boring back). Removed per the concept: Thesis Dashboard,
Stock Hub tables, Content Suite, Arbitrage, Toolkit demo downloads,
Timeline & Risk, Property Investment Matrix, the unverified hero ticker.

- Token layer in `src/index.css`: Fruit Chord from CONCEPT.md as CSS
  custom properties (skin canal night, flesh travertine, seed ink,
  stem palm, juice #ff6b00 family, pith salt-foam). Every colour value
  is defined once; components consume the tokens. Tabular numbers
  (`.tnum`, `.rec`) wherever figures align.
- Record-format captions throughout: NAME · PLACE · VERDICT · PAYOUT,
  dates and episode numbers in JetBrains Mono.
- Assets added under `public/manual/`: the official printable Leonida
  map (web plate, 1600px), four filename-verified garage stills, six
  region stills, eight resident portraits, all downscaled from the
  official media held by the channel (total ~2.7 MB).
- `index.html`: title, description, Open Graph, Twitter and JSON-LD
  rewritten to the field-manual framing. No em dashes in outward copy.
- Money guide (`/guides/how-to-make-money-gta-6-online/`, URL kept):
  title, meta, structured data and H1 corrected from "GTA 6 Online" to
  story mode, with a dated correction note at the top. Remaining
  "GTA Online" mentions are inside the pre-launch planning notes, now
  explicitly labelled as such.
- `public/llms.txt`: intro reframed; TTWO consensus updated to the
  Dec 7 snapshot; money guide entry corrected.
- TTWO figures on the page are the static Dec 7, 2026 snapshot
  (close Dec 4 $232.38 +1.39%, cap $43.50B, 52-week $183.86–$265.94,
  Moderate Buy, mean $290.25, range $196–$350, 25 analysts, MarketBeat),
  labelled as a snapshot. The /api port was not attempted (gated on
  ATA's .env decision; the committed .env was never read or touched).
- `scripts/gen-content.mjs` was not run.

## Deviations from CONCEPT.md, on record

- Chapter 05 lists no DualSense specifics: the approved fact base
  (AUDIT.md) carries no verified DualSense behaviour, so none was
  invented. The chapter covers the verdicts, the fire comparison, the
  per-console rendering table and the settings layout.
- SECRET SPOT episodes (Youga, Burning Cypher, Cliffhanger) are built
  but not yet posted, so the register links the Cars & Map Tours
  playlist rather than individual Shorts that do not exist yet.

## Pre-flight (Skill Part 13), run 2026-12-07

Concept
- [x] One-picture and one-story sentences in CONCEPT.md; derivation
      sentence names the subject's own artefacts (printable map,
      in-game record formats, the channel's episode register).
- [x] Structure differs from the old build by design decision recorded
      in CONCEPT.md (chaptered scroll + index front), not inherited.
- [x] Dials recorded in CONCEPT.md (variance medium-high, motion
      restrained, density dual).
- [x] Mobile composition decided in CONCEPT.md (pocket manual, bottom
      chapter rail) and built as its own composition.

System
- [x] Values defined once as tokens in src/index.css; Fruit Chord role
      assignment recorded in CONCEPT.md and the CSS header.
- [x] Tabular numbers on all figures; tinted neutrals; juice rationed
      to chapter numbers, live figures and the one channel CTA per view.
- [x] Loading/empty/error states: the page is a single static render
      with no client data fetching, so no spinner states exist to
      design; images carry lazy loading and fixed aspect ratios.

Slop sweep
- [x] No filler badges, no redundant labels, no decorative italics.
- [x] No marquee (the old ticker is deleted), no preloader, no custom
      cursor, no canvas copy. All copy is real HTML.
- [x] Every headline specific enough to be false (checked against
      AUDIT.md's fact base).
- [x] The actual subject is shown: official key art, official map,
      official stills and portraits.

Layout
- [x] First screen composes as one picture (verified by screenshot at
      390x844 and 1280x900).
- [x] Complete footer sitemap: all six guide URLs, /about/,
      /by-wxza-inc/, /legal/{disclaimer,privacy,terms}, feed, channel.
      Every chapter reachable by anchor; all 8 anchors verified present.
- [x] Density alternates: sparse chapter openers against dense
      registers. The page ends with a composed footer, not a stop.

Mobile and access (mechanical, headless Chromium, built dist served
locally)
- [x] 390x844: horizontal overflow 0; console errors 0; interactive
      elements under 44px: 0 after one fix (the TTWO guide link).
- [x] 360x800: horizontal overflow 0; console errors 0; targets under
      44px: 0.
- [x] 1280x900 desktop: overflow 0; page errors 0.
- [x] Mobile chapter rail renders at both phone viewports, 52px tall
      targets plus safe-area padding; hidden on desktop.
- [x] Reduced-motion state designed in CSS (reveals shown, transitions
      off). Focus order follows visual order; one h1; alt text on
      every image describes the subject.
- [x] Build output: JS 266 KB (84 KB gzip), CSS 89.5 KB (17.6 KB
      gzip). First screen is the hero image plus text; all other
      images lazy.

Content
- [x] Every fact traceable to AUDIT.md's verified base. The invented
      property matrix, risk probabilities, fictional Q1 2027 online
      launch and unverified ticker claims are gone.
- [x] Zero em dashes in copy written or rewritten by this revamp
      (chapter copy, meta, corrected guide framing, and the two llms.txt
      entries it touched). Resident lines carried over from the old
      site had their em dashes converted to commas and colons.
      Pre-existing llms.txt descriptions of the other five guides were
      left as written, to stay consistent with those guide pages.

---

# Multipage build: Architecture A on Astro (2026-12-07)

Executed per PLAN-MULTIPAGE.md (approved by ATA 2026-12-07: "Approve the
plan, execute Architecture A on Astro"). Phases 1 to 4 below; Phase 5
(production merge into claude/award-winning-strategy-6fo9g3) is NOT done
and awaits ATA's explicit go. Production is untouched.

## Foundation

- Astro 5.16.6 SSG, @astrojs/sitemap 3.6.0, Cloudflare Pages target.
  File-based routing, one static HTML file per page, zero JS by default
  (one inline IntersectionObserver reveal script). The one-page build's
  CSS token layer (Fruit Chord) ported as-is into src/styles/global.css;
  Tailwind directives removed.
- Registers are Astro content collections synced from
  ~/workspace/gta6-clipping/metadata.csv by scripts/sync-registers.mjs
  (rerunnable). scripts/port-guides.mjs lifted the six guides plus
  about/by/legal article bodies out of the committed static HTML into
  src/data/guides/*.json, corrections included; the generator was never
  run.
- Register counts from the sync, matching metadata.csv exactly:
  vehicles 11, money methods 7, myths 5, secret spots 3, mechanics
  topics 4, residents 8, regions 6. Posted total 556 (trailers 115,
  gameplay 141, money 57, cars 142, funny 101).

## Phase 1 gates

- [x] Build passes: astro build, 66 pages.
- [x] Part 13 mechanical audit (headless Chromium, dist served locally)
      at 390x844 and 360x800 on the homepage and one page of each
      template type (hub /cars/, item /cars/bravado-banshee/, log /now/,
      guide /guides/how-to-make-money-gta-6-online/): horizontal
      overflow 0, console errors 0. Two target-size fixes made and
      re-verified: the mobile chapter rail links now measure 48px wide
      minimum (rail scrolls horizontally on narrow screens), breadcrumb
      links now carry a 44px minimum box.
- [x] One recorded exception, also on the money guide: a single inline
      link inside ported article prose measures 296x38. Inline links
      within sentences are the WCAG 2.5.8 inline exception; every
      interface control on the page measures 44px or more.

## Phase 2 gates

- [x] All eight hubs live in the build with registers rendered from the
      collections: /now/, /start/, /money/, /cars/, /map/, /mechanics/,
      /residents/, /wasted/. The NOW log opened with six dated entries
      and the TTWO snapshot panel refreshed to the Dec 4, 2026 close
      ($232.38, cap $43.50B, mean target $290.25, range $196 to $350).
- [x] The 11 ported pages render at their existing URLs (six guides,
      /guides/ shelf, /about/, /by-wxza-inc/, three legal pages). Stale
      one-page anchor links inside the bodies were rewritten to the
      chapter URLs; no shell markup leaked into the bodies.
- [x] Register counts match metadata.csv exactly (see Foundation).
- [x] Part 13 audit on two hubs (/cars/, /money/ covered in the full
      pass below) and the ported money guide: clean except the recorded
      inline-link exception.

## Phase 3 gates

- [x] Item pages generated for every register entry: 11 vehicles,
      7 methods, 5 myths, 3 secret spots, 4 mechanics topics,
      8 residents, 6 regions. Each ends with the next item in its
      register, named (the chain rule), and carries a playlist door.
      Posted episodes embed via youtube-nocookie; ready episodes show
      an "On WASTED first" plate instead of a dead embed.
- [x] /wasted/ rebuilt: the eight stems, the latest-12 episodes
      register from metadata.csv, the six playlists, the 556 total.
- [x] Journey spot-walks done on the local build (re-walked on the
      preview after push): the safe-code-1819 answer sits in the first
      screen of /money/house-safe-code-1819/ (flesh answer block leads
      the page); the day-one path / to /start/ to the release-date
      guide is two moves; "bravado banshee gta 6" lands on
      /cars/bravado-banshee/ whose title and first screen name the car.
- [x] Facts spot-checked on five item pages against posted episodes
      and AUDIT.md: house safe 1819 ($5,000, gold rifle, email code),
      Lombank vault (method only in the register), train myth (Busted),
      fire physics topic (matches the posted Short boCGpMSlvm0),
      console rendering (1440p/PSSR2/720p, 30 fps, per AUDIT).

## Phase 4 gates

- [x] Sitemap regenerated: sitemap-0.xml carries 65 URLs (every page
      except the 404); /sitemap.xml kept as a live URL serving a
      sitemap index that points at it; robots.txt unchanged.
- [x] llms.txt rewritten to the new sitemap (chapters, all registers,
      guides, company). Em dashes removed throughout.
- [x] JSON-LD verified per template: Organization/WebSite on every
      page; BreadcrumbList on hubs, items, log and guides; Article on
      items and guides; ItemList on /money/, /cars/, /map/,
      /residents/; FAQPage on myth pages.
- [x] feed.xml confirmed present and unchanged (kept URL).
- [x] Composed 404 (src/pages/404.astro) replaces the old static file;
      it carries the full contents index.
- [x] scripts/gen-content.mjs deleted, with its committed outputs (the
      11 static HTML pages and public/content/style.css). Dead React
      and Vite scaffolding deleted with it (src/App.tsx, the ui
      component set, vite/tailwind/postcss/tsconfig files, root
      index.html, vercel.json, eslint config) and the eight unused
      stock photos. Nobody runs the generator; the port scripts are
      the record of how content moved.
- [x] Preview crawl of the built site: 66 pages, 0 broken internal
      links, 0 orphan pages (every page within two moves of /).
- [x] Full Part 13 pass: all 65 content pages at 390x844 and 360x800,
      128 of 130 page-views fully clean; the two exceptions are the
      money guide at both viewports, the recorded inline-link item.

---

# Awwwards elevation pass (2026-12-07, after ATA's design critique)

ATA's critique of the multipage preview: the header is overwhelming,
there are no animations to make it feel alive, and the layout does
not reflect an award-winning mentality. Full written review:
~/workspace/gta6-clipping/work/site-revamp-2026-12-07/REVIEW-AWWWARDS.md.
This pass answers it on the preview branch only; production is
untouched and Phase 5 still awaits ATA's go.

## Header: from dashboard chrome to running head

- Bar slimmed 64px to 52px. The wordmark stands alone (the mono
  subtitle is gone), the eight chapter numbers leave the top nav
  (numbers now live only where they are content: the contents index
  and the chapter heads), and the filled juice WASTED button becomes
  a quiet text door with an arrow that drifts on hover.
- The active chapter carries a single juice underline. The bar
  starts translucent and deepens with a shadow only once the reader
  scrolls (a passive scroll listener in the existing inline script).
- The mobile bottom chapter rail stays (the pocket manual's thumb
  index) and gains a juice top indicator on the active chapter.

## Motion: a system, not a fade

- One easing curve (--ease, an ease-out cubic) across the site.
  Reveals keep the fade-rise but gain per-sibling stagger delays;
  registers are now stagger groups whose rows cascade in (60ms
  steps, capped), instead of whole blocks fading as one slab.
- Count-ups, promised in CONCEPT.md and never built, now exist:
  hub figures ($5,000, 11 guides, 6 regions, 5 tests, 8 people,
  212 GB, 556 Shorts) and the homepage index figure count when
  they enter, in tabular numerals. The final figure is the
  rendered text, so no-JS and reduced-motion readers always see
  the true number; the animation only replays it.
- Homepage staging: the key art settles from a slight scale, the
  hero lines rise in sequence, the H1 grows to 7rem on desktop.
- Living surfaces: a verified-facts ticker (real facts only, the
  channel and concept's own figures; pause on hover; still under
  reduced motion) replaces the four dead fact spans in the hero,
  and the homepage log gains a pulsing live dot.
- The Leonida map plate on /map/ breaks out of the text column
  (1216px against the 1152px column at 1280px wide, wider on
  larger screens) and settles its zoom as it enters.
- Verdict stamps on /mechanics/ stamp in with a tilt as their
  register arrives.
- Micro-interactions everywhere: index rows slide their name and
  arrow, register rows wash on hover, plates lift with an image
  zoom, doors slide their arrows, buttons lift and press. All
  interruptible transitions, no layout shift.
- Cross-document view transitions (pure CSS @view-transition,
  zero JS) soften chapter changes where the browser supports them.
- Item pages stay zero framework JS; the only script remains the
  one inline observer in Base.astro, extended (header state,
  stagger delays, count-ups). A noscript style now guarantees
  content is visible with JS off.

## Defect fixed on the way through

- /wasted/ playlist cards rendered with no href and the series
  rows with empty descriptions (the page read pl.href, pl.line
  and s.line; src/data/site.ts carries id, desc and what). The
  cards now link their playlists via playlist(pl.id) and the
  series lines render. The Phase 4 crawl could not see this: an
  anchor without href is not a link to a crawler. Recorded in
  the review so the gate gap is on record.
- Register-row name links are now 44px-tall flex targets, closing
  a gap the earlier target audit's method did not catch.

## Verification (this pass)

- npm run build passes: 66 pages.
- Mechanical audit (headless Chromium, dist served locally), all
  66 pages at 390x844 and 360x800: horizontal overflow 0 on every
  page, console errors 0 on every page, no interactive target
  under 44px except inline links inside prose sentences (the
  recorded WCAG inline exception, as before).
- Desktop 1280x900 spot checks: header measures 53px including
  its border, hero H1 112px, ticker animating, the homepage index
  figure counts to "556 Shorts", the map plate measures 1216px
  wide against the 1152px column, /wasted/ playlist cards 6 of 6
  carry hrefs, zero page errors.
- Page weights: every page ships 0 KB external or framework JS
  (one inline script only). The shared stylesheet is one file,
  26,718 bytes raw, 7,760 bytes gzip. HTML per page type: home
  20,567 bytes (4,932 gzip), hub 20,208 (5,106), item 14,876 to
  15,236 (about 4,600 gzip), guide 16,327 (5,501), log 15,472
  (4,728).

## Branch hygiene finished

- The dead-scaffolding deletion batch that died in the previous
  run's runtime restart is completed: the last 14 files
  (src/components/ui/toggle-group.tsx, toggle.tsx, tooltip.tsx,
  src/hooks/use-mobile.ts, src/index.css, src/lib/utils.ts,
  src/main.tsx, src/vite-env.d.ts, tailwind.config.js, the three
  tsconfig files, vercel.json, vite.config.ts) are deleted from
  revamp-preview, verified against a fresh remote listing. The
  branch now holds only the Astro build and its assets.

## Recorded deviations

- Region pages carry no "episodes in this region" list: no verified
  per-region episode mapping exists, so the plan's suggestion was
  omitted rather than invented. Region pages link the map guide and
  the Cars & Map Tours playlist instead.
- Two Steal Every Car pages (Bravado Banshee rare car, Flying School
  Seaplane) have no surviving written description from launch week.
  Their pages say so plainly and present the episode itself as the
  method, instead of a reconstructed breakdown.
- Chapter 05 lists no DualSense specifics: none are verified in the
  fact base (carried over from the one-page build's record).
