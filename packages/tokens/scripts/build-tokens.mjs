import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";
import { deepStrictEqual } from "node:assert";
import { exportTypographyVars } from "../../../src/exporters/web/exportTypographyVars.ts";

// Ktheme tokens build — generates packages/tokens/dist from the canonical
// themes in themes/examples/ plus the PALETTES table below.
//
// K8 decision (2026-11-28): dist/ stays TRACKED. The .gitignore explicitly
// un-ignores it, package.json main/exports point into dist, and tests read
// dist/tokens.css + dist/tokens.json directly — consumers use the committed
// build output without running a build. Re-sync after any canonical theme
// change with: node packages/tokens/scripts/build-tokens.mjs
// The sync steps below only rewrite a libs theme copy when its parsed
// content actually differs, so a build never churns files over key order
// (the libs copies are serialised with a different key order than the
// canonical files; the values are what matter).
//
// Role semantics (settled queue K9, 2026-11-28) — PALETTES is an alias
// table over the canonical themes in themes/examples/. Uniform aliases: bg=background,
// surf=surface, surf2=surfaceVariant, ink=onSurface, ink2=onSurfaceVariant,
// pri=primary, onpri=onPrimary, priC=primaryContainer,
// onpriC=onPrimaryContainer, sec=secondary, onsec=onSecondary,
// sec2=tertiary, outv=outlineVariant, err=error. Semantic roles follow
// the PALETTES role they tracked at audit time: bdg pairs with its target
// (secondary/tertiary/primary) and onbdg takes that role's on-colour;
// ok tracks the theme's positive accent (primary or secondary — calm,
// nouveau and paper carry an independent green instead); info tracks
// sec2/tertiary (crimson/paper track ink2). warn is PALETTES-only, a warm
// amber per theme (metro-zune keeps mango #F0A30A — the study's "amber
// survives only as the semantic warning colour"; since K20 the primary
// #F09609 sits in the same amber family, so warn is distinct from the
// accent only by role — see the study doc); sky1/sky2/gnd/gnd2 are
// PALETTES-only scene gradients with no canonical source. Queue K18
// (2026-11-30, Joe's X1 ruling "mint them") minted lcars_blue and
// metro_magenta as canonical themes (themes/examples/lcars-blue.json,
// metro-magenta.json); the mockup-only note that stood here is gone, and
// lcars_blue primaryContainer moved #3366CC -> #3164CA so its
// onPrimaryContainer pair clears WCAG AA (4.46:1 -> 4.59:1 — the smallest
// honest adjustment; the ink #F0E6FF is untouched).
// (2026-11-28): warn is a vivid amber #F59E0B for both (distinct from
// cobalt's sky-blue primary and gold's muted metallic-gold primary);
// cobalt's scene gradient follows its metallic cobalt blues, gold's
// mirrors navy-gold's navy scene values. Queue K13 (2026-11-29) promoted
// four runtime-only themes to canonical — lcars-tng (study's canonical
// TNG palette), metro-cyan (studied Metro variant), stargate-atlantis and
// stargate-sg1 (full Ktheme-designed themes) — each with a PALETTES entry
// under the K9 semantics; warn is a warm amber per theme (lcars-tng
// #FFC46B like lcars, metro-cyan #F0A30A like the other Metro entries,
// both Stargate themes #F59E0B), scene gradients derived from each
// theme's own field tones. Queue K11 (2026-11-29) minted the Material
// Design 3 baseline pair from the published Google design tokens v0.192
// (seed #6750A4) — material-design (light) and material-design-dark —
// each with a PALETTES entry under the K9 semantics; warn is the vivid
// amber #F59E0B for both, ok tracks primary, bdg tracks secondary,
// info tracks tertiary, scene gradients from each scheme's own tonal
// ladder (light: primaryContainer/tone-80 + surfaceContainerHighest/Dim;
// dark: primaryContainer/onPrimary + surfaceContainer/background).
// Queue K20 (2026-11-30, Joe's X3 ruling "align to published value")
// promoted metro-zune to canonical and aligned its accent to the
// published WP7 Metro orange #F09609 (WP7 Guide p. 62); onPrimary went
// #FFFFFF -> #000000 (white on #F09609 is 2.31:1) and primaryContainer /
// inversePrimary to #9F6306 (the minted file's own x0.66 darkening of
// the accent — white on it is 4.93:1, so inversePrimary still clears
// AA on the white inverseSurface). Warn stays mango #F0A30A: it now
// sits in the same amber family as the primary — distinct only by
// role — recorded in docs/metro-zune-study.md. Cleverferret-gold,
// firestorm, linkpoint-default and sl-classic stay runtime-only as
// app-specific Linkpoint built-ins — see docs/runtime-only-themes.md. The `metro`
// entry's display name was corrected to "Windows Phone Metro" (it tracks
// windows-phone-metro.json; the real Metro Cyan entry is `metro_cyan`).
// Do NOT hand-edit dist to paper
// over drift — re-sync the table, rebuild, and re-verify WCAG on the
// on*/base pairs.

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packageDir = path.resolve(__dirname, "..");
const kthemeRoot = path.resolve(packageDir, "../..");
const distDir = path.resolve(packageDir, "dist");
const jsonDistDir = path.resolve(distDir, "json");
const runtimeThemesDir = path.resolve(
  kthemeRoot,
  "libs/ktheme-runtime/src/main/resources/themes",
);
const coreThemesDir = path.resolve(
  kthemeRoot,
  "libs/ktheme-core/src/main/resources/themes/examples",
);
const swiftThemesDir = path.resolve(
  kthemeRoot,
  "libs/ktheme-swift/Sources/Ktheme/Resources/themes",
);

if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });
if (!fs.existsSync(jsonDistDir)) fs.mkdirSync(jsonDistDir, { recursive: true });

// helper for mkPal
const mkPal = (name, c, note, light) => ({ name, note, light: !!light, c });

// 1. PALETTES definition
const SPATIAL_TOKENS = {
  touchTargetMinMobile: "44px",
  touchTargetMinDesktop: "24px",
  touchPaddingCompact: "4px",
  touchPaddingCoarse: "10px",
};

