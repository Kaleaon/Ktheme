# Apple Liquid Glass — Ktheme study note

Minted as canonical Kthemes in queue K12 (2026-11-29), at Joe's Nov 29
directive to fully develop the Apple Liquid Glass K-Theme.

## What was minted

A **pair**, not a single file — Liquid Glass is an adaptive material with
a light and a dark appearance, and the HIG requires both variants for
every custom colour, so both ship:

- `themes/examples/liquid-glass.json` — **light** scheme (`darkMode: false`)
- `themes/examples/liquid-glass-dark.json` — **dark** scheme (`darkMode: true`)

Each file carries **35 colour roles**: background/onBackground,
surface/onSurface, surfaceVariant/onSurfaceVariant, surfaceDim,
surfaceBright, the 5-step `surfaceContainer*` ladder, the
primary/secondary/tertiary/error families with their containers,
outline/outlineVariant, scrim, and the inverse triplet. There are no
`fixed` roles and no `surfaceTint` — Apple publishes neither, and this
mint invents none (see "Deliberately not adopted").

## Source — published values, not invented

All colour values below are from Apple's Human Interface Guidelines,
read 2026-11-29 (the Color page carries the June 9, 2025 system-value
update and the December 16, 2025 Liquid Glass guidance update):

- **Backgrounds:** `systemBackground` #FFFFFF light / #000000 dark;
  `secondarySystemBackground` #F2F2F7 / #1C1C1E (the published
  `systemGray6` values, which is what that role is).
- **Surface ladder:** the published `systemGray` scale — light
  gray5 #E5E5EA, gray4 #D1D1D6, gray3 #C7C7CC; dark gray5 #2C2C2E,
  gray4 #3A3A3C, gray3 #48484A. `surfaceVariant` is the secondary
  background in each scheme.
- **Labels:** `label` #000000 / #FFFFFF; `onSurfaceVariant` is the
  opaque RGB base of `secondaryLabel` — rgba(60,60,67) light
  → #3C3C43, rgba(235,235,245) dark → #EBEBF5 (the alpha is dropped
  because Ktheme roles are opaque hex; the base RGB is the published
  value).
