# Universal layout standards v1

The versioned contract is [layouts.v1.json](../src/standards/layouts.v1.json), exported by the engine
as `LAYOUT_STANDARDS`, `getLayoutStandard` and `lcarsFrameGeometry`. It specifies application-owned
conventions shared by Ktheme, CleverFerret and the Cleverferret-design prototype. References such
as LCARS/Metro inspire these conventions; this is not an official specification of those systems.

Keep layout, palette and effect IDs independent. Existing presets may suggest defaults but changing
color must not silently overwrite a user's layout. Legacy `Lcars` maps to `sweep`, `Metro` to `tiles`,
and `Compose` to `compose`. Unknown persisted IDs should use the host's safe default. Preserve old
theme IDs during migration. Existing theme files remain compatible; this additive contract does
not change the meaning of schemaVersion 2 or require a layout selector in every host.

| ID       | Structure and character                        | Refinement requirements                                                        |
| -------- | ---------------------------------------------- | ------------------------------------------------------------------------------ |
| compose  | MD3 panels, phone bar → wide rail              | Preserve navigation selection during live resize                               |
| terminal | Mono, boxed surfaces, 4-unit corners           | Key metadata at least 12 units; no mixed cover/panel radii                     |
| sweep    | Opposing LCARS frame and segmented rail        | Black reference field, unboxed readouts, filled/text controls and docks        |
| tiles    | Metro pivot and app bar, square accent tiles   | Lowercase navigation, preserved media case, quick actions bounded at 160       |
| glass    | Soft translucent panels and gloss              | Audit actual wash/filter/opacity composition and gradient interpolation        |
| rules    | Persistent rail, sharp corners, hairline rules | Word-safe responsive media titles, reduced tracking where width is constrained |
| press    | Serif content, quiet rows and rules            | Quiet solid actions, restrained weight, no player shadow                       |

Numbers use logical units: CSS pixels on web, dp/sp according to token purpose on Android.
The 720-unit wide breakpoint is a baseline for this family of application layouts; hosts may
adapt it to window size classes while preserving the navigation behavior. Artwork text belongs
to media content and must preserve identity; uppercase content headings are allowed in console,
terminal and deco layouts. Minimum 48-unit interaction targets apply to the clickable region,
not necessarily to decorative visual glyphs. Every icon action needs an accessible name.

## Type scale and motion tokens (v1 draft — K19, 2026-11-30)

