# Working design samples

Self-contained HTML samples that implement the layout standards in
`src/standards/layouts.v1.json`. Each file stands alone (no build step,
no local assets) — open it in a browser. A notes section at the bottom
of each page, outside the sample itself, maps what it demonstrates back
to the contract.

| Sample                                         | Layout                                                                   | Governing contract                                       | Study                                                        |
| ---------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------ |
| [lcars-open-field.html](lcars-open-field.html) | Sweep Console (LCARS) — a Linkpoint Radar screen                         | `layouts.sweep.frame` in `src/standards/layouts.v1.json` | [../lcars-tng-panels-study.md](../lcars-tng-panels-study.md) |
| [zune-pivot.html](zune-pivot.html)             | Tiles (Metro/Zune) — working Pivot header over Linkpoint's main sections | `layouts.tiles.pivot` in `src/standards/layouts.v1.json` | [../metro-zune-study.md](../metro-zune-study.md)             |

## lcars-open-field.html

Radar · 1020 drawn in Sweep form: pure black field with content open on
it (no rounded cards), an elliptical console elbow built by
`frame.outerRadiusRule` (outer = inner + rail horizontally, inner + bar
vertically — not a circular donut), square rail segments that each name
a real screen, the panel title `RADAR · 1020` left-aligned in the top
bar using the study's canonical screen-code table, readouts as coloured
text on black vs. actionable segments as black labels on filled pills
(`frame.segmentSemantics`), red used only as warning text, trapezoid
rail terminator (`frame.verticalEnd`), and a faint grid behind the
central scope (`frame.fieldGrid`).

## zune-pivot.html

An interactive Pivot for **3d · chat · radar · people · inventory**:
lowercase Segoe Light labels that are themselves the controls, a small
static uppercase app title, colour-only selected state (no underline,
pill or bold), the next label peeking at the right edge, tap-a-label
direct jumps, drag / arrow-key / step-link moves of exactly one
section, cyclical wrap, and header + content translating as one strip
with no parallax — all per `tiles.pivot`. The WP7 UI Design and
Interaction Guide v2.0 was extracted in full 2026-11-28 (K6) and
publishes none of the three numbers, so they stay proposed:
unselected-label grey, peek width, and the 280 ms ease-out settle.
The casing, light weight, and 1:1 drag rules are now sourced from
that guide (pp. 40, 86, 194–195).

## Notes

- Palette values in the LCARS sample are the canonical Okuda-role
  approximations from the corrected `lcars-tng` theme; the source
  gallery publishes no hex values (see the study's source limits).
- The Zune accent is now `#F09609`, the published WP7 Metro orange
  (WP7 Guide p. 62) — aligned at queue K20 on Joe's X3 ruling; it is
  still not a verified Zune brand hex (see the study's honest gaps).
- These samples are design proof for the standards, not production
  components. Both now have renderer coverage in the preview surfaces:
  the sweep frame (`frame.verticalEnd`, `frame.fieldGrid`) in
  `preview-surface.jsx` / `ds-docs.jsx`, and the pivot in
  `pivot-header.jsx`, used by the Tiles previews in
  `preview-surface.jsx`, `ds-docs.jsx` and
  `themes/examples/iconic-previews.html`.