const PALETTES = {
  ink: mkPal(
    "Ink Terminal",
    {
      bg: "#0A1112",
      surf: "#101A1C",
      surf2: "#1B2A2D",
      ink: "#D7F5E6",
      ink2: "#A7C8BC",
      pri: "#6CFF9A",
      onpri: "#03240F",
      priC: "#1F6640",
      onpriC: "#D7FFE4",
      sec: "#536373",
      onsec: "#EAF3FF",
      sec2: "#8AD0B0",
      bdg: "#8AD0B0",
      onbdg: "#0E3021",
      info: "#8AD0B0",
      outv: "#365047",
      ok: "#6CFF9A",
      err: "#CF6679",
      warn: "#FFC98A",
      sky1: "#1c4a5c",
      sky2: "#12333a",
      gnd: "#10241d",
      gnd2: "#0a1112",
    },
    "ink-terminal-modern, phosphor green on near-black",
  ),
  lcars: mkPal(
    "LCARS Amber",
    {
      bg: "#000000",
      surf: "#1C132A",
      surf2: "#3D1F5C",
      ink: "#F3E9FF",
      ink2: "#D0B3E6",
      pri: "#FF9900",
      onpri: "#1B0E24",
      priC: "#CC7A2B",
      onpriC: "#3D1F00",
      sec: "#CC6699",
      onsec: "#2B1224",
      sec2: "#CC99CC",
      bdg: "#CC6699",
      onbdg: "#2B1224",
      info: "#CC99CC",
      outv: "#4D2F5C",
      ok: "#FF9900",
      err: "#FF0000",
      warn: "#FFC46B",
      sky1: "#3D1F5C",
      sky2: "#241338",
      gnd: "#1C132A",
      gnd2: "#120C1C",
    },
    "lcars, amber + mauve + lilac on black",
  ),
  lcars_blue: mkPal(
    "LCARS Okuda Blue",
    {
      bg: "#0C0814",
      surf: "#161024",
      surf2: "#281E3D",
      ink: "#F0E6FF",
      ink2: "#C5B5E6",
      pri: "#5599FF",
      onpri: "#0C0814",
      priC: "#3164CA",
      onpriC: "#F0E6FF",
      sec: "#CC99FF",
      onsec: "#0C0814",
      sec2: "#FF9900",
      bdg: "#5599FF",
      onbdg: "#0C0814",
      info: "#CC99FF",
      outv: "#3D305C",
      ok: "#5599FF",
      err: "#FF4444",
      warn: "#FF9900",
      sky1: "#24305C",
      sky2: "#121838",
      gnd: "#181228",
      gnd2: "#0C0814",
    },
    "lcars-blue, Okuda ice blue + pale purple + gold on dark aubergine (queue K18)",
  ),
  lcars_tng: mkPal(
    "LCARS — TNG",
    {
      bg: "#000000",
      surf: "#000000",
      surf2: "#1F1F3D",
      ink: "#FFCC99",
      ink2: "#FFCC99",
      pri: "#FF9900",
      onpri: "#000000",
      priC: "#FFCC99",
      onpriC: "#000000",
      sec: "#CC99CC",
      onsec: "#000000",
      sec2: "#CC6699",
      bdg: "#CC99CC",
      onbdg: "#000000",
      info: "#CC6699",
      outv: "#CC99CC",
      ok: "#FF9900",
      err: "#FF0000",
      warn: "#FFC46B",
      sky1: "#333366",
      sky2: "#1F1F3D",
      gnd: "#1a1a33",
      gnd2: "#000000",
    },
    "lcars-tng, canonical TNG Okuda palette on pure black (queue K13)",
  ),
  metro: mkPal(
    "Windows Phone Metro",
    {
      bg: "#000000",
      surf: "#0F0F0F",
      surf2: "#1F1F1F",
      ink: "#F0F8FF",
      ink2: "#B8CAD6",
      pri: "#00AEEF",
      onpri: "#00151F",
      priC: "#0078D7",
      onpriC: "#000508",
      sec: "#9DB2C4",
      onsec: "#001A33",
      sec2: "#4DC3F5",
      bdg: "#9DB2C4",
      onbdg: "#001A33",
      info: "#00AEEF",
      outv: "#4D5A66",
      ok: "#00AEEF",
      err: "#CF6679",
      warn: "#FFC300",
      sky1: "#0a3a63",
      sky2: "#04263f",
      gnd: "#062033",
      gnd2: "#001a33",
    },
    "windows-phone-metro, flat cyan on black",
  ),
  metro_zune: mkPal(
    "Metro Zune Orange",
    {
      bg: "#000000",
      surf: "#000000",
      surf2: "#242424",
      ink: "#FFFFFF",
      ink2: "#CCCCCC",
      pri: "#F09609",
      onpri: "#000000",
      priC: "#9F6306",
      onpriC: "#FFFFFF",
      sec: "#CCCCCC",
      onsec: "#000000",
      sec2: "#999999",
      bdg: "#F09609",
      onbdg: "#000000",
      info: "#CCCCCC",
      outv: "#333333",
      ok: "#F09609",
      err: "#E81123",
      warn: "#F0A30A",
      sky1: "#3a1a10",
      sky2: "#24120b",
      gnd: "#201510",
      gnd2: "#181818",
    },
    "metro-zune, published WP7 Metro orange on black with neutral greys (queue K20)",
  ),
  metro_magenta: mkPal(
    "Metro Magenta",
    {
      bg: "#000000",
      surf: "#141414",
      surf2: "#282828",
      ink: "#FFFFFF",
      ink2: "#B3B3B3",
      pri: "#E0115F",
      onpri: "#FFFFFF",
      priC: "#A00040",
      onpriC: "#FFFFFF",
      sec: "#D80073",
      onsec: "#FFFFFF",
      sec2: "#E0115F",
      bdg: "#E0115F",
      onbdg: "#FFFFFF",
      info: "#E0115F",
      outv: "#404040",
      ok: "#E0115F",
      err: "#FF3366",
      warn: "#F0A30A",
      sky1: "#3a081a",
      sky2: "#1f040e",
      gnd: "#1a050d",
      gnd2: "#000000",
    },
    "metro-magenta, Windows Phone magenta on pitch black (queue K18)",
  ),
  metro_cyan: mkPal(
    "Metro Cyan",
    {
      bg: "#000000",
      surf: "#0F0F0F",
      surf2: "#3D4854",
      ink: "#F0F8FF",
      ink2: "#B8CAD6",
      pri: "#00AEEF",
      onpri: "#001A33",
      priC: "#0078D7",
      onpriC: "#000508",
      sec: "#2D89EF",
      onsec: "#001A33",
      sec2: "#00CC6A",
      bdg: "#2D89EF",
      onbdg: "#001A33",
      info: "#00CC6A",
      outv: "#222222",
      ok: "#00AEEF",
      err: "#F13B4A",
      warn: "#F0A30A",
      sky1: "#0f3a5c",
      sky2: "#081f33",
      gnd: "#0d1a26",
      gnd2: "#000000",
    },
    "metro-cyan, vivid cyan tiles on black (queue K13)",
  ),
  material_design: mkPal(
    "Material Design 3",
    {
      bg: "#FEF7FF",
      surf: "#FEF7FF",
      surf2: "#E7E0EC",
      ink: "#1D1B20",
      ink2: "#49454F",
      pri: "#6750A4",
      onpri: "#FFFFFF",
      priC: "#EADDFF",
      onpriC: "#21005D",
      sec: "#625B71",
      onsec: "#FFFFFF",
      sec2: "#7D5260",
      bdg: "#625B71",
      onbdg: "#FFFFFF",
      info: "#7D5260",
      outv: "#CAC4D0",
      ok: "#6750A4",
      err: "#B3261E",
      warn: "#F59E0B",
      sky1: "#EADDFF",
      sky2: "#D0BCFF",
      gnd: "#E6E0E9",
      gnd2: "#DED8E1",
    },
    "material-design, M3 baseline light scheme, seed #6750A4 (queue K11)",
    true,
  ),
  material_design_dark: mkPal(
    "Material Design 3 Dark",
    {
      bg: "#141218",
      surf: "#141218",
      surf2: "#49454F",
      ink: "#E6E0E9",
      ink2: "#CAC4D0",
      pri: "#D0BCFF",
      onpri: "#381E72",
      priC: "#4F378B",
      onpriC: "#EADDFF",
      sec: "#CCC2DC",
      onsec: "#332D41",
      sec2: "#EFB8C8",
      bdg: "#CCC2DC",
      onbdg: "#332D41",
      info: "#EFB8C8",
      outv: "#49454F",
      ok: "#D0BCFF",
      err: "#F2B8B5",
      warn: "#F59E0B",
      sky1: "#4F378B",
      sky2: "#381E72",
      gnd: "#211F26",
      gnd2: "#141218",
    },
    "material-design-dark, M3 baseline dark scheme, seed #6750A4 (queue K11)",
  ),
  liquid_glass: mkPal(
    "Liquid Glass",
    {
      bg: "#FFFFFF",
      surf: "#FFFFFF",
      surf2: "#F2F2F7",
      ink: "#000000",
      ink2: "#3C3C43",
      pri: "#1E6EF4",
      onpri: "#FFFFFF",
      priC: "#E4EEFE",
      onpriC: "#092149",
      sec: "#564ADE",
      onsec: "#FFFFFF",
      sec2: "#008198",
      bdg: "#564ADE",
      onbdg: "#FFFFFF",
      info: "#008198",
      outv: "#C7C7CC",
      ok: "#1E6EF4",
      err: "#E9152D",
      warn: "#F59E0B",
      sky1: "#E4EEFE",
      sky2: "#C7DBFC",
      gnd: "#F2F2F7",
      gnd2: "#E5E5EA",
    },
    "liquid-glass, Apple Liquid Glass light, HIG system colours (queue K12)",
    true,
  ),
  liquid_glass_dark: mkPal(
    "Liquid Glass Dark",
    {
      bg: "#000000",
      surf: "#000000",
      surf2: "#1C1C1E",
      ink: "#FFFFFF",
      ink2: "#EBEBF5",
      pri: "#0091FF",
      onpri: "#000000",
      priC: "#002C4C",
      onpriC: "#5CB8FF",
      sec: "#6D7CFF",
      onsec: "#000000",
      sec2: "#00D2E0",
      bdg: "#6D7CFF",
      onbdg: "#000000",
      info: "#00D2E0",
      outv: "#2C2C2E",
      ok: "#0091FF",
      err: "#FF4245",
      warn: "#F59E0B",
      sky1: "#002C4C",
      sky2: "#000000",
      gnd: "#2C2C2E",
      gnd2: "#000000",
    },
    "liquid-glass-dark, Apple Liquid Glass dark, HIG system colours (queue K12)",
  ),
  aero: mkPal(
    "Frutiger Aero",
    {
      bg: "#EAF7FF",
      surf: "#F7FCFF",
      surf2: "#DDF1FF",
      ink: "#173A52",
      ink2: "#34566E",
      pri: "#1895CF",
      onpri: "#000000",
      priC: "#A9E6FF",
      onpriC: "#00314D",
      sec: "#3F9D44",
      onsec: "#06290B",
      sec2: "#1D8BFF",
      bdg: "#1D8BFF",
      onbdg: "#0B2543",
      info: "#1D8BFF",
      outv: "#A9C7DA",
      ok: "#1D8BFF",
      err: "#BA1A1A",
      warn: "#8A5A00",
      sky1: "#BEEBFF",
      sky2: "#DAF0FF",
      gnd: "#79D87E",
      gnd2: "#3f8f57",
    },
    "frutiger-aero, sky and nature, light-first",
    true,
  ),
  navy: mkPal(
    "Navy Gold",
    {
      bg: "#0A1630",
      surf: "#1A2645",
      surf2: "#2A3655",
      ink: "#E8E3D8",
      ink2: "#C9C4B9",
      pri: "#D4AF37",
      onpri: "#0A1630",
      priC: "#856D34",
      onpriC: "#FFF8DC",
      sec: "#4A90E2",
      onsec: "#262626",
      sec2: "#9C8970",
      bdg: "#4A90E2",
      onbdg: "#262626",
      info: "#4A90E2",
      outv: "#44483E",
      ok: "#D4AF37",
      err: "#CF6679",
      warn: "#E0B84C",
      sky1: "#16305c",
      sky2: "#0e1f3f",
      gnd: "#141f38",
      gnd2: "#0a1630",
    },
    "navy-gold, metallic gold on navy",
  ),
  cobalt: mkPal(
    "Linkpoint Cobalt",
    {
      bg: "#030712",
      surf: "#111827",
      surf2: "#1F2937",
      ink: "#F9FAFB",
      ink2: "#9CA3AF",
      pri: "#38BDF8",
      onpri: "#030712",
      priC: "#0369A1",
      onpriC: "#E0F2FE",
      sec: "#818CF8",
      onsec: "#030712",
      sec2: "#F43F5E",
      bdg: "#818CF8",
      onbdg: "#030712",
      info: "#F43F5E",
      outv: "#1F2937",
      ok: "#38BDF8",
      err: "#EF4444",
      warn: "#F59E0B",
      sky1: "#123a6b",
      sky2: "#0a2038",
      gnd: "#0e1626",
      gnd2: "#030712",
    },
    "linkpoint-cobalt, deep cobalt blue metallic on near-black",
  ),
  gold: mkPal(
    "Linkpoint Gold",
    {
      bg: "#0A0D14",
      surf: "#141722",
      surf2: "#1F293D",
      ink: "#F3F4F6",
      ink2: "#9CA3AF",
      pri: "#D4AF37",
      onpri: "#0A0D14",
      priC: "#856D34",
      onpriC: "#FFF8DC",
      sec: "#818CF8",
      onsec: "#0A0D14",
      sec2: "#38BDF8",
      bdg: "#818CF8",
      onbdg: "#0A0D14",
      info: "#38BDF8",
      outv: "#1F293D",
      ok: "#D4AF37",
      err: "#EF4444",
      warn: "#F59E0B",
      sky1: "#16305c",
      sky2: "#0e1f3f",
      gnd: "#121a2e",
      gnd2: "#0A0D14",
    },
    "linkpoint-gold, metallic gold on deep navy obsidian",
  ),
  paper: mkPal(
    "Paper & Ink",
    {
      bg: "#F0F0EB",
      surf: "#FAF9F6",
      surf2: "#EBEAE4",
      ink: "#2C2C2C",
      ink2: "#454545",
      pri: "#2C2C2C",
      onpri: "#FAF9F6",
      priC: "#454545",
      onpriC: "#FAF9F6",
      sec: "#595959",
      onsec: "#FAF9F6",
      sec2: "#6B6B6B",
      bdg: "#2C2C2C",
      onbdg: "#FAF9F6",
      info: "#454545",
      outv: "#C9C9C9",
      ok: "#2C6B3F",
      err: "#BA1A1A",
      warn: "#8A5A00",
      sky1: "#d9d9d2",
      sky2: "#eceae3",
      gnd: "#cfcec6",
      gnd2: "#bfbeb6",
    },
    "paper-ink, hueless, maximum legibility",
    true,
  ),
  deco: mkPal(
    "Art Deco",
    {
      bg: "#0B0A0A",
      surf: "#141314",
      surf2: "#232124",
      ink: "#F3E8D0",
      ink2: "#C9BDA2",
      pri: "#D4AF37",
      onpri: "#1A1405",
      priC: "#8F7121",
      onpriC: "#FFFEF9",
      sec: "#F4E7CF",
      onsec: "#221A0A",
      sec2: "#5E5E6A",
      bdg: "#5E5E6A",
      onbdg: "#F6EAD1",
      info: "#5E5E6A",
      outv: "#4B4332",
      ok: "#D4AF37",
      err: "#FFB4AB",
      warn: "#E0B84C",
      sky1: "#1d1a14",
      sky2: "#12100c",
      gnd: "#191712",
      gnd2: "#0b0a0a",
    },
    "art-deco, gold hairlines on ivory-black",
  ),
  noir: mkPal(
    "Neo-Noir Neon",
    {
      bg: "#090A10",
      surf: "#111420",
      surf2: "#1C2130",
      ink: "#E7EAF7",
      ink2: "#B9C0D8",
      pri: "#aa43ff",
      onpri: "#090A10",
      priC: "#4B1D73",
      onpriC: "#E7CBFF",
      sec: "#00D1FF",
      onsec: "#00222B",
      sec2: "#FF3D9E",
      bdg: "#00D1FF",
      onbdg: "#00222B",
      info: "#00D1FF",
      outv: "#363D52",
      ok: "#00D1FF",
      err: "#FF6B6B",
      warn: "#FF3D9E",
      sky1: "#2a1140",
      sky2: "#12132a",
      gnd: "#141827",
      gnd2: "#090a10",
    },
    "neo-noir-neon, violet and cyan glow",
  ),
  emerald: mkPal(
    "Emerald Silver",
    {
      bg: "#0D3B2E",
      surf: "#1A5544",
      surf2: "#2A6554",
      ink: "#E8F5E8",
      ink2: "#C9E4D9",
      pri: "#C0C0C0",
      onpri: "#0D3B2E",
      priC: "#505050",
      onpriC: "#F5F5F5",
      sec: "#50C878",
      onsec: "#444444",
      sec2: "#8BA888",
      bdg: "#50C878",
      onbdg: "#444444",
      info: "#50C878",
      outv: "#3E4E44",
      ok: "#50C878",
      err: "#D98494",
      warn: "#E0B84C",
      sky1: "#14584a",
      sky2: "#0d3b2e",
      gnd: "#123f33",
      gnd2: "#0a2e24",
    },
    "emerald-silver, silver on deep emerald",
  ),
  amber: mkPal(
    "Midnight Amber",
    {
      bg: "#0C1824",
      surf: "#15202E",
      surf2: "#253447",
      ink: "#E8EEF5",
      ink2: "#B8C5D6",
      pri: "#FFBF00",
      onpri: "#0C1824",
      priC: "#CC9900",
      onpriC: "#473500",
      sec: "#D4A76A",
      onsec: "#0C1824",
      sec2: "#D4A76A",
      bdg: "#D4A76A",
      onbdg: "#0C1824",
      info: "#D4A76A",
      outv: "#3D4854",
      ok: "#FFBF00",
      err: "#CF6679",
      warn: "#FFBF00",
      sky1: "#16324a",
      sky2: "#0c1824",
      gnd: "#132234",
      gnd2: "#0c1824",
    },
    "midnight-amber, amber on midnight blue",
  ),
  crimson: mkPal(
    "Obsidian Crimson",
    {
      bg: "#0A0A0A",
      surf: "#141414",
      surf2: "#2D2D2D",
      ink: "#F5F5F5",
      ink2: "#D0D0D0",
      pri: "#DC143C",
      onpri: "#F5F5F5",
      priC: "#B00F30",
      onpriC: "#F7C2CD",
      sec: "#A8505A",
      onsec: "#F5F5F5",
      sec2: "#A8505A",
      bdg: "#A8505A",
      onbdg: "#F5F5F5",
      info: "#D0D0D0",
      outv: "#3D3D3D",
      ok: "#DC143C",
      err: "#FF6B6B",
      warn: "#DC143C",
      sky1: "#241014",
      sky2: "#12100f",
      gnd: "#1a1414",
      gnd2: "#0a0a0a",
    },
    "obsidian-crimson, crimson on obsidian",
  ),
  nouveau: mkPal(
    "Art Nouveau",
    {
      bg: "#F6F0E6",
      surf: "#FFF8EE",
      surf2: "#E7D8C7",
      ink: "#2C2218",
      ink2: "#584638",
      pri: "#7B5737",
      onpri: "#FFF7EE",
      priC: "#D9C2A9",
      onpriC: "#352214",
      sec: "#71915D",
      onsec: "#0D2500",
      sec2: "#C3764B",
      bdg: "#71915D",
      onbdg: "#0D2500",
      info: "#C3764B",
      outv: "#CBB8A5",
      ok: "#6B8F57",
      err: "#BA1A1A",
      warn: "#C3764B",
      sky1: "#c4af99",
      sky2: "#fbf4ea",
      gnd: "#fcf6ec",
      gnd2: "#F6F0E6",
    },
    "art-nouveau, organic curves, botanical accents, and decorative linework with a warm natural palette",
    true,
  ),
  aurora: mkPal(
    "Aurora Glass Night",
    {
      bg: "#0A1224",
      surf: "#101C33",
      surf2: "#1D2B4A",
      ink: "#E7F0FF",
      ink2: "#B5C7E9",
      pri: "#6DE8FF",
      onpri: "#03212A",
      priC: "#2A6F85",
      onpriC: "#D6F7FF",
      sec: "#8C7CFF",
      onsec: "#1A133C",
      sec2: "#7CFFD8",
      bdg: "#8C7CFF",
      onbdg: "#1A133C",
      info: "#7CFFD8",
      outv: "#334364",
      ok: "#8C7CFF",
      err: "#CF6679",
      warn: "#7CFFD8",
      sky1: "#2b4d6b",
      sky2: "#0d172c",
      gnd: "#0e192f",
      gnd2: "#0A1224",
    },
    "aurora-glass-night, night-first glass aesthetic with aurora accents and disciplined blur",
  ),
  burgundy: mkPal(
    "Burgundy Rose Gold",
    {
      bg: "#2D0F1A",
      surf: "#3D1525",
      surf2: "#5C2A3D",
      ink: "#FFE6ED",
      ink2: "#E6C0CC",
      pri: "#B76E79",
      onpri: "#2D0F1A",
      priC: "#93575F",
      onpriC: "#F4E5E7",
      sec: "#8C5869",
      onsec: "#FFE6ED",
      sec2: "#C99BA5",
      bdg: "#8C5869",
      onbdg: "#FFE6ED",
      info: "#C99BA5",
      outv: "#6D3F4D",
      ok: "#8C5869",
      err: "#FFB4AB",
      warn: "#C99BA5",
      sky1: "#6c3648",
      sky2: "#351220",
      gnd: "#381322",
      gnd2: "#2D0F1A",
    },
    "burgundy-rose-gold, rich burgundy with elegant rose gold metallic accents",
  ),
  calm: mkPal(
    "Calm Clinical",
    {
      bg: "#F5FAFD",
      surf: "#FFFFFF",
      surf2: "#E5EEF4",
      ink: "#1F394B",
      ink2: "#445F72",
      pri: "#38779e",
      onpri: "#F5FAFD",
      priC: "#C4DFF2",
      onpriC: "#17374D",
      sec: "#4B9D75",
      onsec: "#062A1C",
      sec2: "#7292AC",
      bdg: "#4B9D75",
      onbdg: "#062A1C",
      info: "#7292AC",
      outv: "#B5C8D5",
      ok: "#4DAA7C",
      err: "#BA1A1A",
      warn: "#7292AC",
      sky1: "#aecadb",
      sky2: "#fafdfe",
      gnd: "#fcfefe",
      gnd2: "#F5FAFD",
    },
    "calm-clinical, low-stress healthcare/admin palette with clear status readability",
    true,
  ),
  charcoal: mkPal(
    "Charcoal Champagne",
    {
      bg: "#1F1F1F",
      surf: "#2A2A2A",
      surf2: "#3D3D3D",
      ink: "#F5F5F5",
      ink2: "#D0D0D0",
      pri: "#F7E7CE",
      onpri: "#1F1F1F",
      priC: "#C5B8A5",
      onpriC: "#6A4000",
      sec: "#6B6B6B",
      onsec: "#F5F5F5",
      sec2: "#D4C4A8",
      bdg: "#6B6B6B",
      onbdg: "#F5F5F5",
      info: "#D4C4A8",
      outv: "#4D4D4D",
      ok: "#6B6B6B",
      err: "#CF6679",
      warn: "#D4C4A8",
      sky1: "#5e5c57",
      sky2: "#252525",
      gnd: "#272727",
      gnd2: "#1F1F1F",
    },
    "charcoal-champagne, sophisticated charcoal gray with warm champagne accents",
  ),
  deep: mkPal(
    "Deep Purple Platinum",
    {
      bg: "#1A0F2E",
      surf: "#24153D",
      surf2: "#3D2A5C",
      ink: "#F0EBFF",
      ink2: "#D0C0E6",
      pri: "#E5E4E2",
      onpri: "#1A0F2E",
      priC: "#B8B7B5",
      onpriC: "#4D473B",
      sec: "#6F5B92",
      onsec: "#F0EBFF",
      sec2: "#C8BFE0",
      bdg: "#6F5B92",
      onbdg: "#F0EBFF",
      info: "#C8BFE0",
      outv: "#4D3F6D",
      ok: "#6F5B92",
      err: "#CF6679",
      warn: "#C8BFE0",
      sky1: "#5b4b74",
      sky2: "#1f1236",
      gnd: "#211339",
      gnd2: "#1A0F2E",
    },
    "deep-purple-platinum, deep purple background with luxurious platinum metallic accents",
  ),
  forest: mkPal(
    "Forest Copper",
    {
      bg: "#0D1F0D",
      surf: "#152915",
      surf2: "#2A4D2A",
      ink: "#E8F5E8",
      ink2: "#B8D9B8",
      pri: "#B87333",
      onpri: "#0D1E0D",
      priC: "#935E29",
      onpriC: "#F7EADF",
      sec: "#4E724E",
      onsec: "#E8F5E8",
      sec2: "#8FA886",
      bdg: "#4E724E",
      onbdg: "#E8F5E8",
      info: "#8FA886",
      outv: "#3D5A3D",
      ok: "#4E724E",
      err: "#CF6679",
      warn: "#8FA886",
      sky1: "#44542c",
      sky2: "#112411",
      gnd: "#132613",
      gnd2: "#0D1F0D",
    },
    "forest-copper, deep forest green with warm copper metallic accents",
  ),
  rose: mkPal(
    "Rose Gold",
    {
      bg: "#3D1F2B",
      surf: "#4D2F3B",
      surf2: "#5D3F4B",
      ink: "#F5E5E8",
      ink2: "#E5D5D8",
      pri: "#c1818b",
      onpri: "#3D1F2B",
      priC: "#7D4A52",
      onpriC: "#F5D5D8",
      sec: "#D4A5A5",
      onsec: "#442929",
      sec2: "#C9A9A9",
      bdg: "#D4A5A5",
      onbdg: "#442929",
      info: "#C9A9A9",
      outv: "#4E3A3E",
      ok: "#D4A5A5",
      err: "#FFB4AB",
      warn: "#C9A9A9",
      sky1: "#6d4753",
      sky2: "#452733",
      gnd: "#482a36",
      gnd2: "#3D1F2B",
    },
    "rose-gold, warm and elegant rose gold with burgundy undertones",
  ),
  royalb: mkPal(
    "Royal Bronze",
    {
      bg: "#1A0A30",
      surf: "#220D40",
      surf2: "#3D1F5C",
      ink: "#F0E6FF",
      ink2: "#D0B3E6",
      pri: "#CD7F32",
      onpri: "#1A0A30",
      priC: "#A86428",
      onpriC: "#FEFDFC",
      sec: "#705893",
      onsec: "#F0E6FF",
      sec2: "#9B7A5F",
      bdg: "#705893",
      onbdg: "#F0E6FF",
      info: "#9B7A5F",
      outv: "#4D2F5C",
      ok: "#705893",
      err: "#CF6679",
      warn: "#9B7A5F",
      sky1: "#573054",
      sky2: "#1e0c38",
      gnd: "#200c3b",
      gnd2: "#1A0A30",
    },
    "royal-bronze, regal deep purple with luxurious bronze metallic accents",
  ),
  royals: mkPal(
    "Royal Silver",
    {
      bg: "#1A1535",
      surf: "#211A40",
      surf2: "#3D2F5C",
      ink: "#F0EBFF",
      ink2: "#C8BFE6",
      pri: "#C0C0C0",
      onpri: "#1A1535",
      priC: "#9A9A9A",
      onpriC: "#323232",
      sec: "#6C6192",
      onsec: "#F0EBFF",
      sec2: "#A89BC9",
      bdg: "#6C6192",
      onbdg: "#F0EBFF",
      info: "#A89BC9",
      outv: "#4D3F66",
      ok: "#6C6192",
      err: "#CF6679",
      warn: "#A89BC9",
      sky1: "#55496e",
      sky2: "#1e183b",
      gnd: "#1f193d",
      gnd2: "#1A1535",
    },
    "royal-silver, royal purple background with elegant silver metallic accents",
  ),
  slatec: mkPal(
    "Slate Cyan",
    {
      bg: "#1A1F24",
      surf: "#232930",
      surf2: "#3D4854",
      ink: "#E8F0F5",
      ink2: "#B8CAD6",
      pri: "#00D9FF",
      onpri: "#1A1F24",
      priC: "#00A8CC",
      onpriC: "#003741",
      sec: "#636C76",
      onsec: "#E8F0F5",
      sec2: "#6BA5B8",
      bdg: "#636C76",
      onbdg: "#E8F0F5",
      info: "#6BA5B8",
      outv: "#4D5A66",
      ok: "#636C76",
      err: "#CF6679",
      warn: "#6BA5B8",
      sky1: "#326273",
      sky2: "#1f242a",
      gnd: "#20262c",
      gnd2: "#1A1F24",
    },
    "slate-cyan, cool modern slate gray with vibrant cyan metallic accents",
  ),
  slateg: mkPal(
    "Slate Gunmetal",
    {
      bg: "#1A2029",
      surf: "#232C38",
      surf2: "#3D4854",
      ink: "#E6ECF2",
      ink2: "#B8C5D6",
      pri: "#8F9CA8",
      onpri: "#1A2029",
      priC: "#6F7D87",
      onpriC: "#0C0E11",
      sec: "#616D79",
      onsec: "#EAEFF4",
      sec2: "#9DAAB6",
      bdg: "#616D79",
      onbdg: "#EAEFF4",
      info: "#9DAAB6",
      outv: "#4D5A66",
      ok: "#616D79",
      err: "#CF677A",
      warn: "#9DAAB6",
      sky1: "#4c5763",
      sky2: "#1f2631",
      gnd: "#202834",
      gnd2: "#1A2029",
    },
    "slate-gunmetal, industrial slate gray with gunmetal metallic accents",
  ),
  solarpunk: mkPal(
    "Solarpunk Civic",
    {
      bg: "#F2FBF4",
      surf: "#FBFFFC",
      surf2: "#E2F2E8",
      ink: "#224231",
      ink2: "#456355",
      pri: "#26A258",
      onpri: "#000000",
      priC: "#BFEFD0",
      onpriC: "#0E3F20",
      sec: "#3595D2",
      onsec: "#05253A",
      sec2: "#BD8211",
      bdg: "#3595D2",
      onbdg: "#05253A",
      info: "#BD8211",
      outv: "#B3D0BF",
      ok: "#3595D2",
      err: "#BA1A1A",
      warn: "#BD8211",
      sky1: "#acdec0",
      sky2: "#f7fdf8",
      gnd: "#f8fefa",
      gnd2: "#F2FBF4",
    },
    "solarpunk-civic, optimistic civic palette with daylight greens and trust-building clarity",
    true,
  ),
  stargate_atlantis: mkPal(
    "Stargate Atlantis",
    {
      bg: "#0B1B2E",
      surf: "#133355",
      surf2: "#1A4068",
      ink: "#E8EFF7",
      ink2: "#8FB0CC",
      pri: "#C4A062",
      onpri: "#0B1B2E",
      priC: "#8A6E3D",
      onpriC: "#FFF9ED",
      sec: "#6FCFE8",
      onsec: "#001E2B",
      sec2: "#E8D7A3",
      bdg: "#6FCFE8",
      onbdg: "#001E2B",
      info: "#E8D7A3",
      outv: "#1F4E7A",
      ok: "#C4A062",
      err: "#C66866",
      warn: "#F59E0B",
      sky1: "#1a4068",
      sky2: "#0e2a44",
      gnd: "#10283f",
      gnd2: "#0b1b2e",
    },
    "stargate-atlantis, Atlantean blue glass and bronze (queue K13)",
  ),
  stargate_sg1: mkPal(
    "Stargate SG-1",
    {
      bg: "#04141C",
      surf: "#0E2C3E",
      surf2: "#143A52",
      ink: "#E8F4FF",
      ink2: "#94B5C9",
      pri: "#FFC15A",
      onpri: "#1A0E04",
      priC: "#B07820",
      onpriC: "#251800",
      sec: "#4FE0FF",
      onsec: "#001E2B",
      sec2: "#B85AFF",
      bdg: "#4FE0FF",
      onbdg: "#001E2B",
      info: "#B85AFF",
      outv: "#1A4359",
      ok: "#FFC15A",
      err: "#FF6B6B",
      warn: "#F59E0B",
      sky1: "#143a52",
      sky2: "#0a2536",
      gnd: "#0e2c3e",
      gnd2: "#04141c",
    },
    "stargate-sg1, iris-bronze and event-horizon teal (queue K13)",
  ),
};

