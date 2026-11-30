# LCARS TNG panels — source study for the Sweep Console layout

Written 2026-11-28 at Joe's direction, from
<http://www.lcars.org.uk/lcars_TNG_panels.htm>.

## Source and its limits

The live site could not be read: its HTTPS certificate is self-signed and
expired 2022-09-01, and the browser's HTTPS-First upgrade leaves no HTTP
fallback. This study therefore uses the Wayback Machine snapshot of
2025-12-20 (111 captures, 2007–2026). Individual animation subpages did not
survive archiving, so visual evidence is the index page's 224 panel
thumbnails plus its text.

The page is a gallery, not a spec sheet. It gives **no hex values, no
measurements, and no font name** — the only font remark is that one screen
is "not using the normal Okuda standard LCARS font". Every colour value in
our themes is therefore an Okuda-palette approximation from the wider
LCARS record, never a value quoted from this page. Its
STANDARD / MODEST / IMMENSE labels are animation file sizes, not severity
levels; do not map them to alert tiers.

## What authentic TNG panels actually do

Catalogue shape: 224 panels — 12 general, 132 TNG, 41 large screens,
7 circuitry, 32 PADD/scanner/tricorder.

1. **The field is always black.** Content sits open on black; there are no
   rounded-corner cards. The coloured frame _is_ the border.
2. **Frame grammar.** A thick top bar and side bars in orange/peach, with
   lavender/purple as the second frame colour. Bars meet at 90° elbows on
   panels (the elliptical sweep belongs to the big bridge consoles, not
   the panel grammar). Horizontal bars end in semicircular pill caps;
   tall vertical bars end in triangular/trapezoid caps.
3. **Titles live in the top bar, left-aligned, ALL CAPS condensed, and
   carry a numeric code** (e.g. a personnel file headed by its title and
   "2072-E"). Black text sits on the filled bar; the bar is the label's
   background, not a heading above a card.
4. **One central subject.** A diagram, schematic, scan, map or photo sits
   centre-field, often over a faint grid, flanked by dense narrow columns
   of small data text and stacked small pills. Large screens run roughly
   2:1, standard panels roughly 4:3 (thumbnail judgement, not a spec).
5. **Colour roles, consistently.** Orange/peach = primary frame;
   lavender/purple = secondary frame and data columns; blue = small pill
   buttons and readouts; gold/yellow = titles, highlights, wireframes;
   pink/magenta = secondary frames; beige/tan = pipes and large
   schematics; green/cyan = medical, circuitry and scan graphics;
   white/grey = body text and line diagrams.
6. **Almost everything is a display, not a control.** The panels are
   readouts, schematics, scans and status tables. Genuine controls are
   the exception: grids of small coloured pills with black labels (clearest on
   the Bridge Aft Consoles large screen). A filled pill is not
   automatically a button.
7. **Red is rationed.** Urgency is red _text or bars on an otherwise
   normal panel_ ("ANTIMATTER CONFINEMENT FAILURE IMMINENT",
   "SIGNAL LOCK NEGATIVE"). No flashing convention, no icon, no
   whole-panel colour shift is described or shown.
8. **Authentic is not tidy.** The page itself records misspellings, wrong
   ship names, reused panel tops, non-canon drafts later redrawn as
   canon, and one non-standard font. Judge our theme against the grammar
   above, not against an imaginary error-free ideal.
9. **PADD form.** The same grammar compressed into a small portrait
   rectangle — the handheld variant. Our phone form of Sweep should read
   as this compression, not as a shrunk desktop frame.

## Labelling standard for our LCARS (Joe's rule, 2026-11-28)

Everything labelled, and labelled _correctly_:

1. **Every filled segment carries a visible text label.** No icon-only
   controls, no unlabelled pills that read as segments. The only
   unlabelled colour is pure frame (elbows, terminators) that cannot be
   mistaken for a segment.
2. **Labels name the thing itself** — the actual screen or data in
   Linkpoint (CHAT, RADAR, NEARBY AVATARS), never a label about the UI
   ("Ops Rail", "Console panel") and never genre flavour text
   (STARDATE 47634.4, SECTOR · 47) standing in for real data.
3. **Panel titles are `NAME · CODE`**, left-aligned in the top bar, with
   the canonical screen codes below. Codes are grouped by family so the
   code itself carries information, as authentic panel codes do.
4. **Readouts are labelled too**: a value without its label is a
   decoration. Format is `LABEL value` in coloured text on black;
   actionable segments are the inverse (black label on a filled segment).
5. **Spelling and era names are part of labelling.** A palette/grammar is
   labelled with the era it actually is; later-era or fan-style variants
   are labelled "variant", never passed off as TNG. (The source page's
   own catalogue of on-screen spelling errors is a warning, not a
   licence.)