- **Accents — the headline finding:** the default system accents do
  **not** clear WCAG AA 4.5:1 with white text (default blue #0088FF on
  white is 3.52:1, default red #FF3B3C is 3.54:1). Apple relies on
  large text, icons, and vibrancy there; Ktheme guarantees 4.5:1 on
  every on\*/base pair, so the canonical theme uses the HIG's own
  published **increased-contrast ("accessible") variants** instead:
  - Light: accessible blue #1E6EF4, accessible indigo #564ADE,
    accessible teal #008198, accessible red #E9152D — all with white
    on\* text (worst 4.56:1, the error pair).
  - Dark: the **default** dark accents — blue #0091FF, indigo
    #6D7CFF, teal #00D2E0, red #FF4245 — with **black** on\* text
    (the M3-dark pattern: light accent, dark ink). Default dark blue
    with white is 3.24:1; with black it is 6.49:1. Black ink on a
    coloured dark-mode button is a Ktheme departure from Apple's
    default rendering, recorded here, not hidden.
- **Containers (Ktheme derivation rules, reproducible):** light
  containers are the accessible accent at 12% over the system
  background; dark containers are the default accent at 30% over
  black (a visible mid-tone — a 12% dark tint would be the near-black
  #00111F, the M3 tone-30 analogue). Light on\*Container values are
  the accessible accent mixed 30% toward black (e.g. blue #092149);
  dark on\*Container values are the accessible dark accents
  (#5CB8FF, #A7AAFF, #3BDDEC, #FF6165). Computed by
  `~/workspace/ktheme-improvement/k12-values.py`.
- **Outline:** `systemGray` #8E8E93 light / `systemGray2` dark
  #636366; `outlineVariant` is `systemGray3` #C7C7CC light /
  `systemGray5` #2C2C2E dark.
- **Inverse triplet:** the opposite scheme's background/ink; the
  inverse primary is the opposite scheme's accessible blue
  (#5CB8FF dark → light file, #1E6EF4 light → dark file).

## The material — what the HIG actually says

From the HIG Materials page (read 2026-11-29):

- Liquid Glass is a **dynamic material** with no inherent colour: "by
  default, Liquid Glass has no inherent color, and instead takes on
  colors from the content directly behind it" (Color page). A static
  theme file can only pin the _content-layer_ colours and the accent
  roles; the glass itself is rendered, not coloured.
- **Two variants:** `regular` (default — blurs and adjusts luminosity
  to keep text legible; what most system components use) and `clear`
  (highly translucent, for controls over photos/video). The canonical
  theme defaults to `regular`; `clear` over bright content needs the
  HIG's published **dark dimming layer at 35% opacity**
  (`clearDimmingOpacity: 0.35` in the theme's `liquidGlass` block).
- **Layer rule (the one that matters most):** Liquid Glass belongs
  exclusively in the **functional layer** — tab bars, sidebars,
  navigation, transient controls — floating above content. "Don't use
  Liquid Glass in the content layer." The content layer uses the four
  standard materials (ultra-thin, thin, regular, thick). The theme's
  `liquidGlass.layer` records `"functional"`.
- **Use sparingly:** system components pick it up automatically;
  custom glass effects go only on the most important functional
  elements. Never glass on glass.
- **Geometry:** concentric corner radii (nested elements share a
  centre so radii step down toward the hardware curves), capsule
  controls, tab bar as an inset floating capsule. Recorded as
  `concentricRadii: true`; no radius number is published, so none is
  minted — the layout's radii govern.
- **Colour on glass:** apply colour sparingly; reserve it for primary
  actions (the system tints prominent buttons with the app accent)
  and status indicators. Symbols/text on glass are monochromatic by
  default, darkening over light content and lightening over dark.
  Vibrant colours on materials keep contrast without fixed values.
- **Accessibility:** honour Reduce Transparency / Increase Contrast;
  never place critical text directly on unmodified glass. (The
  2026 point releases reduced default transparency and added a
  user-facing opacity setting — the theme's blur/overlay values are
  the Ktheme rendering of the material, not a claim about a system
  default.)

## Effects — carried in the effects system

The theme files' `effects` block (consumed by
`src/exporters/web/exportEffectVars.ts` as `--ktheme-effect-*` vars):

- `blur.radius: 20` — the glass backdrop blur. **Ktheme rendering
  choice:** Apple publishes no blur radius for Liquid Glass; 20 sits
  above the aero/aurora glass values (12/14) to read as glass rather
  than frost, and is labelled as a choice here, not a sourced value.
- `overlays` — white `#FFFFFF` at 0.25, `screen` blend: the specular
  edge highlight / rim light the material shows at its edges.
  (Ktheme rendering choice, same mechanism as aurora's screen overlay.)
- `shadows` — minimal (elevation 1, blur 2, `#00000022`), as in the
  M3 pair: depth in Liquid Glass comes from the material and the
  container ladder, not drop shadows.
- `metallic` — disabled (`enabled: false`, intensity 0). Liquid Glass
  is not a metal; the block is present only so the exporter emits the
  same var shape as every other theme.
- `liquidGlass` — the material parameters in the theme itself:
  `variant: "regular"`, `clearDimmingOpacity: 0.35` (HIG),
  `layer: "functional"` (HIG), `specularEdge: true`,
  `concentricRadii: true` (HIG).

## Typography — SF Pro

From the HIG Typography page (read 2026-11-29): SF Pro is the system
font in iOS/iPadOS/macOS/tvOS/visionOS; iOS default 17 pt, minimum
11 pt; "avoid light font weights — prefer Regular, Medium, Semibold,
or Bold". The theme maps the four Ktheme sizes onto the iOS text
styles: small 12 (Caption 1), medium 15 (Subheadline), large 17
(Body), xlarge 22 (Title 2). `lineHeight: 1.29` is the Body 17/22
ratio; `letterSpacing: 0` because the system font adjusts tracking
dynamically at every point size (per the HIG). The `light: 300`
weight is the ramp's available weight, not a recommendation to use
it — the HIG's avoid-light-weights guidance stands.

## Layout pairing

Pairs with the `modern_glass` layout — the frosted-glass layout that
already exists in linkpoint-design (React `layouts.js` and vanilla
`docs/modern_glass.js`: TABS nav, deep curvature, glowing borders,
fluid backdrop blur). **Known gap, queued as a follow-up:** that
layout still leads with Nunito Sans (`"Nunito Sans",sans-serif`),
not the SF Pro stack this theme carries — the layout's font is a
downstream drift to fix, not something this root mint can settle.

## PALETTES entries (K9 semantics)

`liquid_glass` (light, `light: true`) and `liquid_glass_dark` in
`packages/tokens/scripts/build-tokens.mjs`: bg/surf/surf2/ink/ink2
from background/surface/surfaceVariant/onSurface/onSurfaceVariant;
pri/onpri/priC/onpriC from the primary family; sec/onsec from
secondary; sec2/info from tertiary; bdg tracks secondary (onbdg its
on-colour); ok tracks primary; err is error; warn is the vivid amber
`#F59E0B` for both (the K9/K10/K11 settled PALETTES-only warn,
distinct from the blue primary in either scheme); scene gradients
from each scheme's own values (light: sky `#E4EEFE`/`#C7DBFC`,
ground `#F2F2F7`/`#E5E5EA`; dark: sky `#002C4C`/`#000000`, ground
`#2C2C2E`/`#000000`).

## Deliberately not adopted

- **M3 `fixed` roles / `surfaceTint`:** Apple publishes no fixed-role
  set and no surface tint; the mint omits them rather than inventing
  values. The theme carries 35 roles, not M3's 48.
- **`clear` as the default variant:** `regular` is the system default
  and the legible one; `clear` is a special case for media
  backgrounds, recorded with its 35% dimming rule.
- **Glass in the content layer:** forbidden by the HIG; the theme's
  surfaces stay the standard-material greys, and only the functional
  layer gets the glass treatment.
- **Hard-coded system colours as permanent truth:** the HIG warns
  documented values "may fluctuate from release to release" — the
  theme pins the June 9, 2025 published values and records the date
  here, so a future HIG revision is a re-verification, not a surprise.
- **visionOS `glass`:** visionOS windows use an unmodifiable
  system-defined glass material; it is not a mintable theme and is
  out of scope.
- **iOS 27 reduced-transparency default:** announced at WWDC 2026
  (June) as shipping fall 2026; the HIG pages read for this mint do
  not publish a numeric replacement default, so no value is minted
  for it.

## Validation (2026-11-29, queue K12)

- k7 audit: 141 files / 1692 on\*/base pairs, **0 failures**; drift 0;
  runtime-only still the 5 documented in
  `docs/runtime-only-themes.md`.
- The two new themes clear WCAG AA 4.5:1 on all 12 on\*/base pairs —
  light worst 4.56:1 (onError/error), dark worst 5.04:1
  (onErrorContainer/errorContainer). Status-as-text on background:
  light worst 4.56:1, dark worst 5.98:1 (floor 3.0:1) — and both
  schemes also clear 4.0:1 for status text on surfaceVariant, above
  the K7 advisory bar.
- PALETTES WCAG: 259 pairs across 37 palettes, only the pre-existing
  `lcars_blue` onpriC/priC 4.46:1 (queue X1, mockup-only).
- `node --check` on the build script; JSON parse + theme-schema
  0 errors on both files; `layouts.v1.json` still schema-valid.
- jest 292/292, schema-cli 6/6. Second token build after the fix
  re-syncs 0 files (idempotent). Dist purely additive: 37 palettes,
  34 themes, 46 new `--ktheme-liquid_glass*-` /
  `--ktheme-liquid_glass_dark-*` CSS vars; README catalog count
  32 → 34.