const LEGACY_PALETTES = {
  ink: {
    name: "Ink Terminal",
    nav: "TABS",
    font: '"JetBrains Mono","IBM Plex Mono",monospace',
    dfont: '"JetBrains Mono",monospace',
    v: {
      bg: "#0A1112",
      surf: "#101A1C",
      surf2: "#1B2A2D",
      ink: "#D7F5E6",
      ink2: "#A7C8BC",
      pri: "#6CFF9A",
      onpri: "#03240F",
      priC: "#1F6640",
      onpriC: "#D7FFE4",
      sec: "#3E4E5E",
      onsec: "#EAF3FF",
      sec2: "#8AD0B0",
      bdg: "#8AD0B0",
      onbdg: "#0E3021",
      info: "#8AD0B0",
      outv: "#365047",
      ok: "#6CFF9A",
      err: "#CF6679",
      warn: "#FFC98A",
      rs: "4px",
      rl: "8px",
      rp: "4px",
      navr: "4px",
      pad: "12px",
      tls: ".26em",
      sky1: "#1c4a5c",
      sky2: "#12333a",
      gnd: "#10241d",
      gnd2: "#0a1112",
    },
    note: "Ktheme ink-terminal-modern: JetBrains Mono, #6CFF9A on #0A1112, sharp 4px corners, bottom tabs. Closest to the app today, contrast raised to AA.",
  },
  rail: {
    name: "Rail Console",
    nav: "SWEEP",
    font: '"Antonio","Jost",sans-serif',
    dfont: '"Antonio",sans-serif',
    v: {
      bg: "#120C1C",
      surf: "#1C132A",
      surf2: "#3D1F5C",
      ink: "#F3E9FF",
      ink2: "#D0B3E6",
      pri: "#F2A65A",
      onpri: "#1B0E24",
      priC: "#CC7A2B",
      onpriC: "#FFE6CC",
      sec: "#A485F7",
      onsec: "#170F2E",
      sec2: "#C5678D",
      bdg: "#A485F7",
      onbdg: "#170F2E",
      info: "#C5678D",
      outv: "#4D2F5C",
      ok: "#F2A65A",
      err: "#CF6679",
      warn: "#FFC46B",
      rs: "999px",
      rl: "28px",
      rp: "22px",
      navr: "0 999px 999px 0",
      pad: "10px",
      tls: ".16em",
      sky1: "#3D1F5C",
      sky2: "#241338",
      gnd: "#1C132A",
      gnd2: "#120C1C",
    },
    note: "Sweep-rail console built to the LCARS manifesto's own rules: the swept elbow is the whole frame, rail segments ARE the buttons (never separate ones), frame thickness changes at every turn, rounded caps terminate each bar, labels sit bottom-right, three hues + tints only, no gradients, no borders — fills alone. Ktheme lcars tokens (#F2A65A amber, #A485F7 violet, #C5678D mauve); original geometry, no franchise marks.",
  },
  metro: {
    name: "Metro Tiles",
    nav: "TILES",
    font: '"Open Sans","Nunito Sans",sans-serif',
    dfont: '"Open Sans",sans-serif',
    v: {
      bg: "#001A33",
      surf: "#002448",
      surf2: "#3D4854",
      ink: "#F0F8FF",
      ink2: "#B8CAD6",
      pri: "#00AEEF",
      onpri: "#00151F",
      priC: "#0078D7",
      onpriC: "#E8F7FF",
      sec: "#2D89EF",
      onsec: "#001021",
      sec2: "#00AEEF",
      bdg: "#2D89EF",
      onbdg: "#FFFFFF",
      info: "#00AEEF",
      outv: "#4D5A66",
      ok: "#00AEEF",
      err: "#CF6679",
      warn: "#FFC300",
      rs: "0px",
      rl: "0px",
      rp: "0px",
      navr: "0px",
      pad: "14px",
      tls: "0em",
      sky1: "#0a3a63",
      sky2: "#04263f",
      gnd: "#062033",
      gnd2: "#001a33",
    },
    note: "Ktheme windows-phone-metro: flat #00AEEF on #001A33, zero radius, spacious 1.25 scale, light-weight Open Sans, pivot titles and a tile nav strip.",
  },
  aero: {
    name: "Frutiger Aero",
    nav: "TABS",
    font: '"Nunito Sans",sans-serif',
    dfont: '"Nunito Sans",sans-serif',
    v: {
      bg: "#EAF7FF",
      surf: "#F7FCFF",
      surf2: "#DDF1FF",
      ink: "#173A52",
      ink2: "#34566E",
      pri: "#39B6F0",
      onpri: "#022A40",
      priC: "#A9E6FF",
      onpriC: "#00314D",
      sec: "#79D87E",
      onsec: "#07350D",
      sec2: "#0A6FA0",
      bdg: "#0A6FA0",
      onbdg: "#FFFFFF",
      info: "#0A6FA0",
      outv: "#A9C7DA",
      ok: "#0A6FA0",
      err: "#BA1A1A",
      warn: "#8A5A00",
      rs: "12px",
      rl: "18px",
      rp: "16px",
      navr: "12px",
      pad: "14px",
      tls: ".06em",
      sky1: "#BEEBFF",
      sky2: "#DAF0FF",
      gnd: "#79D87E",
      gnd2: "#3f8f57",
    },
    note: "Ktheme frutiger-aero: light glossy #EAF7FF ground, #39B6F0 sky primary, 12–18px rounded, glass panels, comfortable 1.1 scale. The only light-first skin with a green horizon in the 3D view.",
  },
  navy: {
    name: "Navy Gold",
    nav: "RAIL",
    font: '"Jost",system-ui,sans-serif',
    dfont: '"Jost",sans-serif',
    v: {
      bg: "#0A1630",
      surf: "#1A2645",
      surf2: "#2A3655",
      ink: "#E8E3D8",
      ink2: "#C9C4B9",
      pri: "#D4AF37",
      onpri: "#0A1630",
      priC: "#856D34",
      onpriC: "#FFF8DC",
      sec: "#4A90E2",
      onsec: "#FFFFFF",
      sec2: "#9C8970",
      bdg: "#4A90E2",
      onbdg: "#FFFFFF",
      info: "#4A90E2",
      outv: "#44483E",
      ok: "#D4AF37",
      err: "#CF6679",
      warn: "#E0B84C",
      rs: "8px",
      rl: "14px",
      rp: "10px",
      navr: "8px",
      pad: "13px",
      tls: ".14em",
      sky1: "#16305c",
      sky2: "#0e1f3f",
      gnd: "#141f38",
      gnd2: "#0a1630",
    },
    note: "Ktheme navy-gold: #D4AF37 metallic accent on #0A1630, 8px radius, elevated panels, Jost. Rail nav on tablet; the accent is used sparingly as a hairline and label colour.",
  },
  paper: {
    name: "Paper & Ink",
    nav: "TABS",
    font: '"Source Serif 4",Georgia,serif',
    dfont: '"Jost",sans-serif',
    v: {
      bg: "#F0F0EB",
      surf: "#FAF9F6",
      surf2: "#EBEAE4",
      ink: "#2C2C2C",
      ink2: "#454545",
      pri: "#2C2C2C",
      onpri: "#FAF9F6",
      priC: "#EBEAE4",
      onpriC: "#2C2C2C",
      sec: "#595959",
      onsec: "#FAF9F6",
      sec2: "#6B6B6B",
      bdg: "#2C2C2C",
      onbdg: "#FAF9F6",
      info: "#454545",
      outv: "#C9C9C9",
      ok: "#2C6B3F",
      err: "#BA1A1A",
      warn: "#8A5A00",
      rs: "2px",
      rl: "6px",
      rp: "3px",
      navr: "2px",
      pad: "14px",
      tls: ".1em",
      sky1: "#d9d9d2",
      sky2: "#eceae3",
      gnd: "#cfcec6",
      gnd2: "#bfbeb6",
    },
    note: "Ktheme paper-ink: no colour at all — #2C2C2C on #F0F0EB, serif body, 2px corners. This is the accessibility / bright-sunlight skin; every state reads as weight and rule, not hue.",
  },
  deco: {
    name: "Art Deco",
    nav: "RAIL",
    font: '"Jost",sans-serif',
    dfont: '"Jost",sans-serif',
    v: {
      bg: "#0B0A0A",
      surf: "#141314",
      surf2: "#232124",
      ink: "#F3E8D0",
      ink2: "#C9BDA2",
      pri: "#D4AF37",
      onpri: "#1A1405",
      priC: "#8F7121",
      onpriC: "#FFF2C6",
      sec: "#F4E7CF",
      onsec: "#221A0A",
      sec2: "#B8A17A",
      bdg: "#B8A17A",
      onbdg: "#161005",
      info: "#B8A17A",
      outv: "#4B4332",
      ok: "#D4AF37",
      err: "#FFB4AB",
      warn: "#E0B84C",
      rs: "0px",
      rl: "0px",
      rp: "0px",
      navr: "0px",
      pad: "11px",
      tls: ".35em",
      sky1: "#1d1a14",
      sky2: "#12100c",
      gnd: "#191712",
      gnd2: "#0b0a0a",
    },
    note: "Ktheme art-deco: gold hairlines on #0B0A0A, sharp corners, 0.35em tracking, compact 0.94 scale, geometric Jost caps. Rules replace fills; the rail becomes a stepped column.",
  },
};