Until this draft, typography and motion were not tokenised anywhere in the contract: each layout
named only its body font stack and a minimum metadata size, and each canonical theme carried its
own `typography` block. The downstream Linkpoint spec records the same gap in its §2.3 ("Typography
& motion — not yet tokenised"). This section drafts the shared token tables, now in the contract as
top-level `typeScale` and `motion`; renderer adoption and the downstream re-mirror are follow-ups,
not part of this draft.

### Type scale — what is settled

- **Rung names.** Four size rungs — `small`, `medium`, `large`, `xlarge` — and four weight rungs —
  `light`, `regular`, `medium`, `bold`. These are not invented: they are the exact rung names all 17
  typography-carrying canonical themes already use in their `typography.fontSize` /
  `typography.fontWeight` blocks. A theme that carries a `typography` block uses these names.
- **Platform precedents.** Two published scales, verbatim from their canonical theme files and
  pinned by test against them: Material Design 3 — 12 / 14 / 16 / 22, line height 1.5 (Google
  design tokens v0.192; see `docs/material-design.md`); Apple Liquid Glass — 12 / 15 / 17 / 22,
  line height 1.29 (HIG, June 9, 2025; see `docs/liquid-glass.md`). These are precedents, not a
  single mandated scale: the two platforms disagree at `medium`/`large`, so the contract records
  both rather than minting a false consensus.
- **The floor.** Metadata and label text renders at no less than the layout's
  `typography.minimumMetadata` — 20 logical units (WP7 UI Design & Interaction Guide v2.0, p. 40:
  avoid type smaller than 15 pt; 15 pt = 20 px at the guide's 96-dpi logical scale; K12). The
  contract restates the floor as `typeScale.floor` and the suite pins every layout at or above it.
- **Per-layout font stacks.** Unchanged by this draft: the seven `typography.body` stacks in the
  contract are the shared stacks (Segoe-first for tiles, Roboto for compose, JetBrains Mono for
  terminal, Antonio + Nunito Sans for sweep, Nunito Sans for glass, Jost for rules, Source Serif 4 +
  Jost for press).

### Type scale — what is NOT settled

- **Theme `fontSize.small` vs the floor.** Canonical themes carry `small` at 12–13, below the
  20-unit floor. That is not a contradiction the draft resolves by fiat: the small rung is a
  theme-scale rung for body and display text from each theme's published source, and it does not
  satisfy the metadata floor. A renderer must not render metadata or labels from the small rung.
  K21 audit (`~/workspace/ktheme-improvement/k21-audit.py`): no renderer reads the small rung —
  only the exporters emit it as a token — so this holds in code, not just in the rule.

### Type scale — settled by the K21 adoption audit (2026-11-30)

- **Preview hardcodes: scale does NOT exempt them — settled by the K22 re-layout (2026-11-30).** `preview-surface.jsx` renders at 1:1 device width (375 px mobile / 768 px tablet / 100% desktop), so its labels sit below the floor only if they are body/display text. The four sample surfaces and the `iconic-previews.html` vanilla port chrome were re-laid out at ≥ 20 px metadata (eyebrows, section titles, table headers, KPI labels, nav lists, mail times, button/chip/pill labels, panel headlines); body/display text (table cells, mail from/subject, input text, panel body copy) stays at its theme rung, LCARS micro codes stay 9 px display text, scaled miniatures stay exempt. Audit: `~/workspace/ktheme-improvement/k22-audit.py`, 0 failures.
- **Scaled miniatures are exempt.** Pivot `compact`/`mini` sizes and the `ds-docs.jsx` slot samples
  render type proportional to a shrunken surface (mini header 13 px in a 110 px slot is the 44 px
  full header scaled down); they are thumbnails, not readable surfaces.
- **LCARS micro codes: no size minted.** The downstream spec's §4.3 records the sweep precedent
  (Antonio 24–36 px titles, telemetry strip, micro status codes) and publishes no size for the
  micro codes, so none is minted. They are display/readout text in the sweep grammar, not
  metadata, and the floor does not govern them; the ≥ 85% opacity rule stands.
- **Full-size pivot chrome: settled at the floor by K22 (2026-11-30).** The `full` size's app title, lede and meta now render at 20 px in `pivot-header.jsx` and the `iconic-previews.html` vanilla port (step nav likewise; header row 44 px and row text 21 px already cleared the floor). The `zune-pivot.html` sample keeps the original 13/17/16 values as the historical Zune record — the renderer diverges from the sample by design, recorded in the contract's `typeScale.rules`.

### Motion — what is settled

- **Settle: 280 ms ease-out `cubic-bezier(0.1, 0.9, 0.2, 1)`, ~200 ms on a fast flick.** The one
  settled token. It was proposed as 250–300 ms in `tiles.pivot.settle` (the WP7 Guide v2.0
  publishes no settle duration or easing — built-in transitions are system-reserved, p. 64) and the
  renderer already implements exactly 280 ms (`pivot-header.jsx`, `PIVOT_SETTLE_MS`). K21 wired it:
  both the React component and the vanilla port in `themes/examples/iconic-previews.html` cite
  `motion.tokens.settle`, and `src/standards/layouts.test.ts` pins their literals to the contract.
  No bounce or fade on settle.
- **Press: 80–150 ms ease — settled by K23 (2026-11-30) as a range, not a single value.** The
  range is the token: the four durations in code (80 ms `preview-surface.jsx` button transform,
  100 ms `styles.css` button transform, 120 ms `design-canvas.jsx` hover, 150 ms card/button)
  are all legitimate per-control feedback, no single value is the consensus, and no published
  source gives one — so every duration in the range is in-token. Wired the K21 way: `styles.css`
  (plus its byte-identical twin `colors_and_type.css`), `preview-surface.jsx` and
  `design-canvas.jsx` cite `motion.tokens.press` at their transitions, and
  `src/standards/layouts.test.ts` pins every press duration inside the range. The 0.18 s
  `design-canvas.jsx` slot transition is a drag settle, not a press.
- **Reflow: 200 ms ease — settled by K23 (2026-11-30) as a single value.** The one observed
  reflow duration (`preview-surface.jsx` width/margin/padding 0.2 s), wired with a
  `motion.tokens.reflow` citation and pinned by the same test.
- **Profiles: `STANDARD` / `EXPRESSIVE`.** The two motion profiles named per layout variation in
  the downstream `layout-variations.json`.
- **Reduced motion: respect-system.** The system reduced-motion setting disables or shortens motion
  (`common.motion`).

### Motion — what is proposed, not settled

- **Screen transitions: do not mint.** Built-in screen transitions are system-reserved (WP7 Guide
  v2.0, p. 64); the standard defines no screen-transition duration token.

## LCARS reference and variants

The reference is `sweep` with LCARS colors and Flat effects. Rail 76, bar 12, gap 4 and inner radius
18 derive outer elliptical radii 94 × 30. Both inner and outer centers coincide; calculate frame
offsets from these values. Do not approximate the frame using two unrelated rounded rectangles.
Titles and readouts sit in black space, labels align inside filled segments, and bars terminate
in a cap or a black gap. Reserve playback and feedback rows so they never cover content.

Panel grammar (from the TNG panels source study, `docs/lcars-tng-panels-study.md`): the elliptical
sweep above is the _console frame_; panels inside the content area use 90° elbows, not ellipses.
Panel titles sit left-aligned in a filled top bar, uppercase, followed by a numeric code
(`frame.titleStyle`); centered labels belong to rail segments only. Horizontal bars end in pill
caps, tall vertical bars in trapezoid caps (`frame.verticalEnd`). The central subject sits on the
black field, optionally over a faint grid (`frame.fieldGrid`); there are no rounded content cards —
the frame is the border. Most filled segments are readouts, not controls: a filled segment with a
black label is the actionable form, coloured text on black is a readout (`frame.segmentSemantics`).
Red appears only as warning/failure text or bars on the black field, never as a filled panel.
Labelling is part of the grammar (`frame.labelling`): every filled segment carries a visible text
label naming the host app's actual screen or data — no icon-only controls, no unlabelled segments,
no genre flavour text in place of real data, and era/variant names must match the palette and
grammar actually used. Panel titles take the form `NAME · CODE` with the host's canonical screen
codes (Linkpoint's table is in the study doc).

Other colors/effects remain available as LCARS-inspired variants and must be labeled accordingly.
Content pictograms and platform status bars are recorded deviations, not evidence of exact canon
compliance. This geometry is a portable application convention, not an official LCARS pixel grid.

## Accessibility and adoption gates

Normal text needs 4.5:1, large text and meaningful non-text graphics 3:1. Check sampled gradient
interiors as well as stops; use separate accessible UI brushes while preserving reference swatches.
For glass, composite the actual background washes, backdrop filters and panel alpha first. A
different wallpaper requires a new audit or an opaque text surface. Status must pair color with
an icon/text label. Respect reduced motion and keep media reading canvases free of decorative effects.

Consumers should exercise every screen at phone/wide widths, large text and keyboard/TalkBack
operation, verify title wrapping and target sizes, and verify that playback/feedback do not obscure
content. Compare against the versioned contract in CI; include the contract version in parity reports.
Use human review for visual character—passing geometry tests alone does not prove the design.
