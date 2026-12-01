# Metro / Zune Study — full-Zune refinement of the Tiles layout

Written 2026-11-28. Companion to `lcars-tng-panels-study.md`. Sources:
Microsoft's own design writing and guidelines — Kruzeniski, "From
Transportation to Pixels" (Windows Developer Blog, 2011); Astort,
"Understanding Pivots and Panoramic view controls" (2011); Microsoft
Learn, "Panorama control design guidelines for Windows Phone"
(hh202912) and "Pivot control design guidelines for Windows Phone"
(hh202919); modern WinUI Pivot page; Wikipedia, "Metro (design
language)"; Windows Central, "The origin of the Metro UI design
language" (2018); and the **WP7 UI Design and Interaction Guide v2.0
(Microsoft, July 2010, 101 pp.) — extracted 2026-11-28 (K6), see "What
the WP7 Guide actually sources" below**. Where a value is our
implementation choice rather than a published Microsoft value, it is
marked **proposed**.

## What "full Zune" actually is

Zune (2006–2009) is not flat tiles. It is a typographic, content-first
interface: a black (or white) field, one accent at a time, imagery/art
as the only colour beyond the accent, and oversized light-weight
lowercase type that _is_ the navigation. Microsoft's stated principles
for the language: clean/light/open/fast ("fierce reduction"),
alive in motion, celebrate typography, content not chrome,
authentically digital (no gloss, shadows, or skeuomorphism).

- **Typography:** Segoe (Segoe WP on phone; Zune's own face was the
  related Zegoe Light). Display type is the light face — **Segoe WP
  Semi-light** on Windows Phone 7 (WP7 Guide p. 40), Segoe UI Light /
  weight 300 on desktop — never bold; presence comes from size.
  Section/display labels are **lowercase** (WP7 Guide pp. 194–195:
  lowercase for page titles, list titles, list items). The app title
  is small, uppercase, and separate (WP7 Guide p. 194: all caps for
  application titles).
- **Oversized, cropped type:** display words are deliberately cut by
  the screen edge. Cropping is the affordance that says "more this
  way". Never shrink a title to fit, wrap it, or ellipsise it.
- **No chrome:** no cards, borders, dividers, button outlines,
  shadows, or gradients. Separation is type size, weight, colour
  (full vs grey), and space.
- **One accent:** a single accent colour for selection-adjacent
  signals (links, counts, highlights). Sections are never
  colour-coded; they are distinguished by their words.
- **Tiles are not Zune navigation.** Live Tiles belong to the Windows
  Phone Start screen; Windows 8 turned tiles into the whole UI.
  Inside an app, Zune/Metro navigation is text: Pivot or Panorama.

## The sliding top label — Pivot, not Panorama

The two patterns are different and must not be conflated:

- **Panorama** has ONE huge app title for the whole app (it identifies
  the app, not the section), smaller section titles under it, and
  parallax: Microsoft's rule is that the title moves _slower_ than the
  content and slower than the background art. Panorama is a
  magazine-style hub for exploring, portrait only, never nested with
  Pivot.
- **Pivot** is a row of peer section labels — the pattern for peer
  categories of one data set, which is exactly Linkpoint's main
  sections. **Pivot headers do not parallax**: header row and content
  are one strip translating 1:1. A lagging pivot header reads as
  broken, not Zune.

### Pivot header contract (now in `layouts.v1.json`, tiles.pivot)

- Labels: lowercase, one or two words, the label itself is the
  control. Linkpoint's: **3d · chat · radar · people · inventory**
  (grouped top level; the remaining screens nest under their group —
  Map/Teleport under 3d, Friends/Groups/Notices under people,
  Outfits/Objects/Transactions under inventory, Settings/Search/Login
  behind the app menu).
- Small uppercase app title sits static above the row; it does not
  slide.