const FAMILIES = [
  {
    name: "TERMINAL & NEON",
    keys: [
      "ink",
      "noir",
      "metro",
      "metro_zune",
      "metro_magenta",
      "aurora",
      "slatec",
    ],
  },
  {
    name: "CONSOLE & AMBER",
    keys: ["lcars", "lcars_blue", "amber", "royalb", "forest", "crimson"],
  },
  {
    name: "METAL & JEWEL",
    keys: [
      "navy",
      "deco",
      "emerald",
      "royals",
      "deep",
      "charcoal",
      "slateg",
      "rose",
      "burgundy",
    ],
  },
  { name: "DAYLIGHT", keys: ["aero", "paper", "nouveau", "calm", "solarpunk"] },
];

// Generate PK dictionary for Cleverferret verify_contrast.js
const cleanHex = (h) => (h || "").replace("#", "").trim();

const PK = {};
for (const [key, p] of Object.entries(PALETTES)) {
  const c = p.c;
  // Order expected by verify_contrast.js:
  // bg surf surf2 ink ink2 pri onpri priC onpriC sec sec2 outv err
  const roles = [
    c.bg,
    c.surf,
    c.surf2,
    c.ink,
    c.ink2,
    c.pri,
    c.onpri,
    c.priC,
    c.onpriC,
    c.sec,
    c.sec2,
    c.outv,
    c.err,
  ];
  const hexString = roles.map(cleanHex).join(" ");
  const entry = [p.name, hexString];
  if (p.light) entry.push(1);
  PK[key] = entry;
}

