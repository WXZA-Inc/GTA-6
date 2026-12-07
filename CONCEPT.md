# VICE CAPITAL Revamp — Concept (2026-12-07)

Draft for the repo (commit as CONCEPT.md once repo work is approved).
Method: ~/workspace/custom-skills/cutting_edge_web_design/SKILL.md.

## The two sentences

- One picture: an arrivals board at a Leonida airport at dusk, except
  every line on the board is a chapter of the field manual, numbered,
  with the one fact you need before you walk out the door.
- One story: you just landed in a state you have never been to. The
  manual walks you from your first hour to running the place, in the
  order players actually ask: start right, make money, get the cars,
  know the map, master the mechanics. The WASTED channel is the living
  edition, updated daily, and the site is its printed companion.

## Derivation sentence

"A field manual you read down through a state you just arrived in."
The subject's own artefacts: the official printable Leonida map, the
in-game record formats (mission names, safe codes, verdicts), and the
channel's episode register (STEAL IT, SECRET SPOT, MONEY METHOD,
HOW IT WORKS, FACT FILE, MYTH CHECK). Captions borrow the record
format: NAME · PLACE · VERDICT · PAYOUT (only where demonstrated).

## Structure model

Chaptered scroll (Skill Part 4, model 3) with an index-as-homepage
front: the first screen is the numbered contents of the manual over
the official key art, and each chapter is reachable by anchor.
Radical front, boring back: the footer carries the complete sitemap,
including every static guide URL, unchanged.

Chapters, ordered by the channel's own search demand (Dec 6 pull:
search is 68.3% of views; top terms are exact vehicle names):

- 00 NOW — the freshness strip: Game Awards Thu Dec 10, 7:30 PM ET;
  Justice score Dec 11; latest Title Update 930.087.001 (Nov 30);
  day-one record $3.79B; TTWO snapshot as of Dec 7 (close Dec 4
  $232.38 +1.39%, cap $43.50B, 52-week $183.86–$265.94, Moderate Buy,
  mean $290.25, range $196–$350, 25 analysts, MarketBeat). The /api
  quote stays a static fallback with these figures and the date.
- 01 START RIGHT — launch facts a new player needs: platforms and
  editions, no disc (code in the box), up to 212 GB, 55 offline
  trophies, no online mode and none announced, story length 50–90
  hours, character switching (hold D-pad Right, R1/RB, unlocks
  Chapter 2), the five accessibility settings that make the game
  easier. Links: /guides/gta-6-release-date/, /guides/gta-6-pc-release/.
- 02 MAKE MONEY — MONEY METHOD register: methods demonstrated on
  screen in posted episodes, each entry carrying only the payout the
  footage demonstrated, linked to its Short and the Money & Loot
  playlist. Honest frame: story mode only, no glitches, no invented
  figures. Link: /guides/how-to-make-money-gta-6-online/ (URL kept;
  title and framing corrected away from "Online").
- 03 GET THE CARS — the Steal Every Car register: the 11 vehicle
  guides from the Dec 6 top 15 in view order (Coquette D10 for Randy,
  Clarion boat, Bravado Banshee, Seaplane, Benefactor Schutzen,
  Charred Toros, Maibatsu Sanchez, Progen Emerus, Piccia Furia,
  Pegassi Vitello), each with its Short link; the playlist as the
  chapter's door. Below it, the filename-verified garage (Vapid
  Stanier, Grotti Cheetah, Vapid Ganado, Squalo) with official stills
  and no year badges, per VISUAL-LIBRARY discipline.
- 04 KNOW THE MAP — the printable Leonida map as the chapter's hero
  plate; six region entries with official Places stills and one
  sourced line each; SECRET SPOT register (Youga abandoned van,
  Burning Cypher, Sandblast Cliffhanger) linked to Cars & Map Tours.
  Link: /guides/gta-6-map-regions-leonida/.
- 05 MASTER THE MECHANICS — HOW IT WORKS and MYTH CHECK registers:
  verdicts as stamps (train derailment BUSTED, flatten a car
  CONFIRMED, both posted Dec 7), fire physics vs RDR2, per-console
  rendering (1440p to 4K, Series S 720p to 1080p, 30 fps), DualSense
  behaviour, the eight settings tabs. Link: Gameplay Moments playlist.
- 06 THE RESIDENTS — the eight verified residents with official
  portraits (kept from the current site, it is the one section already
  built purely from verified facts).
- 07 WASTED, DAILY — the living edition: 556 Shorts, the six series
  stems, all six playlists with real playlist links, one CTA to the
  channel. TTWO guide link lives here and in NOW:
  /guides/how-to-invest-in-gta-6-ttwo-stock/.

Removed: Thesis Dashboard, Stock Hub analyst table and peripherals,
Content Suite, Arbitrage, Toolkit demo downloads, Timeline & Risk
(invented probabilities and the fictional Q1 2027 online launch),
Property Investment Matrix, the unverified hero ticker.

## Dials

- Variance: medium-high. Spent in composition (numbered chapter
  register, oversize map plate, verdict stamps), never in wayfinding:
  chapter nav is plain, labelled in the visitor's words.
- Motion: restrained. Reveal-on-scroll and count-ups only, ease-out,
  interruptible, reduced-motion state designed (the current CSS
  already honours prefers-reduced-motion; keep that discipline).
- Density: dual. Sparse chapter openers (one sentence, one figure)
  against dense registers with tabular numbers.

## Fruit Chord (sampled from the subject: Vice City at dusk)

- skin (ground): deep canal night, a blue-green near-black tinted
  toward Leonida water, never pure black.
- flesh (surfaces): warm travertine-sand panels, the limestone of
  Ocean Drive facades in shade.
- seed (text and gravity): ink green-black.
- stem (structure, lines, frames): palm green, desaturated.
- juice (accent, rationed to three jobs per view: the chapter number,
  the live figure, the one CTA): sunset orange, the site's existing
  #ff6b00 family, sampled from the GTA VI key-art sunset.
- pith (pale neutral): salt-foam off-white for reading surfaces and
  caption grounds.
Ramps in OKLCH; tabular numbers wherever figures align; no em dashes
in outward copy; every headline specific enough to be false.

## Mobile composition (its own composition, not a shrink)

The phone version is the pocket field manual: the contents index
becomes a thumb-reach chapter rail pinned to the bottom safe area;
each chapter opens with its single need-to-know figure at display
size; registers become single-column record cards, map plate crops
to a vertical slice with the full map one tap away. Verified
mechanically at 390x844 and 360x800 before ship: zero horizontal
overflow, 44px targets, first screen composed, per Skill Part 13.
Results recorded in BUILD.md.

## Pre-flight status

Not run. The build, the mechanical mobile audit and the live
verification all require executing code inside the cloned repo
(npm install/build, git), which is blocked pending ATA's explicit
go-ahead after the clone's execution-risk flag. See the run report.