### Canonical Linkpoint screen codes for LCARS titles

| Code | Screen    | Code | Screen       |
| ---- | --------- | ---- | ------------ |
| 1010 | 3D VIEW   | 3010 | INVENTORY    |
| 1020 | RADAR     | 3020 | OUTFITS      |
| 1030 | MAP       | 3030 | PROFILE      |
| 1040 | TELEPORT  | 3040 | TRANSACTIONS |
| 1050 | PARCEL    | 4010 | LOGIN        |
| 1060 | OBJECTS   | 4020 | SEARCH       |
| 2010 | CHAT      | 4030 | SETTINGS     |
| 2020 | FRIENDS   | 5010 | CACHE        |
| 2030 | GROUPS    | 5020 | DIAGNOSTICS  |
| 2040 | NOTICES   | 5030 | OFFLINE GRID |
| 2050 | MUTE LIST | 5040 | GRID CONSOLE |

Screen names are the canonical 22 from `screen-inventory.md` in the
linkpoint-design repo (FRIENDS is the people screen; there is no separate
IM screen — IM is a mode inside CHAT · 2010).

### Labelling corrections applied 2026-11-28

- `preview-surface.jsx` LCARS sample: rail OPS / NAV / SEC → 3D / CHAT /
  RADAR, the unlabelled filler segment became a labelled PEOPLE segment,
  and the flavour readouts (SECTOR · 47, STARDATE 47634.4, SYSTEMS
  NOMINAL) became RADAR · 1020 / 12 NEARBY / LINK · CONNECTED.
- `ds-docs.jsx` LCARS sample and rule card: same relabelling (STARDATE →
  RADAR · 1020, value → 12 NEARBY), rail segments labelled, sample field
  and fills moved to the canonical palette/black.
- `themes/examples/iconic-previews.html`: "Ops Rail" → RADAR / CHAT,
  "Console panel" → NEARBY AVATARS · 1020 / LOCAL CHAT · 2010, and
  "Picard Blue" is now headed "Picard-era variant" and described as a
  later-era variant, not TNG.
- `libs/ktheme-core/.../examples/lcars.json`: synced to the corrected
  runtime `lcars` (it had kept the old palette and shadows under the
  same theme id — a mislabel by implication).
- Contract: `frame.labelling` field plus two acceptance items in
  `layouts.v1.json` (schema and TS types extended, revalidated).

## Audit of Sweep Console against the study (2026-11-28)

| #   | Finding                                                                                                                                                                                                    | Severity | Action                                                                                                                                                                                               |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `lcars-tng` background was `#120C1C` (dark violet), violating the black-field rule in our own contract (`frame.field: #000000`). Base `lcars` already used black.                                          | High     | Fixed: background and surface now `#000000`.                                                                                                                                                         |
| 2   | `lcars-tng` palette was muted designer colours (`#F2A65A`, `#A485F7`) with no blue at all. Authentic panels run saturated orange + lilac + periwinkle blue + mauve together.                               | High     | Fixed: canonical Okuda roles — primary `#FF9900`, container peach `#FFCC99`, secondary lilac `#CC99CC`, container periwinkle `#9999CC`, tertiary mauve `#CC6699`. All black-on-colour pairs ≥ 5.9:1. |
| 3   | Error was Material `#CF6679` on a dark-red container panel. Authentic alert = bright red text/bars on black.                                                                                               | High     | Fixed in `lcars-tng`, `lcars`, and the examples copy: error `#FF0000` (black on it 5.25:1), errorContainer black, onErrorContainer `#FF6666`.                                                        |
| 4   | Base `lcars` had shadows enabled (elevation 4, blur 8). The Sweep reference effect is flat.                                                                                                                | Medium   | Fixed: shadows disabled in `lcars` (runtime + examples copies). `lcars-tng` was already flat.                                                                                                        |
| 5   | Our rule cards said "centered rail labels" with no distinction from panel titles. Authentic panel titles are left-aligned in the top bar with a numeric code; centred labels belong to rail segments only. | Medium   | Fixed in contract: `frame.titleStyle = left-aligned-uppercase-with-numeric-code`; standards doc clarified. Rail-segment label alignment is unchanged.                                                |
| 6   | Contract had only pill caps. Authentic vertical bars end in trapezoid caps, and the central diagram sits on a faint grid.                                                                                  | Medium   | Fixed in contract: `frame.verticalEnd = trapezoid`, `frame.fieldGrid = faint-optional-behind-central-diagram` (schema + TS types extended). Renderer support is still owed — see Open.               |
| 7   | Every filled segment reads as a control in our samples. Authentic panels are mostly readouts; filled-with-black-label is the actionable form.                                                              | Medium   | Fixed in contract: `frame.segmentSemantics` records the distinction. Sample/preview updates are still owed — see Open.                                                                               |
| 8   | Iconic preview and preview-surface samples box content in rounded cards (`borderRadius 10–14`, coloured left border) on tinted surfaces. Authentic content is open on black inside the frame.              | Medium   | Open: rework `themes/examples/iconic-previews.html` and the LCARS sample in `preview-surface.jsx` to the open-field form.                                                                            |
| 9   | Baseline screenshots `docs/screenshots/baseline/desktop_sweep_lcars.png` and `mobile_sweep_lcars.png` render essentially blank (uniform off-white). There is currently no working visual proof of Sweep.   | High     | Open: regenerate baselines after #8; until then, geometry tests are the only Sweep verification and the standards doc already warns they do not prove design character.                              |
| 10  | Elliptical sweep geometry (outer 94 × 30) is our console-frame convention. Panel grammar on the source page is 90° elbows. Both are real LCARS; they are different objects.                                | Low      | Recorded: keep the ellipse for the application console frame, use 90° elbows for in-content panels. Noted in the standards doc.                                                                      |