// THEME_DESKTOP_CONFIGS dictionary
const THEME_DESKTOP_CONFIGS = {
  lcars: {
    windowChrome: {
      titleBarHeight: 28,
      headerStyle: "lcars-elbow",
      cornerStyle: "pill",
      panelRadius: 22,
      controlRadius: 999,
      borderWidth: 1,
      shadow: "0 16px 44px rgba(0, 0, 0, 0.65)",
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      dropdownRadius: 12,
      dropdownShadow: "0 14px 34px rgba(0,0,0,.65)",
    },
    taskbar: {
      height: 40,
      buttonRadius: 999,
      dockAlignment: "left",
      quickChatBorderRadius: 999,
    },
    cameraHud: {
      panelRadius: 16,
      buttonRadius: 999,
      shadow: "0 8px 24px rgba(0,0,0,0.5)",
    },
    sweep: {
      elbowWidth: 36,
      titleCapRadius: "999px",
      accentBand: "primary",
      showElbowBar: true,
    },
  },
  "frutiger-aero": {
    windowChrome: {
      titleBarHeight: 26,
      headerStyle: "glass",
      cornerStyle: "rounded",
      panelRadius: 16,
      controlRadius: 12,
      borderWidth: 1,
      backdropBlur: 12,
      shadow: "0 12px 32px rgba(0, 80, 140, 0.22)",
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.06em",
      textTransform: "none",
      dropdownRadius: 12,
      dropdownShadow: "0 10px 28px rgba(0, 60, 120, 0.25)",
    },
    taskbar: {
      height: 40,
      buttonRadius: 12,
      dockAlignment: "left",
      quickChatBorderRadius: 12,
    },
    cameraHud: {
      panelRadius: 16,
      buttonRadius: 10,
      shadow: "0 8px 20px rgba(0, 60, 120, 0.2)",
    },
    sweep: {
      elbowWidth: 28,
      titleCapRadius: "18px",
      accentBand: "secondary",
      showElbowBar: true,
    },
  },
  "art-deco": {
    windowChrome: {
      titleBarHeight: 26,
      headerStyle: "geometric-stepped",
      cornerStyle: "sharp",
      panelRadius: 0,
      controlRadius: 0,
      borderWidth: 1,
      shadow: "0 16px 40px rgba(0, 0, 0, 0.75)",
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      dropdownRadius: 0,
      dropdownShadow: "0 14px 30px rgba(0,0,0,.7)",
    },
    taskbar: {
      height: 40,
      buttonRadius: 0,
      dockAlignment: "left",
      quickChatBorderRadius: 0,
    },
    cameraHud: {
      panelRadius: 0,
      buttonRadius: 0,
      shadow: "0 8px 24px rgba(0,0,0,0.6)",
    },
    sweep: {
      elbowWidth: 30,
      titleCapRadius: "0px",
      accentBand: "primary",
      showElbowBar: true,
    },
  },
  "windows-phone-metro": {
    windowChrome: {
      titleBarHeight: 26,
      headerStyle: "flat",
      cornerStyle: "sharp",
      panelRadius: 0,
      controlRadius: 0,
      borderWidth: 1,
      shadow: "0 10px 24px rgba(0, 0, 0, 0.45)",
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.02em",
      textTransform: "lowercase",
      dropdownRadius: 0,
      dropdownShadow: "0 10px 24px rgba(0, 0, 0, 0.45)",
    },
    taskbar: {
      height: 40,
      buttonRadius: 0,
      dockAlignment: "left",
      quickChatBorderRadius: 0,
    },
    cameraHud: {
      panelRadius: 0,
      buttonRadius: 0,
      shadow: "0 6px 18px rgba(0, 0, 0, 0.4)",
    },
    sweep: {
      elbowWidth: 26,
      titleCapRadius: "0px",
      accentBand: "primary",
      showElbowBar: false,
    },
  },
  "ink-terminal-modern": {
    windowChrome: {
      titleBarHeight: 26,
      headerStyle: "terminal-bar",
      cornerStyle: "sharp",
      panelRadius: 4,
      controlRadius: 4,
      borderWidth: 1,
      shadow: "0 12px 32px rgba(0, 0, 0, 0.6)",
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      dropdownRadius: 4,
      dropdownShadow: "0 12px 30px rgba(0, 0, 0, 0.6)",
    },
    taskbar: {
      height: 40,
      buttonRadius: 4,
      dockAlignment: "left",
      quickChatBorderRadius: 4,
    },
    cameraHud: {
      panelRadius: 4,
      buttonRadius: 4,
      shadow: "0 8px 20px rgba(0, 0, 0, 0.5)",
    },
    sweep: {
      elbowWidth: 28,
      titleCapRadius: "4px",
      accentBand: "primary",
      showElbowBar: true,
    },
  },
  "paper-ink": {
    windowChrome: {
      titleBarHeight: 26,
      headerStyle: "editorial",
      cornerStyle: "quiet",
      panelRadius: 3,
      controlRadius: 2,
      borderWidth: 1,
      shadow: "0 6px 16px rgba(0, 0, 0, 0.15)",
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.08em",
      textTransform: "none",
      dropdownRadius: 3,
      dropdownShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
    },
    taskbar: {
      height: 40,
      buttonRadius: 2,
      dockAlignment: "left",
      quickChatBorderRadius: 2,
    },
    cameraHud: {
      panelRadius: 3,
      buttonRadius: 2,
      shadow: "0 4px 12px rgba(0, 0, 0, 0.12)",
    },
    sweep: {
      elbowWidth: 26,
      titleCapRadius: "3px",
      accentBand: "primary",
      showElbowBar: true,
    },
  },
};