- Selected state is **colour only**: selected label full foreground,
  unselected grey (proposed 45–60% opacity — the WP7 Guide publishes
  no opacity value for unselected pivot labels, so this stays an
  implementation choice). Same size, same weight — no underline
  (that's WinUI, not Zune), no pill, no bold.
- The next label peeks at the right edge (proposed 24–48 units on a
  phone-width viewport — no peek width is published in the WP7 Guide)
  plus a sliver of its content. Never show all labels at once — that's
  a tab bar.
- Drag tracks the finger 1:1 — "flick moves the whole canvas" (WP7
  Guide p. 86); swipe moves to the adjacent section only; **tap on a
  label jumps directly to that section**; the row is cyclical (last
  wraps to first). Settle on release: proposed 250–300 ms ease-out
  `cubic-bezier(0.1, 0.9, 0.2, 1)`, ~200 ms on a fast flick, no
  bounce, no fade, no size animation — the WP7 Guide publishes no
  settle duration or easing (its built-in screen transitions are
  system-reserved, p. 64), so the range stays proposed. The renderer
  uses 280 ms, inside the range.
- Header row height is fixed (WP7 Guide p. 174: "The pivot header is
  a fixed height and cannot be changed"). Maximum sections: 5 in
  carousel mode (Microsoft guidance ranges from "four or fewer" to
  "about 6–7"; five one-word labels is the defensible limit — do not
  add a sixth without splitting the hub). The WP7 Guide itself gives
  no number, only "minimize the number of pivot pages" (p. 174), so 5
  stays an implementation choice inside that instruction.
- Forbidden inside a pivot section: horizontal-pan controls (a
  pannable map in Radar would fight the pivot swipe — Radar's
  in-pivot content is vertical-only, with tap-to-open for the full
  map), sliders/edit controls, and nested Pivot/Panorama (WP7 Guide
  p. 174: "Pivot pages must not override the horizontal pan and flick
  functionality"; "Never place a pivot control inside of another pivot
  control" or inside a panorama).

### Honest gaps in the sources

- No authoritative "Zune orange" hex could be verified from a primary
  source (the Zune Brand Guidelines PDF did not render). The accent
  minted here was `#D83B01`, the Windows Phone accent-family orange
  already carried by the design repo's `metro_zune` palette — a
  product decision, not a recovered brand value. **Resolved 2026-11-30
  (queue K20, Joe's X3 ruling "align to published value"):** the accent
  is now `#F09609`, the Metro orange the WP7 Guide publishes (p. 62)
  as one of the ten system accent colours — that is the Windows Phone 7
  Metro orange, still not a Zune brand value, and the Zune brand orange
  itself remains unverified. The move forced two contrast consequences,
  both settled by recomputation, not by keeping the old ink:
  `onPrimary` went `#FFFFFF` → `#000000` (white on `#F09609` is
  2.31:1; black is 9.07:1) and `primaryContainer` /
  `inversePrimary` went to `#9F6306` — the minted file's own ×0.66
  darkening of the accent, so white on the container is 4.93:1 and the
  inverse accent still clears AA on the white inverse surface (4.93:1,
  vs 4.62:1 for the old `#D83B01`). One wart the move introduces:
  the semantic warning colour stays mango `#F0A30A` per the K9
  decision ("amber survives only as warn"), and it now sits in the
  same amber family as the primary — warn and accent are distinct
  only by role, not by hue. Changing warn would mean minting a new
  value with no source, so it stays, and the collision is recorded
  here rather than papered over.
- The WP7 Guide was extracted in full 2026-11-28 (K6) and it contains
  **no point-size table, no pivot peek width, no unselected-label
  opacity, and no settle duration or easing** — so the three values
  marked **proposed** above stay implementation choices, now labelled
  with the negative result rather than standing as unsourced guesses.
  What the guide does source is listed in the next section.

### What the WP7 Guide v2.0 actually sources (K6, 2026-11-28)

Extracted from the 101-page PDF (`k6-wp7-guide.txt` in
`~/workspace/ktheme-improvement/`; full page-referenced notes in
`k6-wp7-extraction.md` there):

- **Light face is Segoe WP Semi-light** (p. 40) — the five Segoe WP
  styles are Regular, Bold, Semi-bold, Semi-light, Black. The
  contract's `headerWeight` now names Semi-light.
- **Type floor: avoid sizes smaller than 15 pt** (p. 40). Resolved by
  K12 (2026-11-28): the field is logical units, not points — the
  document's `units` is `logical`, and 10 units ≈ 7.5 pt, below the
  floor. Every layout now sets `minimumMetadata` 20 (15 pt = 20 px at
  the guide's 96-dpi logical scale: 9 mm = 34 px, p. 74), the schema
  enforces a minimum of 20, and the test suite pins it.
- **Lowercase for page/list titles, all caps for application titles**
  (pp. 194–195) — the pivot casing rules are now sourced, not just
  "per study".
- **Pivot header fixed height, minimise pages, no text-length limit,
  never override pan/flick, never nest** (p. 174) — all now cited in
  the contract.
- **"Flick moves the whole canvas"** (pp. 86–87) — sources the 1:1
  strip translation and swipe-to-adjacent.
- **Touch targets ≥ 9 mm / 34 px square, ≥ 2 mm / 8 px between
  controls** (pp. 74–75) — a sourced floor the pivot label tap targets
  must respect; the contract's 48-unit targets clear it.
- **Metro accent palette** (p. 62): ten accents including orange
  `#F09609`, blue `#1BA1E2`, red `#E51400`, green `#339933`, magenta
  `#FF0097`, purple `#A200FF`, teal `#00ABA9`, lime `#8CBF26`, brown
  `#996600`, pink `#E671B8`; dark/light backgrounds; default dark +
  blue. Only the orange bears on this study (see the gap above).
- **Built-in screen transitions are system-reserved** (pp. 64–65):
  developers "cannot access them but may mimic them" — which is why no
  settle duration exists to source.

## Audit of Metro/Tiles against the study (2026-11-28)

| #   | Finding                                                                                                                                                                          | Severity                              |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 1   | Tiles body font was "Open Sans" — Zune/Metro type is Segoe light                                                                                                                 | High                                  |
| 2   | `windows-phone-metro` had shadows enabled (elevation 3) — Zune has no shadows                                                                                                    | High                                  |
| 3   | `metro-cyan` field was navy `#001A33` — fields are black or white                                                                                                                | Medium                                |
| 4   | No contract for oversized cropped display type, edge bleed, or the sliding header                                                                                                | High                                  |
| 5   | Tile-grid gap inconsistent (14 in metro-cyan vs 2px list gap in design-repo tiles.js — different surfaces, but the theme value was the outlier)                                  | Low                                   |
| 6   | `metro_zune` existed only as a mockup palette sharing id `windows-phone-metro`, with THREE accent-family colours (orange + amber + bright orange) — violates the one-accent rule | High                                  |
| 7   | Mockup `metro` sample in Ktheme previews boxes content in rounded tinted cards — chrome Zune forbids                                                                             | Medium (renderer debt, as with LCARS) |

## Corrections applied 2026-11-28

- `layouts.v1.json` tiles: body font is now `"'Segoe UI', 'Open Sans',
sans-serif"`; new `pivot` contract object (pattern, labels,
  colour-only selected state, peek, 1:1 drag, no parallax, proposed
  settle, tap-to-jump, cyclical wrap, max 5 sections, forbidden
  controls) plus three acceptance items (lowercase label-controls,
  colour-only selection, no shadows/borders/gradients). Schema and TS
  types (`PivotStandard`) extended; contract revalidated.
- **Minted `metro-zune.json`** ("Metro Zune") in the runtime themes
  and `index.txt`: pure black field and surface (content sits on the
  field, no card colour), single accent `#D83B01` with neutral greys
  in the secondary/tertiary roles, Segoe typography with a 48-unit
  oversized display size, pivot navigation, sharp corners, shadows
  off. All on-colour pairs ≥ 4.5:1 (checked computationally).
- `palettes.js` `metro_zune` aligned to the minted file: note now
  reads `metro-zune`, surfaces on black, amber/bright-orange demoted
  to neutral greys (amber survives only as the semantic warning
  colour).
- `windows-phone-metro.json`: shadows disabled.
- `metro-cyan.json`: background `#000000`, surface `#0F0F0F`,
  tile-grid gap unified to 8.
- Design-repo `tiles.js`: font stack is Segoe-first.
- **Pivot renderer (K3, 2026-11-28):** `pivot-header.jsx` implements
  `tiles.pivot` — lowercase Segoe Light labels that are themselves the
  controls, static uppercase app title, colour-only selection, peek,
  1:1 drag, tap-to-jump, cyclical wrap, 280 ms ease-out settle — in
  full/compact/mini sizes, and is used by the Tiles previews in
  `preview-surface.jsx`, `ds-docs.jsx` and
  `themes/examples/iconic-previews.html` (vanilla port of the sample).
  The Metro preview panels lost their rounded tinted cards and navy
  field — audit finding #7 closed.
- **Promotion + accent alignment (K20, 2026-11-30, Joe's X3 ruling):**
  `metro-zune.json` is canonical now (`themes/examples/`, core +
  Swift libs, engine preset + registry, dist) with the accent
  `#F09609`, `onPrimary` `#000000`, `primaryContainer` /
  `inversePrimary` `#9F6306` (see the honest gaps above for the
  derivation and the warn collision). `docs/runtime-only-themes.md`
  no longer holds it. The pivot renderer's default accent
  (`pivot-header.jsx`), the `zune-pivot.html` sample, and the Metro
  sample in `iconic-previews.html` all follow the new accent.
- **Full-size pivot chrome at the 20-unit floor (K22, 2026-11-30):**
  `pivot-header.jsx` full size renders appTitle/lede/meta/stepNav at 20 px
  (header row 44 px, row text 21 px already clear it); the
  `iconic-previews.html` vanilla port follows. The `zune-pivot.html`
  sample keeps the original 13/17/16 values as the historical Zune
  record — the renderer diverges from the sample by design, recorded in
  the contract's `typeScale.rules`.
- `DESIGN_LANGUAGE.md` §3.1 updated: Zune minting is settled and
  recorded; `lcars_blue` and `metro_magenta` are now canonical themes
  (minted at queue K18, 2026-11-30, on Joe's X1 ruling); `metro-zune`
  itself is canonical as of queue K20 (2026-11-30, Joe's X3 ruling).

## Open items

- Renderer debt (shared with LCARS): preview samples for Tiles still
  draw rounded content cards; a true Zune sample is open-field type
  and lists, plus a working pivot header implementing the contract.
- Extract the WP7 UI Guide PDF's typography/motion tables to replace
  the proposed sizes/settle values with sourced ones. — Done
  2026-11-28 (K6): extracted in full; the guide publishes none of the
  three proposed numbers, so they stay proposed with the negative
  result recorded above. Follow-ups: K12 — done 2026-11-28
  (`minimumMetadata` raised 10 → 20 in every layout, logical units,
  schema minimum 20) — and X3 — done 2026-11-30 at K20 (accent aligned
  to the published `#F09609`, theme promoted to canonical).
- Read the Zune Brand Guidelines palette pages before ever asserting
  an official Zune accent hex.
