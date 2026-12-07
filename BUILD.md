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