const _buildDefaultDesktopConfig = (data) => {
  const dark = data.darkMode !== false;
  const corner = data.adaptation?.layout?.cornerStyle || "rounded";
  const nav = data.adaptation?.layout?.navigationStyle || "tabs";

  let pr = 10,
    cr = 8,
    cap = "10px";
  if (corner === "pill") {
    pr = 18;
    cr = 999;
    cap = "999px";
  } else if (corner === "sharp") {
    pr = 0;
    cr = 0;
    cap = "0px";
  }

  return {
    windowChrome: {
      titleBarHeight: 26,
      headerStyle: nav === "rail" ? "lcars-elbow" : "standard",
      cornerStyle: corner,
      panelRadius: pr,
      controlRadius: cr,
      borderWidth: 1,
      shadow: dark
        ? "0 14px 36px rgba(0,0,0,0.5)"
        : "0 10px 26px rgba(0,0,0,0.2)",
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.06em",
      textTransform: dark ? "uppercase" : "none",
      dropdownRadius: pr,
      dropdownShadow: dark
        ? "0 12px 28px rgba(0,0,0,0.4)"
        : "0 8px 20px rgba(0,0,0,0.18)",
    },
    taskbar: {
      height: 40,
      buttonRadius: cr,
      dockAlignment: "left",
      quickChatBorderRadius: cr,
    },
    cameraHud: {
      panelRadius: pr,
      buttonRadius: cr,
      shadow: "0 8px 20px rgba(0,0,0,0.3)",
    },
    sweep: {
      elbowWidth: 30,
      titleCapRadius: cap,
      accentBand: "primary",
      showElbowBar: true,
    },
  };
};

