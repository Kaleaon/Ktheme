# Material Design 3 — Ktheme study note

Minted as canonical Kthemes in queue K11 (2026-11-29), at Joe's Nov 29
directive to fully develop the Material Design K-Theme.

## What was minted

A **pair**, not a single file — Material 3 is definitionally one seed
producing a light scheme and a dark scheme, so both ship:

- `themes/examples/material-design.json` — baseline **light** scheme
  (`darkMode: false`)
- `themes/examples/material-design-dark.json` — baseline **dark** scheme
  (`darkMode: true`)

Each file carries **48 colour roles**: the 28 standard M3 roles, the
7-step `surfaceContainer*` ladder, `inverseSurface` / `inverseOnSurface` /
`inversePrimary`, `scrim`, the 12 scheme-independent **fixed** roles
(`primaryFixed`, `primaryFixedDim`, `onPrimaryFixed`,
`onPrimaryFixedVariant`, and the secondary/tertiary equivalents), and
`surfaceTint`. The fixed roles are identical in both files, as M3
specifies.

## Source — published values, not invented

- **Colour roles:** Google design tokens **v0.192**, baseline scheme from
  seed `#6750A4` (m3.material.io). Verified against the published token
  reference on 2026-11-29.
- **Value note:** the light `on*Container` roles are the v0.192 tone-10
  values — `onPrimaryContainer #21005D`, `onSecondaryContainer #1D192B`,
  `onTertiaryContainer #31111D`, `onErrorContainer #410E0B`. Older
  write-ups cite `#4A4458` / `#633B48` / `#601410` for these; those are
  the **dark** scheme's container colours, not the light ones.
- **Typography:** Roboto (M3 default; Roboto Flex is the variable
  version). Type scale, 15 styles: display 57/45/36, headline 32/28/24,
  title 22/28 · 16/24 (500) · 14/20 (500), body 16/24 · 14/20 · 12/16,
  label 14/20 (500) · 12/16 (500) · 11/16 (500). The theme files map the
  four Ktheme sizes onto the body/title rungs: small 12 (body small),
  medium 14 (body medium), large 16 (body large), xlarge 22 (title
  large), line-height 1.5.
- **Shape (baseline M3):** none 0, extra-small 4, small 8, medium 12,
  large 16, extra-large 28, full (pill). Cards 12, FAB 16, dialogs 28,
  buttons full.
- **Elevation:** levels 0 / 1 / 3 / 6 / 8 / 12 dp, expressed **tonally**
  through the `surfaceContainer*` ladder, not through drop shadows —
  which is why both theme files carry only a minimal shadow
  (elevation 1, blur 2). Depth comes from the ladder.
- **Layout pairing:** the `compose` layout in `layouts.v1.json` is the
  M3 layout (D11 verified the compose ↔ material3 mapping; canonical
  body Roboto, CF ff/dff `Roboto,system-ui,sans-serif`).

## Deliberately not adopted

- **M3 Expressive (2025)** shape steps (large 20, extra-large 32,
  extra-extra-large 48) and spring motion: the minted themes are the
  **baseline** M3 token set. Expressive is a later evolution, not the
  baseline, and is out of scope for this mint.
- **Dynamic color / a brand seed:** the baseline purple `#6750A4` is
  Google's published default seed, not a Ktheme brand choice. In real
  M3 use the seed is re-derived from wallpaper or brand; the baseline
  is the reference scheme every M3 implementation starts from.

## PALETTES entries (K9 semantics)

`material_design` (light, `light: true`) and `material_design_dark`
in `packages/tokens/scripts/build-tokens.mjs`: bg/surf/surf2/ink/ink2
from background/surface/surfaceVariant/onSurface/onSurfaceVariant;
pri/onpri/priC/onpriC from the primary family; sec/onsec from
secondary; sec2/info from tertiary; bdg tracks secondary (onbdg its
on-colour); ok tracks primary; err is error; warn is the vivid amber
`#F59E0B` for both (distinct from the purple primary in either scheme);
scene gradients from each scheme's own tonal ladder (light: sky
`#EADDFF`/`#D0BCFF`, ground `#E6E0E9`/`#DED8E1`; dark: sky
`#4F378B`/`#381E72`, ground `#211F26`/`#141218`).

## Validation (2026-11-29, queue K11)

- k7 audit: 133 files / 1596 on\*/base pairs, **0 failures**; drift 0;
  runtime-only still the 5 documented in `docs/runtime-only-themes.md`.
- The two new themes clear WCAG AA 4.5:1 on all 12 on\*/base pairs with
  margin — light worst 6.44:1 (onPrimary/primary), dark worst 5.48:1
  (onSurfaceVariant/surfaceVariant). Status-as-text on background:
  light worst 6.12:1, dark worst 10.89:1 (floor 3.0:1).
- PALETTES WCAG: 245 pairs across 35 palettes, only the pre-existing
  `lcars_blue` onpriC/priC 4.46:1 (queue X1, mockup-only).
- `node --check` on the build script; JSON parse + theme-schema
  0 errors on both files; `layouts.v1.json` still schema-valid.
- jest 292/292, schema-cli 6/6. Second token build after the fix
  re-syncs 0 files (idempotent). Dist purely additive: 35 palettes,
  32 themes, 46 new `--ktheme-material_design*-` /
  `--ktheme-material_design_dark-*` CSS vars; README catalog count
  30 → 32.