## Corrections applied 2026-11-28

- `libs/ktheme-runtime/.../themes/lcars-tng.json` — black field, canonical
  palette, alert-as-red-on-black, description updated.
- `libs/ktheme-runtime/.../themes/lcars.json` and
  `themes/examples/lcars.json` — core roles aligned, shadows off.
- `src/standards/layouts.v1.json` — four new optional sweep frame fields
  plus two new acceptance items (left-aligned coded titles; red only as
  warning text/bars).
- `src/standards/layouts.schema.json`, `src/standards/layouts.ts` —
  schema and types extended for the new fields.
- `docs/universal-layout-standards.md` — LCARS section rewritten with the
  panel grammar (see there).

## Open

- Renderer/preview support for trapezoid vertical ends and the faint
  field grid (#6), readout-vs-actionable segment styling (#7), open-field
  samples (#8), and regenerated baseline screenshots (#9).
- A dedicated PADD-form note for Sweep on phones (#9 in the study list):
  compressed portrait grammar, T-frame homage optional, not mandatory.

## Closed since the audit

- 2026-11-28 (K5): era-variant honesty audit — no DS9/Voyager palette
  exists anywhere in the repo (no theme file, no PALETTES entry, no
  sample panel); every TNG label attaches to the canonical TNG palette
  (`lcars-tng.json`, the TNG Warm panel in `iconic-previews.html`, the
  open-field sample); the one concrete later-era variant, Picard Blue,
  is headed "Picard-era variant" and described as a later-era variant,
  not TNG. The `ds-docs.jsx` LCARS rule card no longer asserts invented
  DS9/VOY palette characters ("DS9 cool, VOY desaturated") — its vary
  line now states the palette-only rule and that no DS9/VOY palette is
  defined yet. This study remains TNG-specific and does not license
  calling any later-era variant TNG.

- 2026-11-28 (K1): renderer support for #6 — trapezoid vertical ends
  (`frame.verticalEnd`) and the faint field grid (`frame.fieldGrid`) now
  honoured in `preview-surface.jsx` and `ds-docs.jsx`.
- 2026-11-28 (K2): open-field samples (#8) — the LCARS panels in
  `themes/examples/iconic-previews.html` and the LCARS container in
  `preview-surface.jsx` are now flat open-field consoles (no rounded
  content cards); baseline screenshots (#9) regenerated from the
  open-field sample at 1440×900 and 375×667. The mobile capture shows
  the console overflowing the 375px viewport (right column clipped) —
  the PADD-form portrait grammar above remains open. #7
  readout-vs-actionable styling is still open.

- 2026-11-29 (K14): `surfaceVariant` is a dark surface, not a light
  accent — canonical `lcars-tng.json` moved `surfaceVariant` from
  periwinkle `#9999CC` to dark periwinkle-navy `#1F1F3D`, with
  `onSurfaceVariant` peach `#FFCC99` (the theme's reading ink, same as
  `onSurface`). Verified against this study: the field stays black
  (bg/surface `#000000`, rule 1), `#9999CC` stays the container
  periwinkle (`secondaryContainer`, rule 5) and the rail/segment
  periwinkle in the samples, and `#1F1F3D` is a darkened periwinkle
  already in the theme's own palette data (PALETTES `sky2`). The study
  publishes no `surfaceVariant` value, so the dark value is a Ktheme
  design choice inside the study's grammar, not a study-quoted value.
  The old value broke downstream readers that treat `surfaceVariant`
  as a reading surface (no ink clears 4.5:1 on both black and
  `#9999CC`); peach on `#1F1F3D` is ~10.9:1. PALETTES `surf2` and
  `ink2` follow the K9 aliases (`surf2` = `surfaceVariant`,
  `ink2` = `onSurfaceVariant`).