// Canonical theme typography via exportTypographyVars
const themeExamplesDir = path.resolve(kthemeRoot, "themes/examples");
let canonicalTheme = {};
const inkModernPath = path.join(themeExamplesDir, "ink-terminal-modern.json");
if (fs.existsSync(inkModernPath)) {
  try {
    canonicalTheme = JSON.parse(fs.readFileSync(inkModernPath, "utf8"));
  } catch (e) {
    // ignore parse error
  }
}
const typographyExport = exportTypographyVars(canonicalTheme);

// Standard elevation depth shadow tokens
const ELEVATION_TOKENS = {
  "elevation-0": "none",
  "elevation-1":
    "0 1px 3px 1px rgba(0, 0, 0, 0.15), 0 1px 2px 0 rgba(0, 0, 0, 0.30)",
  "elevation-2":
    "0 2px 6px 2px rgba(0, 0, 0, 0.15), 0 1px 2px 0 rgba(0, 0, 0, 0.30)",
  "elevation-3":
    "0 4px 8px 3px rgba(0, 0, 0, 0.15), 0 1px 3px 0 rgba(0, 0, 0, 0.30)",
  "elevation-4":
    "0 6px 10px 4px rgba(0, 0, 0, 0.15), 0 2px 3px 0 rgba(0, 0, 0, 0.30)",
  "elevation-5":
    "0 8px 12px 6px rgba(0, 0, 0, 0.15), 0 4px 4px 0 rgba(0, 0, 0, 0.30)",
};

// Standard stacking layer z-index tokens
const Z_INDEX_TOKENS = {
  base: 0,
  card: 1,
  window: 10,
  dock: 20,
  taskbar: 50,
  header: 80,
  dropdown: 90,
  overlay: 100,
  toast: 400,
  modal: 500,
  popover: 600,
  tooltip: 700,
};

// Write dist/index.js (ESM)
const esmContent = `// @ktheme/tokens ESM bundle
export const PALETTES = ${JSON.stringify(PALETTES, null, 2)};
export const LEGACY_PALETTES = ${JSON.stringify(LEGACY_PALETTES, null, 2)};
export const FAMILIES = ${JSON.stringify(FAMILIES, null, 2)};
export const PK = ${JSON.stringify(PK, null, 2)};
export const THEME_DESKTOP_CONFIGS = ${JSON.stringify(
  THEME_DESKTOP_CONFIGS,
  null,
  2,
)};
export const SPATIAL_TOKENS = ${JSON.stringify(SPATIAL_TOKENS, null, 2)};
export const ELEVATION_TOKENS = ${JSON.stringify(ELEVATION_TOKENS, null, 2)};
export const ELEVATION = ELEVATION_TOKENS;
export const Z_INDEX_TOKENS = ${JSON.stringify(Z_INDEX_TOKENS, null, 2)};
export const Z_INDEX = Z_INDEX_TOKENS;
export const TYPOGRAPHY = ${JSON.stringify(typographyExport.vars, null, 2)};

export function buildDefaultDesktopConfig(data) {
  const dark = data.darkMode !== false;
  const corner = data.adaptation?.layout?.cornerStyle || "rounded";
  const nav = data.adaptation?.layout?.navigationStyle || "tabs";

  let pr = 10, cr = 8, cap = "10px";
  if (corner === "pill") { pr = 18; cr = 999; cap = "999px"; }
  else if (corner === "sharp") { pr = 0; cr = 0; cap = "0px"; }

  return {
    windowChrome: {
      titleBarHeight: 26,
      headerStyle: nav === "rail" ? "lcars-elbow" : "standard",
      cornerStyle: corner,
      panelRadius: pr,
      controlRadius: cr,
      borderWidth: 1,
      shadow: dark ? "0 14px 36px rgba(0,0,0,0.5)" : "0 10px 26px rgba(0,0,0,0.2)"
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.06em",
      textTransform: dark ? "uppercase" : "none",
      dropdownRadius: pr,
      dropdownShadow: dark ? "0 12px 28px rgba(0,0,0,0.4)" : "0 8px 20px rgba(0,0,0,0.18)"
    },
    taskbar: {
      height: 40,
      buttonRadius: cr,
      dockAlignment: "left",
      quickChatBorderRadius: cr
    },
    cameraHud: {
      panelRadius: pr,
      buttonRadius: cr,
      shadow: "0 8px 20px rgba(0,0,0,0.3)"
    },
    sweep: {
      elbowWidth: 30,
      titleCapRadius: cap,
      accentBand: "primary",
      showElbowBar: true
    }
  };
}
`;
fs.writeFileSync(path.join(distDir, "index.js"), esmContent, "utf8");

// Write dist/index.cjs (CommonJS)
const cjsContent = `// @ktheme/tokens CommonJS bundle
const PALETTES = ${JSON.stringify(PALETTES, null, 2)};
const LEGACY_PALETTES = ${JSON.stringify(LEGACY_PALETTES, null, 2)};
const FAMILIES = ${JSON.stringify(FAMILIES, null, 2)};
const PK = ${JSON.stringify(PK, null, 2)};
const THEME_DESKTOP_CONFIGS = ${JSON.stringify(THEME_DESKTOP_CONFIGS, null, 2)};
const SPATIAL_TOKENS = ${JSON.stringify(SPATIAL_TOKENS, null, 2)};
const ELEVATION_TOKENS = ${JSON.stringify(ELEVATION_TOKENS, null, 2)};
const ELEVATION = ELEVATION_TOKENS;
const Z_INDEX_TOKENS = ${JSON.stringify(Z_INDEX_TOKENS, null, 2)};
const Z_INDEX = Z_INDEX_TOKENS;
const TYPOGRAPHY = ${JSON.stringify(typographyExport.vars, null, 2)};

function buildDefaultDesktopConfig(data) {
  const dark = data.darkMode !== false;
  const corner = data.adaptation?.layout?.cornerStyle || "rounded";
  const nav = data.adaptation?.layout?.navigationStyle || "tabs";

  let pr = 10, cr = 8, cap = "10px";
  if (corner === "pill") { pr = 18; cr = 999; cap = "999px"; }
  else if (corner === "sharp") { pr = 0; cr = 0; cap = "0px"; }

  return {
    windowChrome: {
      titleBarHeight: 26,
      headerStyle: nav === "rail" ? "lcars-elbow" : "standard",
      cornerStyle: corner,
      panelRadius: pr,
      controlRadius: cr,
      borderWidth: 1,
      shadow: dark ? "0 14px 36px rgba(0,0,0,0.5)" : "0 10px 26px rgba(0,0,0,0.2)"
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.06em",
      textTransform: dark ? "uppercase" : "none",
      dropdownRadius: pr,
      dropdownShadow: dark ? "0 12px 28px rgba(0,0,0,0.4)" : "0 8px 20px rgba(0,0,0,0.18)"
    },
    taskbar: {
      height: 40,
      buttonRadius: cr,
      dockAlignment: "left",
      quickChatBorderRadius: cr
    },
    cameraHud: {
      panelRadius: pr,
      buttonRadius: cr,
      shadow: "0 8px 20px rgba(0,0,0,0.3)"
    },
    sweep: {
      elbowWidth: 30,
      titleCapRadius: cap,
      accentBand: "primary",
      showElbowBar: true
    }
  };
}

module.exports = {
  PALETTES,
  LEGACY_PALETTES,
  FAMILIES,
  PK,
  THEME_DESKTOP_CONFIGS,
  SPATIAL_TOKENS,
  ELEVATION_TOKENS,
  ELEVATION,
  Z_INDEX_TOKENS,
  Z_INDEX,
  TYPOGRAPHY,
  buildDefaultDesktopConfig
};
`;
fs.writeFileSync(path.join(distDir, "index.cjs"), cjsContent, "utf8");

// Write dist/index.d.ts (TypeScript declarations)
const dtsContent = `export interface PaletteColorRoles {
  bg: string;
  surf: string;
  surf2: string;
  ink: string;
  ink2: string;
  pri: string;
  onpri: string;
  priC: string;
  onpriC: string;
  sec: string;
  onsec: string;
  sec2: string;
  bdg: string;
  onbdg: string;
  info: string;
  outv: string;
  ok: string;
  err: string;
  warn: string;
  sky1: string;
  sky2: string;
  gnd: string;
  gnd2: string;
}

export interface PaletteEntry {
  name: string;
  note: string;
  light: boolean;
  c: PaletteColorRoles;
}

export interface SpatialTokens {
  touchTargetMinMobile: string;
  touchTargetMinDesktop: string;
  touchPaddingCompact: string;
  touchPaddingCoarse: string;
}

export declare const PALETTES: Record<string, PaletteEntry>;
export declare const LEGACY_PALETTES: Record<string, any>;
export declare const FAMILIES: Array<{ name: string; keys: string[] }>;
export declare const PK: Record<string, [string, string, number?]>;
export declare const THEME_DESKTOP_CONFIGS: Record<string, any>;
export declare const SPATIAL_TOKENS: SpatialTokens;
export declare const ELEVATION_TOKENS: Record<string, string>;
export declare const ELEVATION: Record<string, string>;
export declare const Z_INDEX_TOKENS: Record<string, number>;
export declare const Z_INDEX: Record<string, number>;
export declare const TYPOGRAPHY: Record<string, string>;
export declare function buildDefaultDesktopConfig(data: any): any;
`;
fs.writeFileSync(path.join(distDir, "index.d.ts"), dtsContent, "utf8");

// Write dist/tokens.json and individual JSON files in dist/json/
const tokensJsonObject = {
  palettes: PALETTES,
  desktopConfigs: THEME_DESKTOP_CONFIGS,
  spatial: SPATIAL_TOKENS,
  elevation: ELEVATION_TOKENS,
  zIndex: Z_INDEX_TOKENS,
  themes: {},
  typography: typographyExport.vars,
  typographyVars: typographyExport.vars,
};

if (fs.existsSync(themeExamplesDir)) {
  const exampleFiles = fs
    .readdirSync(themeExamplesDir)
    .filter((f) => f.endsWith(".json"));
  for (const file of exampleFiles) {
    const srcPath = path.join(themeExamplesDir, file);
    const destPath = path.join(jsonDistDir, file);
    const raw = fs.readFileSync(srcPath, "utf8");
    fs.writeFileSync(destPath, raw, "utf8");
    try {
      const parsed = JSON.parse(raw);
      const themeId = parsed.metadata?.id || file.replace(".json", "");
      if (parsed.typography) {
        try {
          const themeTypo = exportTypographyVars(parsed);
          parsed.typographyVars = themeTypo.vars;
        } catch (e) {
          // ignore typography extraction error
        }
      }
      tokensJsonObject.themes[themeId] = parsed;
    } catch (e) {
      // ignore non-JSON or malformed
    }
  }
}

fs.writeFileSync(
  path.join(distDir, "tokens.json"),
  JSON.stringify(tokensJsonObject, null, 2) + "\n",
  "utf8",
);

// Generate CSS custom properties in dist/tokens.css
let cssContent = `/* Ktheme Centralized Tokens CSS */\n:root {\n`;
cssContent += `  --ktheme-touch-target-min-mobile: ${SPATIAL_TOKENS.touchTargetMinMobile};\n`;
cssContent += `  --ktheme-touch-target-min-desktop: ${SPATIAL_TOKENS.touchTargetMinDesktop};\n`;
cssContent += `  --ktheme-touch-padding-compact: ${SPATIAL_TOKENS.touchPaddingCompact};\n`;
cssContent += `  --ktheme-touch-padding-coarse: ${SPATIAL_TOKENS.touchPaddingCoarse};\n`;
cssContent += `  /* Standard Elevation Tokens */\n`;
for (const [key, val] of Object.entries(ELEVATION_TOKENS)) {
  cssContent += `  --ktheme-${key}: ${val};\n`;
}
cssContent += `\n  /* Standard Z-Index Layer Tokens */\n`;
for (const [key, val] of Object.entries(Z_INDEX_TOKENS)) {
  cssContent += `  --ktheme-z-${key}: ${val};\n`;
}
cssContent += `\n`;
for (const [palKey, pal] of Object.entries(PALETTES)) {
  for (const [role, val] of Object.entries(pal.c)) {
    cssContent += `  --ktheme-${palKey}-${role}: ${val};\n`;
  }
}
for (const [varName, varVal] of Object.entries(typographyExport.vars)) {
  cssContent += `  ${varName}: ${varVal};\n`;
}
cssContent += `}\n`;
fs.writeFileSync(path.join(distDir, "tokens.css"), cssContent, "utf8");

// Copy a theme JSON only when its parsed content differs from the
// destination's, ignoring key order. The libs theme copies are serialised
// with a different key order than the canonical files, so a blind byte
// copy would dirty every file on every build with zero value change.
// Returns true when the destination was written.
function syncJsonFile(srcPath, destPath) {
  if (fs.existsSync(destPath)) {
    try {
      const srcJson = JSON.parse(fs.readFileSync(srcPath, "utf8"));
      const destJson = JSON.parse(fs.readFileSync(destPath, "utf8"));
      deepStrictEqual(srcJson, destJson);
      return false; // semantically identical — leave the file alone
    } catch (e) {
      // Content differs (ERR_ASSERTION) or the destination is unparseable:
      // fall through and overwrite. Anything else is a real IO error.
      if (e && e.code !== "ERR_ASSERTION" && !(e instanceof SyntaxError)) {
        throw e;
      }
    }
  }
  fs.copyFileSync(srcPath, destPath);
  return true;
}

// Requirement 5: Synchronize JSON assets to runtime directory (libs/ktheme-runtime/src/main/resources/themes/)
if (fs.existsSync(runtimeThemesDir)) {
  console.log(
    `[build-tokens] Synchronizing theme JSON assets to ${runtimeThemesDir}...`,
  );
  if (fs.existsSync(jsonDistDir)) {
    const jsonFiles = fs
      .readdirSync(jsonDistDir)
      .filter((f) => f.endsWith(".json"));
    let syncedRuntimeCount = 0;
    for (const file of jsonFiles) {
      const srcPath = path.join(jsonDistDir, file);
      const destPath = path.join(runtimeThemesDir, file);
      if (syncJsonFile(srcPath, destPath)) syncedRuntimeCount++;
    }
    // Update index.txt
    const allRuntimeJson = fs
      .readdirSync(runtimeThemesDir)
      .filter((f) => f.endsWith(".json"))
      .sort();
    fs.writeFileSync(
      path.join(runtimeThemesDir, "index.txt"),
      allRuntimeJson.join("\n") + "\n",
      "utf8",
    );
    console.log(
      `[build-tokens] Synchronized ${syncedRuntimeCount} theme files to runtime directory.`,
    );
  }
}

// Synchronize JSON assets to core resources directory (libs/ktheme-core/src/main/resources/themes/examples/)
// K13 (2026-11-29): syncJsonFile creates a missing destination, so the
// build now creates copies for canonical themes that have none yet
// (linkpoint-cobalt/gold never reached core/Swift because the old guard
// below only updated files that already existed). New canonical themes
// propagate to all three libs on the next build.
if (fs.existsSync(coreThemesDir)) {
  console.log(
    `[build-tokens] Synchronizing theme JSON assets to ${coreThemesDir}...`,
  );
  if (fs.existsSync(jsonDistDir)) {
    const jsonFiles = fs
      .readdirSync(jsonDistDir)
      .filter((f) => f.endsWith(".json"));
    let syncedCoreCount = 0;
    for (const file of jsonFiles) {
      const srcPath = path.join(jsonDistDir, file);
      const destPath = path.join(coreThemesDir, file);
      if (syncJsonFile(srcPath, destPath)) syncedCoreCount++;
    }
    console.log(
      `[build-tokens] Synchronized ${syncedCoreCount} canonical theme files to core resources directory.`,
    );
  }
}

// Synchronize JSON assets to Swift resources directory
// (libs/ktheme-swift/Sources/Ktheme/Resources/themes/). K7 found these
// copies stale since 07c72ed — the build never synced Swift, so the
// Nov 28 LCARS pass (86718a8) and the adaptation/schemaVersion additions
// never reached the Swift presets. The Swift Theme type mirrors
// themes/examples/*.json 1:1 (see Model/Theme.swift), so the copies must
// track canonical exactly; syncJsonFile keeps the key-order-only churn
// out, as for runtime/core.
if (fs.existsSync(swiftThemesDir)) {
  console.log(
    `[build-tokens] Synchronizing theme JSON assets to ${swiftThemesDir}...`,
  );
  if (fs.existsSync(jsonDistDir)) {
    const jsonFiles = fs
      .readdirSync(jsonDistDir)
      .filter((f) => f.endsWith(".json"));
    let syncedSwiftCount = 0;
    for (const file of jsonFiles) {
      const srcPath = path.join(jsonDistDir, file);
      const destPath = path.join(swiftThemesDir, file);
      if (syncJsonFile(srcPath, destPath)) syncedSwiftCount++;
    }
    console.log(
      `[build-tokens] Synchronized ${syncedSwiftCount} canonical theme files to Swift resources directory.`,
    );
  }
}

console.log("[build-tokens] @ktheme/tokens build completed successfully!");
