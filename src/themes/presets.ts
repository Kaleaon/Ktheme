/**
 * Preset themes for Ktheme
 * Based on CleverFerret's unified theme system
 */

import { Theme, MetallicVariant } from "../core/types";
import { getMetallicGradient } from "../effects/metallic";
import {
  ArtDecoAdaptation,
  ArtNouveauAdaptation,
  FrutigerAeroAdaptation,
  LCARSAdaptation,
  WindowsPhoneMetroAdaptation,
} from "./adaptationPresets";
import { SHARED_PRESET_IDS } from "./shared-preset-ids";
import {
  EMERALD_SILVER_COLOR_SCHEME,
  EMERALD_SILVER_METADATA,
  NAVY_GOLD_COLOR_SCHEME,
  NAVY_GOLD_METADATA,
  NAVY_GOLD_TYPOGRAPHY,
  OBSIDIAN_CRIMSON_COLOR_SCHEME,
  OBSIDIAN_CRIMSON_METADATA,
  PAPER_INK_COLOR_SCHEME,
  PAPER_INK_METADATA,
  ROSE_GOLD_COLOR_SCHEME,
  ROSE_GOLD_METADATA,
  SLATE_CYAN_COLOR_SCHEME,
  SLATE_CYAN_METADATA,
} from "./data/shared-presets-data";

const PRESET_CREATED_AT = "2026-03-30T00:00:00.000Z";
const PRESET_UPDATED_AT = "2026-03-30T00:00:00.000Z";

/**
 * Navy Gold Theme - Elegant navy background with gold accents
 */
export const NavyGoldTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    ...NAVY_GOLD_METADATA,
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: NAVY_GOLD_COLOR_SCHEME,
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.GOLD_ROYAL_BLUE,
      gradient: getMetallicGradient(MetallicVariant.GOLD_ROYAL_BLUE),
      intensity: 0.8,
    },
    shadows: {
      enabled: true,
      elevation: 4,
      blur: 8,
      color: "#00000066",
    },
    shimmer: {
      enabled: true,
      speed: 3,
      intensity: 0.6,
      angle: 135,
    },
  },
  typography: NAVY_GOLD_TYPOGRAPHY,
};

/**
 * Emerald Silver Theme - Rich emerald with silver metallic highlights
 */
export const EmeraldSilverTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    ...EMERALD_SILVER_METADATA,
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: EMERALD_SILVER_COLOR_SCHEME,
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.SILVER,
      gradient: getMetallicGradient(MetallicVariant.SILVER),
      intensity: 0.7,
    },
    shadows: {
      enabled: true,
      elevation: 3,
      blur: 6,
      color: "#00000055",
    },
  },
};

/**
 * Rose Gold Theme - Warm rose gold with burgundy accents
 */
export const RoseGoldTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    ...ROSE_GOLD_METADATA,
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: ROSE_GOLD_COLOR_SCHEME,
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.ROSE_GOLD,
      gradient: getMetallicGradient(MetallicVariant.ROSE_GOLD),
      intensity: 0.75,
    },
    shadows: {
      enabled: true,
      elevation: 2,
      blur: 4,
      color: "#00000044",
    },
    shimmer: {
      enabled: true,
      speed: 4,
      intensity: 0.5,
      angle: 120,
    },
  },
};

/**
 * Royal Bronze Theme - Regal purple with bronze accents
 */
export const RoyalBronzeTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "royal-bronze",
    name: "Royal Bronze",
    description: "Regal deep purple with luxurious bronze metallic accents",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["metallic", "regal", "dark"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#CD7F32",
    onPrimary: "#1A0A30",
    primaryContainer: "#A86428",
    onPrimaryContainer: "#FEFDFC",

    secondary: "#705893",
    onSecondary: "#F0E6FF",
    secondaryContainer: "#220D40",
    onSecondaryContainer: "#F0E6FF",

    tertiary: "#9B7A5F",
    onTertiary: "#171717",
    tertiaryContainer: "#775D48",
    onTertiaryContainer: "#F0E6D9",

    error: "#CF6679",
    onError: "#1F1F1F",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",

    background: "#1A0A30",
    onBackground: "#F0E6FF",
    surface: "#220D40",
    onSurface: "#F0E6FF",
    surfaceVariant: "#3D1F5C",
    onSurfaceVariant: "#D0B3E6",

    outline: "#7C5B8B",
    outlineVariant: "#4D2F5C",

    scrim: "#000000",
    inverseSurface: "#F0E6FF",
    inverseOnSurface: "#1A0A30",
    inversePrimary: "#8A5F28",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.BRONZE,
      gradient: getMetallicGradient(MetallicVariant.BRONZE),
      intensity: 0.8,
    },
    shadows: {
      enabled: true,
      elevation: 4,
      blur: 8,
      color: "#00000066",
    },
  },
};

/**
 * Midnight Amber Theme - Sophisticated midnight blue with amber
 */
export const MidnightAmberTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "midnight-amber",
    name: "Midnight Amber",
    description: "Sophisticated midnight blue with warm amber metallic accents",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["metallic", "sophisticated", "dark"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#FFBF00",
    onPrimary: "#0C1824",
    primaryContainer: "#CC9900",
    onPrimaryContainer: "#473500",

    secondary: "#D4A76A",
    onSecondary: "#0C1824",
    secondaryContainer: "#15202E",
    onSecondaryContainer: "#E8EEF5",

    tertiary: "#D4A76A",
    onTertiary: "#0C1824",
    tertiaryContainer: "#A68254",
    onTertiaryContainer: "#2D1E0A",

    error: "#CF6679",
    onError: "#1F1F1F",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",

    background: "#0C1824",
    onBackground: "#E8EEF5",
    surface: "#15202E",
    onSurface: "#E8EEF5",
    surfaceVariant: "#253447",
    onSurfaceVariant: "#B8C5D6",

    outline: "#606D7A",
    outlineVariant: "#3D4854",

    scrim: "#000000",
    inverseSurface: "#E8EEF5",
    inverseOnSurface: "#0C1824",
    inversePrimary: "#8A6F00",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.GOLD,
      gradient: getMetallicGradient(MetallicVariant.GOLD),
      intensity: 0.75,
    },
    shadows: {
      enabled: true,
      elevation: 3,
      blur: 6,
      color: "#00000055",
    },
  },
};

/**
 * Obsidian Crimson Theme - Bold dramatic black with crimson
 */
export const ObsidianCrimsonTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    ...OBSIDIAN_CRIMSON_METADATA,
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: OBSIDIAN_CRIMSON_COLOR_SCHEME,
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.COPPER,
      gradient: getMetallicGradient(MetallicVariant.COPPER),
      intensity: 0.8,
    },
    shadows: {
      enabled: true,
      elevation: 5,
      blur: 10,
      color: "#00000077",
    },
  },
};

/**
 * Slate Cyan Theme - Cool modern slate with cyan
 */
export const SlateCyanTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    ...SLATE_CYAN_METADATA,
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: SLATE_CYAN_COLOR_SCHEME,
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.TITANIUM,
      gradient: getMetallicGradient(MetallicVariant.TITANIUM),
      intensity: 0.7,
    },
    shadows: {
      enabled: true,
      elevation: 3,
      blur: 6,
      color: "#00000055",
    },
  },
};

/**
 * Royal Silver Theme - Matching original Android theme
 */
export const RoyalSilverTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "royal-silver",
    name: "Royal Silver",
    description: "Royal purple background with elegant silver metallic accents",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["metallic", "royal", "dark"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#C0C0C0",
    onPrimary: "#1A1535",
    primaryContainer: "#9A9A9A",
    onPrimaryContainer: "#323232",

    secondary: "#6C6192",
    onSecondary: "#F0EBFF",
    secondaryContainer: "#211A40",
    onSecondaryContainer: "#F0EBFF",

    tertiary: "#A89BC9",
    onTertiary: "#1A1535",
    tertiaryContainer: "#847AA0",
    onTertiaryContainer: "#140052",

    error: "#CF6679",
    onError: "#1F1F1F",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",

    background: "#1A1535",
    onBackground: "#F0EBFF",
    surface: "#211A40",
    onSurface: "#F0EBFF",
    surfaceVariant: "#3D2F5C",
    onSurfaceVariant: "#C8BFE6",

    outline: "#74658E",
    outlineVariant: "#4D3F66",

    scrim: "#000000",
    inverseSurface: "#F0EBFF",
    inverseOnSurface: "#1A1535",
    inversePrimary: "#7A7A7A",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.SILVER,
      gradient: getMetallicGradient(MetallicVariant.SILVER),
      intensity: 0.75,
    },
    shadows: {
      enabled: true,
      elevation: 3,
      blur: 6,
      color: "#00000055",
    },
  },
};

/**
 * Forest Copper Theme - Deep forest green with copper
 */
export const ForestCopperTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "forest-copper",
    name: "Forest Copper",
    description: "Deep forest green with warm copper metallic accents",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["metallic", "nature", "dark"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#B87333",
    onPrimary: "#0D1E0D",
    primaryContainer: "#935E29",
    onPrimaryContainer: "#F7EADF",

    secondary: "#4E724E",
    onSecondary: "#E8F5E8",
    secondaryContainer: "#152915",
    onSecondaryContainer: "#E8F5E8",

    tertiary: "#8FA886",
    onTertiary: "#0D1F0D",
    tertiaryContainer: "#6D7D68",
    onTertiaryContainer: "#040A04",

    error: "#CF6679",
    onError: "#1F1F1F",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",

    background: "#0D1F0D",
    onBackground: "#E8F5E8",
    surface: "#152915",
    onSurface: "#E8F5E8",
    surfaceVariant: "#2A4D2A",
    onSurfaceVariant: "#B8D9B8",

    outline: "#7B9A7B",
    outlineVariant: "#3D5A3D",

    scrim: "#000000",
    inverseSurface: "#E8F5E8",
    inverseOnSurface: "#0D1F0D",
    inversePrimary: "#7A4F28",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.COPPER,
      gradient: getMetallicGradient(MetallicVariant.COPPER),
      intensity: 0.8,
    },
    shadows: {
      enabled: true,
      elevation: 4,
      blur: 8,
      color: "#00000066",
    },
  },
};

/**
 * Burgundy Rose Gold Theme - Rich burgundy with rose gold
 */
export const BurgundyRoseGoldTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "burgundy-rose-gold",
    name: "Burgundy Rose Gold",
    description: "Rich burgundy with elegant rose gold metallic accents",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["metallic", "elegant", "dark"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#B76E79",
    onPrimary: "#2D0F1A",
    primaryContainer: "#93575F",
    onPrimaryContainer: "#F4E5E7",

    secondary: "#8C5869",
    onSecondary: "#FFE6ED",
    secondaryContainer: "#3D1525",
    onSecondaryContainer: "#FFE6ED",

    tertiary: "#C99BA5",
    onTertiary: "#2D0F1A",
    tertiaryContainer: "#9F7A83",
    onTertiaryContainer: "#3F0012",

    error: "#FFB4AB",
    onError: "#690005",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",

    background: "#2D0F1A",
    onBackground: "#FFE6ED",
    surface: "#3D1525",
    onSurface: "#FFE6ED",
    surfaceVariant: "#5C2A3D",
    onSurfaceVariant: "#E6C0CC",

    outline: "#B88A94",
    outlineVariant: "#6D3F4D",

    scrim: "#000000",
    inverseSurface: "#FFE6ED",
    inverseOnSurface: "#2D0F1A",
    inversePrimary: "#8A575F",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.ROSE_GOLD,
      gradient: getMetallicGradient(MetallicVariant.ROSE_GOLD),
      intensity: 0.8,
    },
    shadows: {
      enabled: true,
      elevation: 3,
      blur: 6,
      color: "#00000055",
    },
    shimmer: {
      enabled: true,
      speed: 4,
      intensity: 0.6,
      angle: 120,
    },
  },
};

/**
 * Charcoal Champagne Theme - Sophisticated charcoal with champagne
 */
export const CharcoalChampagneTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "charcoal-champagne",
    name: "Charcoal Champagne",
    description: "Sophisticated charcoal gray with warm champagne accents",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["metallic", "sophisticated", "dark"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#F7E7CE",
    onPrimary: "#1F1F1F",
    primaryContainer: "#C5B8A5",
    onPrimaryContainer: "#6A4000",

    secondary: "#6B6B6B",
    onSecondary: "#F5F5F5",
    secondaryContainer: "#2A2A2A",
    onSecondaryContainer: "#F5F5F5",

    tertiary: "#D4C4A8",
    onTertiary: "#1F1F1F",
    tertiaryContainer: "#A89C86",
    onTertiaryContainer: "#4B2D00",

    error: "#CF6679",
    onError: "#1F1F1F",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",

    background: "#1F1F1F",
    onBackground: "#F5F5F5",
    surface: "#2A2A2A",
    onSurface: "#F5F5F5",
    surfaceVariant: "#3D3D3D",
    onSurfaceVariant: "#D0D0D0",

    outline: "#9A9A9A",
    outlineVariant: "#4D4D4D",

    scrim: "#000000",
    inverseSurface: "#F5F5F5",
    inverseOnSurface: "#1F1F1F",
    inversePrimary: "#9A8970",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.GOLD,
      gradient: getMetallicGradient(MetallicVariant.GOLD),
      intensity: 0.65,
    },
    shadows: {
      enabled: true,
      elevation: 2,
      blur: 4,
      color: "#00000044",
    },
  },
};

/**
 * Slate Gunmetal Theme - Industrial slate with gunmetal
 */
export const SlateGunmetalTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "slate-gunmetal",
    name: "Slate Gunmetal",
    description: "Industrial slate gray with gunmetal metallic accents",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["metallic", "industrial", "dark"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#8F9CA8",
    onPrimary: "#1A2029",
    primaryContainer: "#6F7D87",
    onPrimaryContainer: "#0C0E11",

    secondary: "#616D79",
    onSecondary: "#EAEFF4",
    secondaryContainer: "#232C38",
    onSecondaryContainer: "#E6ECF2",

    tertiary: "#9DAAB6",
    onTertiary: "#1A2029",
    tertiaryContainer: "#7A8590",
    onTertiaryContainer: "#121C25",

    error: "#CF677A",
    onError: "#1F1F1F",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",

    background: "#1A2029",
    onBackground: "#E6ECF2",
    surface: "#232C38",
    onSurface: "#E6ECF2",
    surfaceVariant: "#3D4854",
    onSurfaceVariant: "#B8C5D6",

    outline: "#8897A4",
    outlineVariant: "#4D5A66",

    scrim: "#000000",
    inverseSurface: "#E6ECF2",
    inverseOnSurface: "#1A2029",
    inversePrimary: "#5A6670",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.TITANIUM,
      gradient: getMetallicGradient(MetallicVariant.TITANIUM),
      intensity: 0.7,
    },
    shadows: {
      enabled: true,
      elevation: 3,
      blur: 6,
      color: "#00000055",
    },
  },
};

/**
 * Deep Purple Platinum Theme - Deep purple with platinum
 */
export const DeepPurplePlatinumTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "deep-purple-platinum",
    name: "Deep Purple Platinum",
    description:
      "Deep purple background with luxurious platinum metallic accents",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["metallic", "luxurious", "dark"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#E5E4E2",
    onPrimary: "#1A0F2E",
    primaryContainer: "#B8B7B5",
    onPrimaryContainer: "#4D473B",

    secondary: "#6F5B92",
    onSecondary: "#F0EBFF",
    secondaryContainer: "#24153D",
    onSecondaryContainer: "#F0EBFF",

    tertiary: "#C8BFE0",
    onTertiary: "#1A0F2E",
    tertiaryContainer: "#9F99B3",
    onTertiaryContainer: "#2A00A9",

    error: "#CF6679",
    onError: "#1F1F1F",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",

    background: "#1A0F2E",
    onBackground: "#F0EBFF",
    surface: "#24153D",
    onSurface: "#F0EBFF",
    surfaceVariant: "#3D2A5C",
    onSurfaceVariant: "#D0C0E6",

    outline: "#9B8AB8",
    outlineVariant: "#4D3F6D",

    scrim: "#000000",
    inverseSurface: "#F0EBFF",
    inverseOnSurface: "#1A0F2E",
    inversePrimary: "#9A9998",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.PLATINUM,
      gradient: getMetallicGradient(MetallicVariant.PLATINUM),
      intensity: 0.8,
    },
    shadows: {
      enabled: true,
      elevation: 4,
      blur: 8,
      color: "#00000066",
    },
  },
};

/**
 * Paper Ink Theme - Minimalist reader theme (light mode)
 */
export const PaperInkTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    ...PAPER_INK_METADATA,
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: false,
  colorScheme: PAPER_INK_COLOR_SCHEME,
  effects: {
    shadows: {
      enabled: true,
      elevation: 1,
      blur: 2,
      color: "#00000011",
    },
  },
};

/**
 * Frutiger Aero Theme - Late 90s / early 2000s glossy glass aesthetic
 */
export const FrutigerAeroTheme: Theme = {
  schemaVersion: 2,
  ...PaperInkTheme,
  metadata: {
    ...PaperInkTheme.metadata,
    id: "frutiger-aero",
    name: "Frutiger Aero",
    description:
      "Glossy glassy sky-and-nature palette inspired by late 90s/early 2000s UI",
    tags: [
      ...new Set([
        ...(PaperInkTheme.metadata.tags ?? []),
        "frutiger-aero",
        "glassy",
        "nostalgia",
      ]),
    ],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: false,
  colorScheme: {
    ...PaperInkTheme.colorScheme,
    primary: "#1895CF",
    onPrimary: "#000000",
    primaryContainer: "#A9E6FF",
    onPrimaryContainer: "#00314D",
    secondary: "#3F9D44",
    onSecondary: "#06290B",
    secondaryContainer: "#C6F4CC",
    onSecondaryContainer: "#113D17",
    tertiary: "#1D8BFF",
    onTertiary: "#0B2543",
    tertiaryContainer: "#DAEEFF",
    onTertiaryContainer: "#123659",
    background: "#EAF7FF",
    onBackground: "#14344A",
    surface: "#F7FCFF",
    onSurface: "#173A52",
    surfaceVariant: "#DDF1FF",
    onSurfaceVariant: "#34566E",
    outline: "#6189A4",
    outlineVariant: "#A9C7DA",
    inverseSurface: "#173A52",
    inverseOnSurface: "#EAF7FF",
    inversePrimary: "#0A6FA0",
  },
  effects: {
    ...PaperInkTheme.effects,
    metallic: {
      enabled: false,
      variant: MetallicVariant.SILVER,
      gradient: getMetallicGradient(MetallicVariant.SILVER),
      intensity: 0,
    },
    blur: {
      enabled: true,
      radius: 12,
    },
    overlays: {
      enabled: true,
      color: "#A9DFFF",
      opacity: 0.22,
      blendMode: "screen",
    },
    gradients: {
      enabled: true,
      angle: 135,
      stops: [
        { offset: 0, color: "#EAF7FF" },
        { offset: 0.58, color: "#DAF0FF" },
        { offset: 1, color: "#BEEBFF" },
      ],
    },
    shimmer: {
      enabled: true,
      speed: 4,
      intensity: 0.32,
      angle: 120,
    },
  },
  adaptation: FrutigerAeroAdaptation,
};

/**
 * Solarpunk Civic Theme - Optimistic civic/nature interface language
 */
export const SolarpunkCivicTheme: Theme = {
  schemaVersion: 2,
  ...FrutigerAeroTheme,
  metadata: {
    ...FrutigerAeroTheme.metadata,
    id: "solarpunk-civic",
    name: "Solarpunk Civic",
    description:
      "Optimistic civic palette with daylight greens and trust-building clarity",
    tags: [
      ...new Set([
        ...(FrutigerAeroTheme.metadata.tags ?? []),
        "solarpunk",
        "civic",
        "daylight",
      ]),
    ],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  colorScheme: {
    ...FrutigerAeroTheme.colorScheme,
    primary: "#26A258",
    onPrimary: "#000000",
    primaryContainer: "#BFEFD0",
    onPrimaryContainer: "#0E3F20",
    secondary: "#3595D2",
    onSecondary: "#05253A",
    secondaryContainer: "#C8E9FF",
    onSecondaryContainer: "#103A57",
    tertiary: "#BD8211",
    onTertiary: "#322407",
    tertiaryContainer: "#FFE8BA",
    onTertiaryContainer: "#5A420F",
    background: "#F2FBF4",
    onBackground: "#1E3A27",
    surface: "#FBFFFC",
    onSurface: "#224231",
    surfaceVariant: "#E2F2E8",
    onSurfaceVariant: "#456355",
    outline: "#668977",
    outlineVariant: "#B3D0BF",
    inverseSurface: "#1C3A28",
    inverseOnSurface: "#EAF8EF",
    inversePrimary: "#1D7A44",
  },
};

/**
 * Neo-Noir Neon Theme - Cinematic dark base with disciplined neon accents
 */
export const NeoNoirNeonTheme: Theme = {
  schemaVersion: 2,
  ...ObsidianCrimsonTheme,
  metadata: {
    ...ObsidianCrimsonTheme.metadata,
    id: "neo-noir-neon",
    name: "Neo-Noir Neon",
    description:
      "Dark cinematic palette with constrained neon accents for control surfaces",
    tags: [
      ...new Set([
        ...(ObsidianCrimsonTheme.metadata.tags ?? []),
        "neo-noir",
        "neon",
        "cinematic",
      ]),
    ],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  colorScheme: {
    ...ObsidianCrimsonTheme.colorScheme,
    primary: "#AA43FF",
    onPrimary: "#090A10",
    primaryContainer: "#4B1D73",
    onPrimaryContainer: "#E7CBFF",
    secondary: "#00D1FF",
    onSecondary: "#00222B",
    secondaryContainer: "#005E73",
    onSecondaryContainer: "#C5F4FF",
    tertiary: "#FF3D9E",
    onTertiary: "#2C0018",
    tertiaryContainer: "#7A2454",
    onTertiaryContainer: "#FFD1EA",
    background: "#090A10",
    onBackground: "#E7EAF7",
    surface: "#111420",
    onSurface: "#E7EAF7",
    surfaceVariant: "#1C2130",
    onSurfaceVariant: "#B9C0D8",
    outline: "#A0A7B7",
    outlineVariant: "#363D52",
    inverseSurface: "#E7EAF7",
    inverseOnSurface: "#090A10",
    inversePrimary: "#6D2DA3",
    onErrorContainer: "#FFDADA",
},
  effects: {
    ...ObsidianCrimsonTheme.effects,
    shimmer: {
      enabled: true,
      speed: 5,
      intensity: 0.22,
      angle: 125,
    },
  },
};

/**
 * Calm Clinical Theme - Low-stress clinical palette with accessibility-first clarity
 */
export const CalmClinicalTheme: Theme = {
  schemaVersion: 2,
  ...PaperInkTheme,
  metadata: {
    ...PaperInkTheme.metadata,
    id: "calm-clinical",
    name: "Calm Clinical",
    description:
      "Low-stress healthcare/admin palette with clear status readability",
    tags: [
      ...new Set([
        ...(PaperInkTheme.metadata.tags ?? []),
        "clinical",
        "accessibility",
        "calm",
      ]),
    ],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  colorScheme: {
    ...PaperInkTheme.colorScheme,
    primary: "#38779E",
    onPrimary: "#F5FAFD",
    primaryContainer: "#C4DFF2",
    onPrimaryContainer: "#17374D",
    secondary: "#4B9D75",
    onSecondary: "#062A1C",
    secondaryContainer: "#CBEFDF",
    onSecondaryContainer: "#184933",
    tertiary: "#7292AC",
    onTertiary: "#0E2333",
    tertiaryContainer: "#D8E6F0",
    onTertiaryContainer: "#264256",
    background: "#F5FAFD",
    onBackground: "#1F394B",
    surface: "#FFFFFF",
    onSurface: "#1F394B",
    surfaceVariant: "#E5EEF4",
    onSurfaceVariant: "#445F72",
    outline: "#6B8698",
    outlineVariant: "#B5C8D5",
    inverseSurface: "#1F394B",
    inverseOnSurface: "#F5FAFD",
    inversePrimary: "#295A7A",
  },
};

/**
 * Ink Terminal Modern Theme - Terminal-inspired palette with readability guardrails
 */
export const InkTerminalModernTheme: Theme = {
  schemaVersion: 2,
  ...SlateGunmetalTheme,
  metadata: {
    ...SlateGunmetalTheme.metadata,
    id: "ink-terminal-modern",
    name: "Ink Terminal Modern",
    description:
      "Retro-terminal inspired interface with modern accessibility contrast",
    tags: [
      ...new Set([
        ...(SlateGunmetalTheme.metadata.tags ?? []),
        "terminal",
        "developer",
        "mono",
      ]),
    ],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  colorScheme: {
    ...SlateGunmetalTheme.colorScheme,
    primary: "#6CFF9A",
    onPrimary: "#03240F",
    primaryContainer: "#1F6640",
    onPrimaryContainer: "#D7FFE4",
    secondary: "#536373",
    onSecondary: "#EAF3FF",
    secondaryContainer: "#2A3644",
    onSecondaryContainer: "#D8E6F4",
    tertiary: "#8AD0B0",
    onTertiary: "#0E3021",
    tertiaryContainer: "#4A7A63",
    onTertiaryContainer: "#EDF9F3",
    background: "#0A1112",
    onBackground: "#D7F5E6",
    surface: "#101A1C",
    onSurface: "#D7F5E6",
    surfaceVariant: "#1B2A2D",
    onSurfaceVariant: "#A7C8BC",
    outline: "#6E8D82",
    outlineVariant: "#365047",
    inverseSurface: "#D7F5E6",
    inverseOnSurface: "#0A1112",
    inversePrimary: "#2BAA5F",
    error: "#CF6679",
},
  typography: {
    ...PaperInkTheme.typography!,
    fontFamily:
      '"JetBrains Mono", "IBM Plex Mono", "SFMono-Regular", monospace',
    lineHeight: 1.55,
  },
  effects: {
    ...SlateGunmetalTheme.effects,
    metallic: {
      enabled: false,
      variant: MetallicVariant.TITANIUM,
      gradient: getMetallicGradient(MetallicVariant.TITANIUM),
      intensity: 0,
    },
  },
};

/**
 * Aurora Glass Night Theme - Premium glassmorphism over aurora-tinted dark surfaces
 */
export const AuroraGlassNightTheme: Theme = {
  schemaVersion: 2,
  ...SlateCyanTheme,
  metadata: {
    ...SlateCyanTheme.metadata,
    id: "aurora-glass-night",
    name: "Aurora Glass Night",
    description:
      "Night-first glass aesthetic with aurora accents and disciplined blur",
    tags: [
      ...new Set([
        ...(SlateCyanTheme.metadata.tags ?? []),
        "aurora",
        "glass",
        "consumer",
      ]),
    ],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  colorScheme: {
    ...SlateCyanTheme.colorScheme,
    primary: "#6DE8FF",
    onPrimary: "#03212A",
    primaryContainer: "#2A6F85",
    onPrimaryContainer: "#D6F7FF",
    secondary: "#8C7CFF",
    onSecondary: "#1A133C",
    secondaryContainer: "#4B4299",
    onSecondaryContainer: "#E3DDFF",
    tertiary: "#7CFFD8",
    onTertiary: "#053425",
    tertiaryContainer: "#2A7B63",
    onTertiaryContainer: "#D5FFEF",
    background: "#0A1224",
    onBackground: "#E7F0FF",
    surface: "#101C33",
    onSurface: "#E7F0FF",
    surfaceVariant: "#1D2B4A",
    onSurfaceVariant: "#B5C7E9",
    outline: "#8F9EBF",
    outlineVariant: "#334364",
    inverseSurface: "#E7F0FF",
    inverseOnSurface: "#0A1224",
    inversePrimary: "#2D8CA8",
    onError: "#1F1F1F",
},
  effects: {
    ...SlateCyanTheme.effects,
    metallic: {
      enabled: false,
      variant: MetallicVariant.TITANIUM,
      gradient: getMetallicGradient(MetallicVariant.TITANIUM),
      intensity: 0,
    },
    blur: {
      enabled: true,
      radius: 14,
    },
    overlays: {
      enabled: true,
      color: "#8CCBFF",
      opacity: 0.18,
      blendMode: "screen",
    },
  },
};

/**
 * Windows Phone Metro Theme - Flat, high-contrast tile-oriented theme
 */
export const WindowsPhoneMetroTheme: Theme = {
  schemaVersion: 2,
  ...SlateCyanTheme,
  metadata: {
    ...SlateCyanTheme.metadata,
    id: "windows-phone-metro",
    name: "Windows Phone Metro",
    description: "Flat, tile-first Metro-inspired interface theme",
    tags: [
      ...new Set([
        ...(SlateCyanTheme.metadata.tags ?? []),
        "metro",
        "windows-phone",
        "flat",
      ]),
    ],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  colorScheme: {
    ...SlateCyanTheme.colorScheme,
    primary: "#00AEEF",
    onPrimary: "#00151F",
    primaryContainer: "#0078D7",
    onPrimaryContainer: "#000508",
    secondary: "#9DB2C4",
    onSecondary: "#001A33",
    tertiary: "#4DC3F5",
    onTertiary: "#001021",
    background: "#000000",
    onBackground: "#F0F8FF",
    surface: "#0F0F0F",
    onSurface: "#F0F8FF",
    onTertiaryContainer: "#020608",
    onError: "#1F1F1F",
    surfaceVariant: "#1F1F1F",
},
  effects: {
    ...SlateCyanTheme.effects,
    metallic: {
      enabled: false,
      variant: MetallicVariant.TITANIUM,
      gradient: getMetallicGradient(MetallicVariant.TITANIUM),
      intensity: 0,
    },
  },
  adaptation: WindowsPhoneMetroAdaptation,
};

/**
 * LCARS Theme - Starship-console inspired color and panel language
 */
export const LCARSTheme: Theme = {
  schemaVersion: 2,
  ...RoyalBronzeTheme,
  metadata: {
    ...RoyalBronzeTheme.metadata,
    id: "lcars",
    name: "LCARS",
    description:
      "LCARS-inspired interface with warm rails and compact controls",
    tags: [
      ...new Set([
        ...(RoyalBronzeTheme.metadata.tags ?? []),
        "lcars",
        "sci-fi",
        "console",
      ]),
    ],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  colorScheme: {
    ...RoyalBronzeTheme.colorScheme,
    primary: "#F2A65A",
    onPrimary: "#1B0E24",
    primaryContainer: "#CC7A2B",
    onPrimaryContainer: "#3D1F00",
    secondary: "#C5678D",
    onSecondary: "#2B1224",
    tertiary: "#A485F7",
    onTertiary: "#170F2E",
    background: "#000000",
    onBackground: "#F3E9FF",
    surface: "#1C132A",
    onSurface: "#F3E9FF",
    outline: "#795A89",
},
  effects: {
    ...RoyalBronzeTheme.effects,
    metallic: {
      enabled: false,
      variant: MetallicVariant.BRONZE,
      gradient: getMetallicGradient(MetallicVariant.BRONZE),
      intensity: 0,
    },
  },
  adaptation: LCARSAdaptation,
};

/**
 * Art Nouveau Theme - Organic curves, botanical accents, and decorative linework.
 */
export const ArtNouveauTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "art-nouveau",
    name: "Art Nouveau",
    description:
      "Organic curves, botanical accents, and decorative linework with a warm natural palette",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["iconic", "organic", "botanical", "warm"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: false,
  colorScheme: {
    primary: "#7B5737",
    onPrimary: "#FFF7EE",
    primaryContainer: "#D9C2A9",
    onPrimaryContainer: "#352214",
    secondary: "#71915D",
    onSecondary: "#0D2500",
    secondaryContainer: "#CFE4BF",
    onSecondaryContainer: "#24371A",
    tertiary: "#C3764B",
    onTertiary: "#391800",
    tertiaryContainer: "#F1C9AF",
    onTertiaryContainer: "#43210D",
    error: "#BA1A1A",
    onError: "#FFFFFF",
    errorContainer: "#FFDAD6",
    onErrorContainer: "#410002",
    background: "#F6F0E6",
    onBackground: "#2C2218",
    surface: "#FFF8EE",
    onSurface: "#2C2218",
    surfaceVariant: "#E7D8C7",
    onSurfaceVariant: "#584638",
    outline: "#8A7461",
    outlineVariant: "#CBB8A5",
    scrim: "#000000",
    inverseSurface: "#372C22",
    inverseOnSurface: "#FDEDDD",
    inversePrimary: "#E7C8A8",
  },
  effects: {
    shadows: {
      enabled: true,
      elevation: 2,
      blur: 6,
      color: "#3A281A26",
    },
    shimmer: {
      enabled: true,
      speed: 6,
      intensity: 0.18,
      angle: 115,
    },
  },
  typography: {
    fontFamily: '"Cormorant Garamond", "Times New Roman", serif',
    fontSize: {
      small: 13,
      medium: 16,
      large: 21,
      xlarge: 30,
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      bold: 700,
    },
    lineHeight: 1.55,
    letterSpacing: 0.1,
  },
  adaptation: ArtNouveauAdaptation,
};

/**
 * Art Deco Theme - Geometric symmetry with premium high-contrast finishes.
 */
export const ArtDecoTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "art-deco",
    name: "Art Deco",
    description:
      "Geometric symmetry, stepped motifs, and premium gold-black-ivory contrast",
    author: "Ktheme",
    version: "1.0.0",
    tags: ["iconic", "geometric", "luxury", "high-contrast"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#D4AF37",
    onPrimary: "#1A1405",
    primaryContainer: "#8F7121",
    onPrimaryContainer: "#FFFEF9",
    secondary: "#F4E7CF",
    onSecondary: "#221A0A",
    secondaryContainer: "#3A3222",
    onSecondaryContainer: "#F4E7CF",
    tertiary: "#5E5E6A",
    onTertiary: "#F6EAD1",
    tertiaryContainer: "#2A2A2E",
    onTertiaryContainer: "#F2E2B2",
    error: "#FFB4AB",
    onError: "#690005",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",
    background: "#0B0A0A",
    onBackground: "#F3E8D0",
    surface: "#141314",
    onSurface: "#F3E8D0",
    surfaceVariant: "#232124",
    onSurfaceVariant: "#C9BDA2",
    outline: "#9E8A63",
    outlineVariant: "#4B4332",
    scrim: "#000000",
    inverseSurface: "#F3E8D0",
    inverseOnSurface: "#171311",
    inversePrimary: "#7A5F1D",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.GOLD,
      gradient: getMetallicGradient(MetallicVariant.GOLD),
      intensity: 0.86,
    },
    shadows: {
      enabled: true,
      elevation: 6,
      blur: 14,
      color: "#00000088",
    },
    shimmer: {
      enabled: true,
      speed: 3,
      intensity: 0.4,
      angle: 90,
    },
  },
  typography: {
    fontFamily: '"Futura", "Avenir Next", "Arial", sans-serif',
    fontSize: {
      small: 12,
      medium: 16,
      large: 22,
      xlarge: 34,
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 600,
      bold: 800,
    },
    lineHeight: 1.4,
    letterSpacing: 0.35,
  },
  adaptation: ArtDecoAdaptation,
};

/**
 * LCARS — TNG Theme - Canonical TNG LCARS palette (Okuda orange, peach, lilac, periwinkle, mauve) on a pure black field, strict pill geometry; titles left-aligned with numeric code
 *
 * Canonical theme (lcars-tng.json); engine preset generated from the
 * JSON for the K13 design-doc audit so the shared registry (and the
 * README catalog it generates) covers every canonical theme. The JSON
 * file stays canonical.
 */
export const LcarsTngTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "lcars-tng",
    name: "LCARS \u2014 TNG",
    description: "Canonical TNG LCARS palette (Okuda orange, peach, lilac, periwinkle, mauve) on a pure black field, strict pill geometry; titles left-aligned with numeric code",
    author: "Linkpoint",
    version: "1.0.0",
    tags: [
      "dark",
      "sci-fi",
      "lcars",
      "console",
      "tng",
    ],
    createdAt: "2026-04-27T00:00:00.000Z",
    updatedAt: "2026-11-28T00:00:00.000Z",
  },
  darkMode: true,
  colorScheme: {
    error: "#FF0000",
    onError: "#000000",
    errorContainer: "#000000",
    onErrorContainer: "#FF6666",
    primary: "#FF9900",
    onPrimary: "#000000",
    primaryContainer: "#FFCC99",
    onPrimaryContainer: "#000000",
    secondary: "#CC99CC",
    onSecondary: "#000000",
    secondaryContainer: "#9999CC",
    onSecondaryContainer: "#000000",
    tertiary: "#CC6699",
    onTertiary: "#000000",
    tertiaryContainer: "#9999FF",
    onTertiaryContainer: "#000000",
    background: "#000000",
    onBackground: "#FFCC99",
    surface: "#000000",
    onSurface: "#FFCC99",
    surfaceVariant: "#1F1F3D",
    onSurfaceVariant: "#FFCC99",
    outline: "#FF9900",
    outlineVariant: "#CC99CC",
    scrim: "#000000",
    inverseSurface: "#FFCC99",
    inverseOnSurface: "#000000",
    inversePrimary: "#FF9900",
  },
  effects: {
    metallic: {
      enabled: false,
      variant: MetallicVariant.BRONZE,
      gradient: {
        base: "#CD7F32",
        highlight: "#D99952",
        shadow: "#6B4423",
        shimmer: "#F0D9C0",
      },
      intensity: 0,
    },
    shadows: {
      enabled: false,
      elevation: 0,
      blur: 0,
      color: "#00000000",
    },
  },
  typography: {
    fontFamily: "'Antonio', 'Oswald', 'Helvetica Neue', sans-serif",
    fontSize: {
      small: 12,
      medium: 16,
      large: 22,
      xlarge: 32,
    },
    fontWeight: {
      light: 400,
      regular: 500,
      medium: 600,
      bold: 700,
    },
    lineHeight: 1.2,
    letterSpacing: 1.1,
  },
  adaptation: {
    layout: {
      density: "compact",
      cornerStyle: "pill",
      spacingScale: 0.92,
      panelStyle: "flat",
      navigationStyle: "rail",
      accessibility: {
        landmarks: {
          main: "main",
          nav: "navigation",
          header: "header",
          footer: "footer",
        },
        naming: {
          strategy: "native",
          main: "Main Content",
          nav: "Primary Navigation",
          header: "Application Header",
          footer: "Footer",
        },
        keyboard: {
          order: "document",
          focusPolicy: "native",
          trapFocusWithinModals: true,
        },
        liveRegion: {
          mode: "polite",
          atomic: true,
          relevant: "additions",
        },
      },
    },
    icons: {
      family: "custom",
      style: "filled",
      sizeScale: 0.95,
      strokeWidth: 0,
      cornerStyle: "rounded",
    },
    componentOverrides: [
      {
        selector: ".lcars-bar",
        styles: {
          "border-top-left-radius": 48,
          "border-bottom-left-radius": 48,
          "padding-inline": 16,
          "letter-spacing": 1.1,
          "text-transform": "uppercase",
        },
      },
      {
        selector: ".lcars-panel",
        styles: {
          display: "grid",
          "grid-template-columns": "220px 1fr",
          gap: 10,
        },
      },
      {
        selector: ".btn",
        styles: {
          "border-radius": 0,
          "border-top-left-radius": 22,
          "border-bottom-left-radius": 22,
          "text-transform": "uppercase",
          "letter-spacing": "1.5px",
          "font-weight": 700,
        },
      },
      {
        selector: ".chip",
        styles: {
          "border-radius": 0,
          "text-transform": "uppercase",
          "letter-spacing": "1px",
          "font-weight": 700,
        },
      },
    ],
    desktopAdaptation: {
      windowChrome: {
        titleBarHeight: 26,
        headerStyle: "lcars-elbow",
        cornerStyle: "pill",
        panelRadius: 18,
        controlRadius: 999,
        borderWidth: 1,
        shadow: "0 14px 36px rgba(0,0,0,0.5)",
      },
      menuBar: {
        height: 28,
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        dropdownRadius: 18,
        dropdownShadow: "0 12px 28px rgba(0,0,0,0.4)",
      },
      taskbar: {
        height: 40,
        buttonRadius: 999,
        dockAlignment: "left",
        quickChatBorderRadius: 999,
      },
      cameraHud: {
        panelRadius: 18,
        buttonRadius: 999,
        shadow: "0 8px 20px rgba(0,0,0,0.3)",
      },
      sweep: {
        elbowWidth: 30,
        titleCapRadius: "999px",
        accentBand: "primary",
        showElbowBar: true,
      },
    },
  },
};

/**
 * Metro Cyan Theme - High-contrast Windows Phone Metro variant on a pure black field with vivid cyan tile accent
 *
 * Canonical theme (metro-cyan.json); engine preset generated from the
 * JSON for the K13 design-doc audit so the shared registry (and the
 * README catalog it generates) covers every canonical theme. The JSON
 * file stays canonical.
 */
export const MetroCyanTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "metro-cyan",
    name: "Metro Cyan",
    description: "High-contrast Windows Phone Metro variant on a pure black field with vivid cyan tile accent",
    author: "Linkpoint",
    version: "1.0.0",
    tags: [
      "dark",
      "metro",
      "windows-phone",
      "flat",
      "tile",
      "modern",
    ],
    createdAt: "2026-04-27T00:00:00.000Z",
    updatedAt: "2026-11-28T00:00:00.000Z",
  },
  darkMode: true,
  colorScheme: {
    error: "#F13B4A",
    onError: "#181818",
    errorContainer: "#7A0810",
    onErrorContainer: "#FFD9DC",
    primary: "#00AEEF",
    onPrimary: "#001A33",
    primaryContainer: "#0078D7",
    onPrimaryContainer: "#000508",
    secondary: "#2D89EF",
    onSecondary: "#001A33",
    secondaryContainer: "#005A9E",
    onSecondaryContainer: "#E8F0F5",
    tertiary: "#00CC6A",
    onTertiary: "#001A0D",
    tertiaryContainer: "#007A40",
    onTertiaryContainer: "#D9FFEC",
    background: "#000000",
    onBackground: "#F0F8FF",
    surface: "#0F0F0F",
    onSurface: "#F0F8FF",
    surfaceVariant: "#3D4854",
    onSurfaceVariant: "#B8CAD6",
    outline: "#AAAAAA",
    outlineVariant: "#222222",
    scrim: "#000000",
    inverseSurface: "#FFFFFF",
    inverseOnSurface: "#000000",
    inversePrimary: "#0080A0",
  },
  effects: {
    metallic: {
      enabled: false,
      variant: MetallicVariant.TITANIUM,
      gradient: {
        base: "#878681",
        highlight: "#BDBBB8",
        shadow: "#4A4A48",
        shimmer: "#D0CFCC",
      },
      intensity: 0,
    },
    shadows: {
      enabled: false,
      elevation: 0,
      blur: 0,
      color: "#00000000",
    },
  },
  typography: {
    fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
    fontSize: {
      small: 12,
      medium: 16,
      large: 22,
      xlarge: 36,
    },
    fontWeight: {
      light: 200,
      regular: 300,
      medium: 400,
      bold: 600,
    },
    lineHeight: 1.3,
    letterSpacing: 0,
  },
  adaptation: {
    layout: {
      density: "spacious",
      cornerStyle: "sharp",
      spacingScale: 1.25,
      panelStyle: "flat",
      navigationStyle: "pivot",
      accessibility: {
        landmarks: {
          main: "main",
          nav: "navigation",
          header: "header",
          footer: "footer",
        },
        naming: {
          strategy: "native",
          main: "Main Content",
          nav: "Primary Navigation",
          header: "Application Header",
          footer: "Footer",
        },
        keyboard: {
          order: "document",
          focusPolicy: "native",
          trapFocusWithinModals: true,
        },
        liveRegion: {
          mode: "polite",
          atomic: true,
          relevant: "additions",
        },
      },
    },
    icons: {
      family: "fluent",
      style: "line",
      sizeScale: 1,
      strokeWidth: 1.6,
      cornerStyle: "sharp",
    },
    componentOverrides: [
      {
        selector: ".tile-grid",
        styles: {
          gap: 8,
          "grid-auto-rows": 92,
        },
      },
      {
        selector: ".tile",
        styles: {
          "border-radius": 0,
          "text-transform": "lowercase",
        },
      },
      {
        selector: ".btn",
        styles: {
          "border-radius": 0,
          "font-weight": 300,
          "letter-spacing": "0.5px",
        },
      },
      {
        selector: ".display-heading",
        styles: {
          "font-weight": 200,
          "letter-spacing": "-0.5px",
          "text-transform": "lowercase",
        },
      },
      {
        selector: ".chip",
        styles: {
          "border-radius": 0,
          "text-transform": "lowercase",
          "font-weight": 300,
        },
      },
    ],
    desktopAdaptation: {
      windowChrome: {
        titleBarHeight: 26,
        headerStyle: "standard",
        cornerStyle: "sharp",
        panelRadius: 0,
        controlRadius: 0,
        borderWidth: 1,
        shadow: "0 14px 36px rgba(0,0,0,0.5)",
      },
      menuBar: {
        height: 28,
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        dropdownRadius: 0,
        dropdownShadow: "0 12px 28px rgba(0,0,0,0.4)",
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
        shadow: "0 8px 20px rgba(0,0,0,0.3)",
      },
      sweep: {
        elbowWidth: 30,
        titleCapRadius: "0px",
        accentBand: "primary",
        showElbowBar: true,
      },
    },
  },
};

/**
 * Stargate Atlantis Theme - Atlantean blue glass and bronze with Art Deco geometry and Frank Lloyd Wright prairie banding
 *
 * Canonical theme (stargate-atlantis.json); engine preset generated from the
 * JSON for the K13 design-doc audit so the shared registry (and the
 * README catalog it generates) covers every canonical theme. The JSON
 * file stays canonical.
 */
export const StargateAtlantisTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "stargate-atlantis",
    name: "Stargate Atlantis",
    description: "Atlantean blue glass and bronze with Art Deco geometry and Frank Lloyd Wright prairie banding",
    author: "Linkpoint",
    version: "1.0.0",
    tags: [
      "dark",
      "sci-fi",
      "stargate",
      "atlantis",
      "art-deco",
      "wright",
      "prairie",
      "ornate",
    ],
    createdAt: "2026-04-27T00:00:00.000Z",
    updatedAt: "2026-11-25T00:00:00.000Z",
  },
  darkMode: true,
  colorScheme: {
    error: "#C66866",
    onError: "#2A0A0A",
    errorContainer: "#6B1F1F",
    onErrorContainer: "#FFD9D9",
    primary: "#C4A062",
    onPrimary: "#0B1B2E",
    primaryContainer: "#8A6E3D",
    onPrimaryContainer: "#FFF9ED",
    secondary: "#6FCFE8",
    onSecondary: "#001E2B",
    secondaryContainer: "#1A4E66",
    onSecondaryContainer: "#D6F4FF",
    tertiary: "#E8D7A3",
    onTertiary: "#2A2008",
    tertiaryContainer: "#7A6638",
    onTertiaryContainer: "#FFF8E0",
    background: "#0B1B2E",
    onBackground: "#E8EFF7",
    surface: "#133355",
    onSurface: "#E8EFF7",
    surfaceVariant: "#1A4068",
    onSurfaceVariant: "#8FB0CC",
    outline: "#C4A062",
    outlineVariant: "#1F4E7A",
    scrim: "#000000",
    inverseSurface: "#E8EFF7",
    inverseOnSurface: "#0B1B2E",
    inversePrimary: "#7A5F2A",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.BRONZE,
      gradient: {
        base: "#C4A062",
        highlight: "#E8D7A3",
        shadow: "#5C3D1F",
        shimmer: "#F0E2B8",
      },
      intensity: 0.6,
    },
    shadows: {
      enabled: true,
      elevation: 3,
      blur: 6,
      color: "#00000088",
    },
    blur: {
      enabled: false,
      radius: 0,
    },
    shimmer: {
      enabled: true,
      speed: 6,
      intensity: 0.2,
      angle: 180,
    },
    gradients: {
      enabled: true,
      angle: 180,
      stops: [
        {
          offset: 0,
          color: "#0B1B2E",
        },
        {
          offset: 0.42,
          color: "#0B1B2E",
        },
        {
          offset: 0.425,
          color: "#1F4E7A",
        },
        {
          offset: 0.43,
          color: "#0B1B2E",
        },
        {
          offset: 0.56,
          color: "#0B1B2E",
        },
        {
          offset: 0.565,
          color: "#1F4E7A",
        },
        {
          offset: 0.57,
          color: "#0B1B2E",
        },
        {
          offset: 1,
          color: "#0B1B2E",
        },
      ],
    },
  },
  typography: {
    fontFamily: "'Inter', system-ui, sans-serif",
    displayFontFamily: "'Cinzel', 'Trajan Pro', serif",
    fontSize: {
      small: 12,
      medium: 16,
      large: 20,
      xlarge: 28,
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      bold: 600,
    },
    lineHeight: 1.5,
    letterSpacing: 0.04,
  },
  adaptation: {
    layout: {
      density: "comfortable",
      cornerStyle: "sharp",
      spacingScale: 1,
      panelStyle: "flat",
      navigationStyle: "tabs",
      accessibility: {
        landmarks: {
          main: "main",
          nav: "navigation",
          header: "header",
          footer: "footer",
        },
        naming: {
          strategy: "native",
          main: "Main Content",
          nav: "Primary Navigation",
          header: "Application Header",
          footer: "Footer",
        },
        keyboard: {
          order: "document",
          focusPolicy: "native",
          trapFocusWithinModals: true,
        },
        liveRegion: {
          mode: "polite",
          atomic: true,
          relevant: "additions",
        },
      },
    },
    icons: {
      family: "custom",
      style: "line",
      sizeScale: 1,
      strokeWidth: 1.5,
      cornerStyle: "sharp",
    },
    componentOverrides: [
      {
        selector: ".panel",
        styles: {
          "border-radius": 0,
          border: "1px solid #C4A062",
          "border-top-width": 2,
          "box-shadow": "inset 0 1px 0 rgba(232,215,163,0.25), 0 4px 0 rgba(0,0,0,0.4)",
        },
      },
      {
        selector: ".btn",
        styles: {
          "border-radius": 0,
          "text-transform": "uppercase",
          "letter-spacing": "0.14em",
          "font-weight": 600,
        },
      },
      {
        selector: ".display-heading",
        styles: {
          "font-family": "'Cinzel', 'Trajan Pro', serif",
          "text-transform": "uppercase",
          "letter-spacing": "0.18em",
          color: "#C4A062",
        },
      },
      {
        selector: ".prairie-band",
        styles: {
          background: "repeating-linear-gradient(180deg, transparent 0 42%, rgba(196,160,98,0.06) 42% 43%, transparent 43% 56%, rgba(196,160,98,0.04) 56% 57%, transparent 57% 100%)",
        },
      },
    ],
    desktopAdaptation: {
      windowChrome: {
        titleBarHeight: 26,
        headerStyle: "standard",
        cornerStyle: "sharp",
        panelRadius: 0,
        controlRadius: 0,
        borderWidth: 1,
        shadow: "0 14px 36px rgba(0,0,0,0.5)",
      },
      menuBar: {
        height: 28,
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        dropdownRadius: 0,
        dropdownShadow: "0 12px 28px rgba(0,0,0,0.4)",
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
        shadow: "0 8px 20px rgba(0,0,0,0.3)",
      },
      sweep: {
        elbowWidth: 30,
        titleCapRadius: "0px",
        accentBand: "primary",
        showElbowBar: true,
      },
    },
  },
};

/**
 * Stargate SG-1 Theme - Iris-bronze and event-horizon teal — warm gate-room console feel with restrained neon accents
 *
 * Canonical theme (stargate-sg1.json); engine preset generated from the
 * JSON for the K13 design-doc audit so the shared registry (and the
 * README catalog it generates) covers every canonical theme. The JSON
 * file stays canonical.
 */
export const StargateSg1Theme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "stargate-sg1",
    name: "Stargate SG-1",
    description: "Iris-bronze and event-horizon teal \u2014 warm gate-room console feel with restrained neon accents",
    author: "Linkpoint",
    version: "1.0.0",
    tags: [
      "dark",
      "sci-fi",
      "stargate",
      "console",
      "metallic",
    ],
    createdAt: "2026-04-27T00:00:00.000Z",
    updatedAt: "2026-11-25T00:00:00.000Z",
  },
  darkMode: true,
  colorScheme: {
    error: "#FF6B6B",
    onError: "#2A0A0A",
    errorContainer: "#7A1F1F",
    onErrorContainer: "#FFD9D9",
    primary: "#FFC15A",
    onPrimary: "#1A0E04",
    primaryContainer: "#B07820",
    onPrimaryContainer: "#251800",
    secondary: "#4FE0FF",
    onSecondary: "#001E2B",
    secondaryContainer: "#0E5D78",
    onSecondaryContainer: "#D6F4FF",
    tertiary: "#B85AFF",
    onTertiary: "#1B0033",
    tertiaryContainer: "#5C2B80",
    onTertiaryContainer: "#F0DAFF",
    background: "#04141C",
    onBackground: "#E8F4FF",
    surface: "#0E2C3E",
    onSurface: "#E8F4FF",
    surfaceVariant: "#143A52",
    onSurfaceVariant: "#94B5C9",
    outline: "#71AFCD",
    outlineVariant: "#1A4359",
    scrim: "#000000",
    inverseSurface: "#E8F4FF",
    inverseOnSurface: "#04141C",
    inversePrimary: "#8A6128",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.GOLD,
      gradient: {
        base: "#FFC15A",
        highlight: "#FFD789",
        shadow: "#8A5F28",
        shimmer: "#FFE9B0",
      },
      intensity: 0.7,
    },
    shadows: {
      enabled: true,
      elevation: 4,
      blur: 10,
      color: "#00000077",
    },
    blur: {
      enabled: true,
      radius: 14,
    },
    shimmer: {
      enabled: true,
      speed: 4,
      intensity: 0.35,
      angle: 130,
    },
    overlays: {
      enabled: true,
      color: "#4FE0FF",
      opacity: 0.12,
      blendMode: "screen",
    },
  },
  typography: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: {
      small: 12,
      medium: 16,
      large: 20,
      xlarge: 28,
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      bold: 700,
    },
    lineHeight: 1.5,
    letterSpacing: 0,
  },
  adaptation: {
    desktopAdaptation: {
      windowChrome: {
        titleBarHeight: 26,
        headerStyle: "standard",
        cornerStyle: "rounded",
        panelRadius: 10,
        controlRadius: 8,
        borderWidth: 1,
        shadow: "0 14px 36px rgba(0,0,0,0.5)",
      },
      menuBar: {
        height: 28,
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        dropdownRadius: 10,
        dropdownShadow: "0 12px 28px rgba(0,0,0,0.4)",
      },
      taskbar: {
        height: 40,
        buttonRadius: 8,
        dockAlignment: "left",
        quickChatBorderRadius: 8,
      },
      cameraHud: {
        panelRadius: 10,
        buttonRadius: 8,
        shadow: "0 8px 20px rgba(0,0,0,0.3)",
      },
      sweep: {
        elbowWidth: 30,
        titleCapRadius: "10px",
        accentBand: "primary",
        showElbowBar: true,
      },
    },
  },
};

/**
 * LCARS Okuda Blue Theme - LCARS variant in Okuda ice blue with pale purple and gold on a dark aubergine field, strict pill geometry
 *
 * Canonical theme (lcars-blue.json); engine preset generated from the
 * JSON for the K18 mint (Joe's X1 ruling) so the shared registry (and
 * the README catalog it generates) covers every canonical theme. The
 * JSON file stays canonical.
 */
export const LcarsBlueTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "lcars-blue",
    name: "LCARS Okuda Blue",
    description: "LCARS variant in Okuda ice blue with pale purple and gold on a dark aubergine field, strict pill geometry",
    author: "Linkpoint",
    version: "1.0.0",
    tags: [
      "dark",
      "sci-fi",
      "lcars",
      "console",
      "blue",
    ],
    createdAt: "2026-11-30T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  darkMode: true,
  colorScheme: {
    error: "#FF4444",
    onError: "#0C0814",
    errorContainer: "#5C1218",
    onErrorContainer: "#FFD9D9",
    primary: "#5599FF",
    onPrimary: "#0C0814",
    primaryContainer: "#3164CA",
    onPrimaryContainer: "#F0E6FF",
    secondary: "#CC99FF",
    onSecondary: "#0C0814",
    secondaryContainer: "#4A2E73",
    onSecondaryContainer: "#F0E6FF",
    tertiary: "#FF9900",
    onTertiary: "#0C0814",
    tertiaryContainer: "#7A4D00",
    onTertiaryContainer: "#FFE8CC",
    background: "#0C0814",
    onBackground: "#F0E6FF",
    surface: "#161024",
    onSurface: "#F0E6FF",
    surfaceVariant: "#281E3D",
    onSurfaceVariant: "#C5B5E6",
    outline: "#7A6AA8",
    outlineVariant: "#3D305C",
    scrim: "#000000",
    inverseSurface: "#F0E6FF",
    inverseOnSurface: "#0C0814",
    inversePrimary: "#3164CA",
  },
  effects: {
    metallic: {
      enabled: false,
      variant: MetallicVariant.BRONZE,
      gradient: {
        base: "#CD7F32",
        highlight: "#D99952",
        shadow: "#6B4423",
        shimmer: "#F0D9C0",
      },
      intensity: 0,
    },
    shadows: {
      enabled: false,
      elevation: 0,
      blur: 0,
      color: "#00000000",
    },
  },
  typography: {
    fontFamily: "'Antonio', 'Oswald', 'Helvetica Neue', sans-serif",
    fontSize: {
      small: 12,
      medium: 16,
      large: 22,
      xlarge: 32,
    },
    fontWeight: {
      light: 400,
      regular: 500,
      medium: 600,
      bold: 700,
    },
    lineHeight: 1.2,
    letterSpacing: 1.1,
  },
  adaptation: {
    layout: {
      density: "compact",
      cornerStyle: "pill",
      spacingScale: 0.92,
      panelStyle: "flat",
      navigationStyle: "rail",
      accessibility: {
        landmarks: {
          main: "main",
          nav: "navigation",
          header: "header",
          footer: "footer",
        },
        naming: {
          strategy: "native",
          main: "Main Content",
          nav: "Primary Navigation",
          header: "Application Header",
          footer: "Footer",
        },
        keyboard: {
          order: "document",
          focusPolicy: "native",
          trapFocusWithinModals: true,
        },
        liveRegion: {
          mode: "polite",
          atomic: true,
          relevant: "additions",
        },
      },
    },
    icons: {
      family: "custom",
      style: "filled",
      sizeScale: 0.95,
      strokeWidth: 0,
      cornerStyle: "rounded",
    },
    componentOverrides: [
      {
        selector: ".lcars-bar",
        styles: {
          "border-top-left-radius": 48,
          "border-bottom-left-radius": 48,
          "padding-inline": 16,
          "letter-spacing": 1.1,
          "text-transform": "uppercase",
        },
      },
      {
        selector: ".lcars-panel",
        styles: {
          display: "grid",
          "grid-template-columns": "220px 1fr",
          gap: 10,
        },
      },
      {
        selector: ".btn",
        styles: {
          "border-radius": 0,
          "border-top-left-radius": 22,
          "border-bottom-left-radius": 22,
          "text-transform": "uppercase",
          "letter-spacing": "1.5px",
          "font-weight": 700,
        },
      },
      {
        selector: ".chip",
        styles: {
          "border-radius": 0,
          "text-transform": "uppercase",
          "letter-spacing": "1px",
          "font-weight": 700,
        },
      },
    ],
    desktopAdaptation: {
      windowChrome: {
        titleBarHeight: 26,
        headerStyle: "lcars-elbow",
        cornerStyle: "pill",
        panelRadius: 18,
        controlRadius: 999,
        borderWidth: 1,
        shadow: "0 14px 36px rgba(0,0,0,0.5)",
      },
      menuBar: {
        height: 28,
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        dropdownRadius: 18,
        dropdownShadow: "0 12px 28px rgba(0,0,0,0.4)",
      },
      taskbar: {
        height: 40,
        buttonRadius: 999,
        dockAlignment: "left",
        quickChatBorderRadius: 999,
      },
      cameraHud: {
        panelRadius: 18,
        buttonRadius: 999,
        shadow: "0 8px 20px rgba(0,0,0,0.3)",
      },
      sweep: {
        elbowWidth: 30,
        titleCapRadius: "999px",
        accentBand: "primary",
        showElbowBar: true,
      },
    },
  },
};

/**
 * Metro Magenta Theme - High-contrast Windows Phone Metro variant on a pure black field with vivid magenta tile accent
 *
 * Canonical theme (metro-magenta.json); engine preset generated from the
 * JSON for the K18 mint (Joe's X1 ruling) so the shared registry (and
 * the README catalog it generates) covers every canonical theme. The
 * JSON file stays canonical.
 */
export const MetroMagentaTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "metro-magenta",
    name: "Metro Magenta",
    description: "High-contrast Windows Phone Metro variant on a pure black field with vivid magenta tile accent",
    author: "Linkpoint",
    version: "1.0.0",
    tags: [
      "dark",
      "metro",
      "windows-phone",
      "flat",
      "tile",
      "magenta",
    ],
    createdAt: "2026-11-30T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  darkMode: true,
  colorScheme: {
    error: "#FF3366",
    onError: "#000000",
    errorContainer: "#6B0E26",
    onErrorContainer: "#FFD9E2",
    primary: "#E0115F",
    onPrimary: "#FFFFFF",
    primaryContainer: "#A00040",
    onPrimaryContainer: "#FFFFFF",
    secondary: "#D80073",
    onSecondary: "#FFFFFF",
    secondaryContainer: "#6E0038",
    onSecondaryContainer: "#FFD9EC",
    tertiary: "#E0115F",
    onTertiary: "#FFFFFF",
    tertiaryContainer: "#7A0A33",
    onTertiaryContainer: "#FFD9E8",
    background: "#000000",
    onBackground: "#FFFFFF",
    surface: "#141414",
    onSurface: "#FFFFFF",
    surfaceVariant: "#282828",
    onSurfaceVariant: "#B3B3B3",
    outline: "#A66A80",
    outlineVariant: "#404040",
    scrim: "#000000",
    inverseSurface: "#FFFFFF",
    inverseOnSurface: "#000000",
    inversePrimary: "#A00040",
  },
  effects: {
    metallic: {
      enabled: false,
      variant: MetallicVariant.TITANIUM,
      gradient: {
        base: "#878681",
        highlight: "#BDBBB8",
        shadow: "#4A4A48",
        shimmer: "#D0CFCC",
      },
      intensity: 0,
    },
    shadows: {
      enabled: false,
      elevation: 0,
      blur: 0,
      color: "#00000000",
    },
  },
  typography: {
    fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
    fontSize: {
      small: 12,
      medium: 16,
      large: 22,
      xlarge: 36,
    },
    fontWeight: {
      light: 200,
      regular: 300,
      medium: 400,
      bold: 600,
    },
    lineHeight: 1.3,
    letterSpacing: 0,
  },
  adaptation: {
    layout: {
      density: "spacious",
      cornerStyle: "sharp",
      spacingScale: 1.25,
      panelStyle: "flat",
      navigationStyle: "pivot",
      accessibility: {
        landmarks: {
          main: "main",
          nav: "navigation",
          header: "header",
          footer: "footer",
        },
        naming: {
          strategy: "native",
          main: "Main Content",
          nav: "Primary Navigation",
          header: "Application Header",
          footer: "Footer",
        },
        keyboard: {
          order: "document",
          focusPolicy: "native",
          trapFocusWithinModals: true,
        },
        liveRegion: {
          mode: "polite",
          atomic: true,
          relevant: "additions",
        },
      },
    },
    icons: {
      family: "fluent",
      style: "line",
      sizeScale: 1,
      strokeWidth: 1.6,
      cornerStyle: "sharp",
    },
    componentOverrides: [
      {
        selector: ".tile-grid",
        styles: {
          gap: 8,
          "grid-auto-rows": 92,
        },
      },
      {
        selector: ".tile",
        styles: {
          "border-radius": 0,
          "text-transform": "lowercase",
        },
      },
      {
        selector: ".btn",
        styles: {
          "border-radius": 0,
          "font-weight": 300,
          "letter-spacing": "0.5px",
        },
      },
      {
        selector: ".display-heading",
        styles: {
          "font-weight": 200,
          "letter-spacing": "-0.5px",
          "text-transform": "lowercase",
        },
      },
      {
        selector: ".chip",
        styles: {
          "border-radius": 0,
          "text-transform": "lowercase",
          "font-weight": 300,
        },
      },
    ],
    desktopAdaptation: {
      windowChrome: {
        titleBarHeight: 26,
        headerStyle: "standard",
        cornerStyle: "sharp",
        panelRadius: 0,
        controlRadius: 0,
        borderWidth: 1,
        shadow: "0 14px 36px rgba(0,0,0,0.5)",
      },
      menuBar: {
        height: 28,
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        dropdownRadius: 0,
        dropdownShadow: "0 12px 28px rgba(0,0,0,0.4)",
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
        shadow: "0 8px 20px rgba(0,0,0,0.3)",
      },
      sweep: {
        elbowWidth: 30,
        titleCapRadius: "0px",
        accentBand: "primary",
        showElbowBar: true,
      },
    },
  },
};

/**
 * Metro Zune Theme - Full Zune design: black field, Segoe light lowercase pivot headers, one orange accent, no chrome — typography is the interface
 *
 * Canonical theme (metro-zune.json); engine preset generated from the
 * JSON for the K20 promotion (Joe's X3 ruling) so the shared registry
 * (and the README catalog it generates) covers every canonical theme.
 * The JSON file stays canonical.
 */
export const MetroZuneTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "metro-zune",
    name: "Metro Zune",
    description: "Full Zune design: black field, Segoe light lowercase pivot headers, one orange accent, no chrome \u2014 typography is the interface",
    author: "Linkpoint",
    version: "1.0.0",
    tags: [
      "metro",
      "zune",
      "dark",
      "flat",
      "pivot",
      "modern",
    ],
    createdAt: "2026-11-28T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  darkMode: true,
  colorScheme: {
    error: "#E81123",
    onError: "#FFFFFF",
    errorContainer: "#5C0A12",
    onErrorContainer: "#FFFFFF",
    primary: "#F09609",
    onPrimary: "#000000",
    primaryContainer: "#9F6306",
    onPrimaryContainer: "#FFFFFF",
    secondary: "#CCCCCC",
    onSecondary: "#000000",
    secondaryContainer: "#242424",
    onSecondaryContainer: "#FFFFFF",
    tertiary: "#999999",
    onTertiary: "#000000",
    tertiaryContainer: "#333333",
    onTertiaryContainer: "#FFFFFF",
    background: "#000000",
    onBackground: "#FFFFFF",
    surface: "#000000",
    onSurface: "#FFFFFF",
    surfaceVariant: "#242424",
    onSurfaceVariant: "#CCCCCC",
    outline: "#7D7D7D",
    outlineVariant: "#333333",
    scrim: "#000000",
    inverseSurface: "#FFFFFF",
    inverseOnSurface: "#000000",
    inversePrimary: "#9F6306",
  },
  effects: {
    metallic: {
      enabled: false,
      variant: MetallicVariant.TITANIUM,
      gradient: {
        base: "#878681",
        highlight: "#BDBBB8",
        shadow: "#4A4A48",
        shimmer: "#D0CFCC",
      },
      intensity: 0,
    },
    shadows: {
      enabled: false,
      elevation: 0,
      blur: 0,
      color: "#00000000",
    },
  },
  typography: {
    fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
    fontSize: {
      small: 12,
      medium: 16,
      large: 22,
      xlarge: 48,
    },
    fontWeight: {
      light: 200,
      regular: 300,
      medium: 400,
      bold: 600,
    },
    lineHeight: 1.3,
    letterSpacing: 0,
  },
  adaptation: {
    layout: {
      density: "spacious",
      cornerStyle: "sharp",
      spacingScale: 1.25,
      panelStyle: "flat",
      navigationStyle: "pivot",
      accessibility: {
        landmarks: {
          main: "main",
          nav: "navigation",
          header: "header",
          footer: "footer",
        },
        naming: {
          strategy: "native",
          main: "Main Content",
          nav: "Primary Navigation",
          header: "Application Header",
          footer: "Footer",
        },
        keyboard: {
          order: "document",
          focusPolicy: "native",
          trapFocusWithinModals: true,
        },
        liveRegion: {
          mode: "polite",
          atomic: true,
          relevant: "additions",
        },
      },
    },
    icons: {
      family: "fluent",
      style: "line",
      sizeScale: 1,
      strokeWidth: 1.6,
      cornerStyle: "sharp",
    },
    componentOverrides: [
      {
        selector: ".tile-grid",
        styles: {
          gap: 8,
          "grid-auto-rows": 92,
        },
      },
      {
        selector: ".tile",
        styles: {
          "border-radius": 0,
          "text-transform": "lowercase",
          background: "primary",
        },
      },
      {
        selector: ".btn",
        styles: {
          "border-radius": 0,
          "font-weight": 300,
          "letter-spacing": "0.5px",
        },
      },
      {
        selector: ".display-heading",
        styles: {
          "font-weight": 200,
          "letter-spacing": "-0.5px",
          "text-transform": "lowercase",
        },
      },
      {
        selector: ".chip",
        styles: {
          "border-radius": 0,
          "text-transform": "lowercase",
          "font-weight": 300,
        },
      },
    ],
    desktopAdaptation: {
      windowChrome: {
        titleBarHeight: 26,
        headerStyle: "standard",
        cornerStyle: "sharp",
        panelRadius: 0,
        controlRadius: 0,
        borderWidth: 1,
        shadow: "0 14px 36px rgba(0,0,0,0.5)",
      },
      menuBar: {
        height: 28,
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        dropdownRadius: 0,
        dropdownShadow: "0 12px 28px rgba(0,0,0,0.4)",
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
        shadow: "0 8px 20px rgba(0,0,0,0.3)",
      },
      sweep: {
        elbowWidth: 30,
        titleCapRadius: "0px",
        accentBand: "primary",
        showElbowBar: true,
      },
    },
  },
};

export const SharedPresetThemeIds = [...SHARED_PRESET_IDS];
/**
 * All preset themes
 */
/**
 * Linkpoint Gold Theme
 */
export const LinkpointGoldTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "linkpoint-gold",
    name: "Linkpoint Gold",
    description:
      "Signature Linkpoint UI kit theme featuring high-contrast gold metallic accents",
    author: "Linkpoint & Ktheme",
    version: "1.0.0",
    tags: ["metallic", "linkpoint", "dark", "gold"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#D4AF37",
    onPrimary: "#0A0D14",
    primaryContainer: "#856D34",
    onPrimaryContainer: "#FFF8DC",
    secondary: "#818CF8",
    onSecondary: "#0A0D14",
    secondaryContainer: "#312E81",
    onSecondaryContainer: "#E0E7FF",
    tertiary: "#38BDF8",
    onTertiary: "#0A0D14",
    tertiaryContainer: "#075985",
    onTertiaryContainer: "#E0F2FE",
    error: "#EF4444",
    onError: "#1B1B1B",
    errorContainer: "#7F1D1D",
    onErrorContainer: "#FEE2E2",
    background: "#0A0D14",
    onBackground: "#F3F4F6",
    surface: "#141722",
    onSurface: "#F3F4F6",
    surfaceVariant: "#1F293D",
    onSurfaceVariant: "#9CA3AF",
    outline: "#7586A2",
    outlineVariant: "#1F293D",
    scrim: "#000000",
    inverseSurface: "#F3F4F6",
    inverseOnSurface: "#0A0D14",
    inversePrimary: "#856D34",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.GOLD,
      gradient: getMetallicGradient(MetallicVariant.GOLD),
      intensity: 0.85,
    },
    shadows: {
      enabled: true,
      elevation: 6,
      blur: 12,
      color: "#00000080",
    },
    shimmer: {
      enabled: true,
      speed: 2.5,
      intensity: 0.7,
      angle: 135,
    },
  },
};

/**
 * Linkpoint Cobalt Theme
 */
export const LinkpointCobaltTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    id: "linkpoint-cobalt",
    name: "Linkpoint Cobalt",
    description:
      "Deep cobalt blue metallic theme designed for high-density command consoles",
    author: "Linkpoint & Ktheme",
    version: "1.0.0",
    tags: ["metallic", "linkpoint", "cobalt", "dark"],
    createdAt: PRESET_CREATED_AT,
    updatedAt: PRESET_UPDATED_AT,
  },
  darkMode: true,
  colorScheme: {
    primary: "#38BDF8",
    onPrimary: "#030712",
    primaryContainer: "#0369A1",
    onPrimaryContainer: "#E0F2FE",
    secondary: "#818CF8",
    onSecondary: "#030712",
    secondaryContainer: "#3730A3",
    onSecondaryContainer: "#E0E7FF",
    tertiary: "#F43F5E",
    onTertiary: "#1D1D1D",
    tertiaryContainer: "#881337",
    onTertiaryContainer: "#FFE4E6",
    error: "#EF4444",
    onError: "#1B1B1B",
    errorContainer: "#7F1D1D",
    onErrorContainer: "#FEE2E2",
    background: "#030712",
    onBackground: "#F9FAFB",
    surface: "#111827",
    onSurface: "#F9FAFB",
    surfaceVariant: "#1F2937",
    onSurfaceVariant: "#9CA3AF",
    outline: "#8090A9",
    outlineVariant: "#1F2937",
    scrim: "#000000",
    inverseSurface: "#F9FAFB",
    inverseOnSurface: "#030712",
    inversePrimary: "#0369A1",
  },
  effects: {
    metallic: {
      enabled: true,
      variant: MetallicVariant.COBALT,
      gradient: getMetallicGradient(MetallicVariant.COBALT),
      intensity: 0.8,
    },
    shadows: {
      enabled: true,
      elevation: 4,
      blur: 10,
      color: "#00000080",
    },
    shimmer: {
      enabled: true,
      speed: 2.0,
      intensity: 0.65,
      angle: 135,
    },
  },
};

/**
 * Material Design 3 Theme - Material Design 3 baseline light scheme — Google design tokens v0.192 (seed #6750A4), m3.material.io. Dynamic-color roles with the tonal surface-container ladder; pairs with the compose layout.
 *
 * Canonical theme (material-design.json); engine preset generated from the
 * JSON for the K13 design-doc audit so the shared registry (and the
 * README catalog it generates) covers every canonical theme. The JSON
 * file stays canonical.
 *
 * K16: the engine type now represents the full JSON, so this preset
 * carries every role and effects block verbatim — nothing omitted.
 */
export const MaterialDesignTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    author: "Google (Material Design 3 baseline) / Ktheme",
    createdAt: "2026-11-29T00:00:00.000Z",
    description: "Material Design 3 baseline light scheme \u2014 Google design tokens v0.192 (seed #6750A4), m3.material.io. Dynamic-color roles with the tonal surface-container ladder; pairs with the compose layout.",
    id: "material-design",
    name: "Material Design 3",
    tags: [
      "material",
      "material-design-3",
      "m3",
      "light",
      "baseline",
      "roboto",
      "google",
    ],
    updatedAt: "2026-11-29T00:00:00.000Z",
    version: "1.0.0",
  },
  darkMode: false,
  colorScheme: {
    primary: "#6750A4",
    onPrimary: "#FFFFFF",
    primaryContainer: "#EADDFF",
    onPrimaryContainer: "#21005D",
    secondary: "#625B71",
    onSecondary: "#FFFFFF",
    secondaryContainer: "#E8DEF8",
    onSecondaryContainer: "#1D192B",
    tertiary: "#7D5260",
    onTertiary: "#FFFFFF",
    tertiaryContainer: "#FFD8E4",
    onTertiaryContainer: "#31111D",
    error: "#B3261E",
    onError: "#FFFFFF",
    errorContainer: "#F9DEDC",
    onErrorContainer: "#410E0B",
    background: "#FEF7FF",
    onBackground: "#1D1B20",
    surface: "#FEF7FF",
    onSurface: "#1D1B20",
    surfaceVariant: "#E7E0EC",
    onSurfaceVariant: "#49454F",
    surfaceDim: "#DED8E1",
    surfaceBright: "#FEF7FF",
    surfaceContainerLowest: "#FFFFFF",
    surfaceContainerLow: "#F7F2FA",
    surfaceContainer: "#F3EDF7",
    surfaceContainerHigh: "#ECE6F0",
    surfaceContainerHighest: "#E6E0E9",
    outline: "#79747E",
    outlineVariant: "#CAC4D0",
    scrim: "#000000",
    inverseSurface: "#322F35",
    inverseOnSurface: "#F5EFF7",
    inversePrimary: "#D0BCFF",
    primaryFixed: "#EADDFF",
    primaryFixedDim: "#D0BCFF",
    onPrimaryFixed: "#21005D",
    onPrimaryFixedVariant: "#4F378B",
    secondaryFixed: "#E8DEF8",
    secondaryFixedDim: "#CCC2DC",
    onSecondaryFixed: "#1D192B",
    onSecondaryFixedVariant: "#4A4458",
    tertiaryFixed: "#FFD8E4",
    tertiaryFixedDim: "#EFB8C8",
    onTertiaryFixed: "#31111D",
    onTertiaryFixedVariant: "#633B48",
    surfaceTint: "#6750A4",
  },
  effects: {
    shadows: {
      blur: 2,
      color: "#00000022",
      elevation: 1,
      enabled: true,
    },
  },
  typography: {
    fontFamily: "Roboto, system-ui, sans-serif",
    fontSize: {
      large: 16,
      medium: 14,
      small: 12,
      xlarge: 22,
    },
    fontWeight: {
      bold: 700,
      light: 300,
      medium: 500,
      regular: 400,
    },
    letterSpacing: 0,
    lineHeight: 1.5,
  },
  adaptation: {},
};

/**
 * Material Design 3 Dark Theme - Material Design 3 baseline dark scheme — Google design tokens v0.192 (seed #6750A4), m3.material.io. Dynamic-color roles with the tonal surface-container ladder; pairs with the compose layout.
 *
 * Canonical theme (material-design-dark.json); engine preset generated from the
 * JSON for the K13 design-doc audit so the shared registry (and the
 * README catalog it generates) covers every canonical theme. The JSON
 * file stays canonical.
 *
 * K16: the engine type now represents the full JSON, so this preset
 * carries every role and effects block verbatim — nothing omitted.
 */
export const MaterialDesignDarkTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    author: "Google (Material Design 3 baseline) / Ktheme",
    createdAt: "2026-11-29T00:00:00.000Z",
    description: "Material Design 3 baseline dark scheme \u2014 Google design tokens v0.192 (seed #6750A4), m3.material.io. Dynamic-color roles with the tonal surface-container ladder; pairs with the compose layout.",
    id: "material-design-dark",
    name: "Material Design 3 Dark",
    tags: [
      "material",
      "material-design-3",
      "m3",
      "dark",
      "baseline",
      "roboto",
      "google",
    ],
    updatedAt: "2026-11-29T00:00:00.000Z",
    version: "1.0.0",
  },
  darkMode: true,
  colorScheme: {
    primary: "#D0BCFF",
    onPrimary: "#381E72",
    primaryContainer: "#4F378B",
    onPrimaryContainer: "#EADDFF",
    secondary: "#CCC2DC",
    onSecondary: "#332D41",
    secondaryContainer: "#4A4458",
    onSecondaryContainer: "#E8DEF8",
    tertiary: "#EFB8C8",
    onTertiary: "#492532",
    tertiaryContainer: "#633B48",
    onTertiaryContainer: "#FFD8E4",
    error: "#F2B8B5",
    onError: "#601410",
    errorContainer: "#8C1D18",
    onErrorContainer: "#F9DEDC",
    background: "#141218",
    onBackground: "#E6E0E9",
    surface: "#141218",
    onSurface: "#E6E0E9",
    surfaceVariant: "#49454F",
    onSurfaceVariant: "#CAC4D0",
    surfaceDim: "#141218",
    surfaceBright: "#3B383E",
    surfaceContainerLowest: "#0F0D13",
    surfaceContainerLow: "#1D1B20",
    surfaceContainer: "#211F26",
    surfaceContainerHigh: "#2B2930",
    surfaceContainerHighest: "#36343B",
    outline: "#938F99",
    outlineVariant: "#49454F",
    scrim: "#000000",
    inverseSurface: "#E6E0E9",
    inverseOnSurface: "#322F35",
    inversePrimary: "#6750A4",
    primaryFixed: "#EADDFF",
    primaryFixedDim: "#D0BCFF",
    onPrimaryFixed: "#21005D",
    onPrimaryFixedVariant: "#4F378B",
    secondaryFixed: "#E8DEF8",
    secondaryFixedDim: "#CCC2DC",
    onSecondaryFixed: "#1D192B",
    onSecondaryFixedVariant: "#4A4458",
    tertiaryFixed: "#FFD8E4",
    tertiaryFixedDim: "#EFB8C8",
    onTertiaryFixed: "#31111D",
    onTertiaryFixedVariant: "#633B48",
    surfaceTint: "#D0BCFF",
  },
  effects: {
    shadows: {
      blur: 2,
      color: "#00000044",
      elevation: 1,
      enabled: true,
    },
  },
  typography: {
    fontFamily: "Roboto, system-ui, sans-serif",
    fontSize: {
      large: 16,
      medium: 14,
      small: 12,
      xlarge: 22,
    },
    fontWeight: {
      bold: 700,
      light: 300,
      medium: 500,
      regular: 400,
    },
    letterSpacing: 0,
    lineHeight: 1.5,
  },
  adaptation: {},
};

/**
 * Liquid Glass Theme - Apple Liquid Glass light scheme — HIG system colours (June 2025 values) with the accessible variants for AA-safe on* pairs; glass lives only in the functional layer (tab bars, toolbars, controls) over the content layer. Pairs with liquid-glass-dark.json and the modern_glass layout.
 *
 * Canonical theme (liquid-glass.json); engine preset generated from the
 * JSON for the K13 design-doc audit so the shared registry (and the
 * README catalog it generates) covers every canonical theme. The JSON
 * file stays canonical.
 *
 * K16: the engine type now represents the full JSON, so this preset
 * carries every role and effects block verbatim — nothing omitted.
 */
export const LiquidGlassTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    author: "Apple (Liquid Glass, iOS 26) / Ktheme",
    createdAt: "2026-11-29T00:00:00.000Z",
    description: "Apple Liquid Glass light scheme \u2014 HIG system colours (June 2025 values) with the accessible variants for AA-safe on* pairs; glass lives only in the functional layer (tab bars, toolbars, controls) over the content layer. Pairs with liquid-glass-dark.json and the modern_glass layout.",
    id: "liquid-glass",
    name: "Liquid Glass",
    tags: [
      "apple",
      "liquid-glass",
      "ios-26",
      "glass",
      "light",
      "sf-pro",
    ],
    updatedAt: "2026-11-29T00:00:00.000Z",
    version: "1.0.0",
  },
  darkMode: false,
  colorScheme: {
    background: "#FFFFFF",
    error: "#E9152D",
    errorContainer: "#FCE3E6",
    inverseOnSurface: "#F2F2F7",
    inversePrimary: "#5CB8FF",
    inverseSurface: "#1C1C1E",
    onBackground: "#000000",
    onError: "#FFFFFF",
    onErrorContainer: "#46060E",
    onPrimary: "#FFFFFF",
    onPrimaryContainer: "#092149",
    onSecondary: "#FFFFFF",
    onSecondaryContainer: "#1A1643",
    onSurface: "#000000",
    onSurfaceVariant: "#3C3C43",
    onTertiary: "#FFFFFF",
    onTertiaryContainer: "#00272E",
    outline: "#8E8E93",
    outlineVariant: "#C7C7CC",
    primary: "#1E6EF4",
    primaryContainer: "#E4EEFE",
    scrim: "#000000",
    secondary: "#564ADE",
    secondaryContainer: "#EBE9FB",
    surface: "#FFFFFF",
    surfaceBright: "#FFFFFF",
    surfaceContainer: "#E5E5EA",
    surfaceContainerHigh: "#D1D1D6",
    surfaceContainerHighest: "#C7C7CC",
    surfaceContainerLow: "#F2F2F7",
    surfaceContainerLowest: "#FFFFFF",
    surfaceDim: "#E5E5EA",
    surfaceVariant: "#F2F2F7",
    tertiary: "#008198",
    tertiaryContainer: "#E0F0F3",
  },
  effects: {
    blur: {
      enabled: true,
      radius: 20,
    },
    liquidGlass: {
      clearDimmingOpacity: 0.35,
      concentricRadii: true,
      layer: "functional",
      specularEdge: true,
      variant: "regular",
    },
    metallic: {
      enabled: false,
      gradient: {
        base: "#C0C0C0",
        highlight: "#E8E8E8",
        shadow: "#808080",
        shimmer: "#FFFFFF",
      },
      intensity: 0,
      variant: MetallicVariant.SILVER,
    },
    overlays: {
      blendMode: "screen",
      color: "#FFFFFF",
      enabled: true,
      opacity: 0.25,
    },
    shadows: {
      blur: 2,
      color: "#00000022",
      elevation: 1,
      enabled: true,
    },
  },
  typography: {
    fontFamily: "SF Pro, -apple-system, system-ui, sans-serif",
    fontSize: {
      large: 17,
      medium: 15,
      small: 12,
      xlarge: 22,
    },
    fontWeight: {
      bold: 700,
      light: 300,
      medium: 500,
      regular: 400,
    },
    letterSpacing: 0,
    lineHeight: 1.29,
  },
  adaptation: {},
};

/**
 * Liquid Glass Dark Theme - Apple Liquid Glass dark scheme — HIG system colours (June 2025 values); default dark accents with black on* ink (the M3-dark pattern) so every on* /base pair clears WCAG AA. Glass lives only in the functional layer over the content layer. Pairs with liquid-glass.json and the modern_glass layout.
 *
 * Canonical theme (liquid-glass-dark.json); engine preset generated from the
 * JSON for the K13 design-doc audit so the shared registry (and the
 * README catalog it generates) covers every canonical theme. The JSON
 * file stays canonical.
 *
 * K16: the engine type now represents the full JSON, so this preset
 * carries every role and effects block verbatim — nothing omitted.
 */
export const LiquidGlassDarkTheme: Theme = {
  schemaVersion: 2,
  metadata: {
    author: "Apple (Liquid Glass, iOS 26) / Ktheme",
    createdAt: "2026-11-29T00:00:00.000Z",
    description: "Apple Liquid Glass dark scheme \u2014 HIG system colours (June 2025 values); default dark accents with black on* ink (the M3-dark pattern) so every on*/base pair clears WCAG AA. Glass lives only in the functional layer over the content layer. Pairs with liquid-glass.json and the modern_glass layout.",
    id: "liquid-glass-dark",
    name: "Liquid Glass Dark",
    tags: [
      "apple",
      "liquid-glass",
      "ios-26",
      "glass",
      "dark",
      "sf-pro",
    ],
    updatedAt: "2026-11-29T00:00:00.000Z",
    version: "1.0.0",
  },
  darkMode: true,
  colorScheme: {
    background: "#000000",
    error: "#FF4245",
    errorContainer: "#4C1415",
    inverseOnSurface: "#1C1C1E",
    inversePrimary: "#1E6EF4",
    inverseSurface: "#F2F2F7",
    onBackground: "#FFFFFF",
    onError: "#000000",
    onErrorContainer: "#FF6165",
    onPrimary: "#000000",
    onPrimaryContainer: "#5CB8FF",
    onSecondary: "#000000",
    onSecondaryContainer: "#A7AAFF",
    onSurface: "#FFFFFF",
    onSurfaceVariant: "#EBEBF5",
    onTertiary: "#000000",
    onTertiaryContainer: "#3BDDEC",
    outline: "#636366",
    outlineVariant: "#2C2C2E",
    primary: "#0091FF",
    primaryContainer: "#002C4C",
    scrim: "#000000",
    secondary: "#6D7CFF",
    secondaryContainer: "#21254C",
    surface: "#000000",
    surfaceBright: "#3A3A3C",
    surfaceContainer: "#2C2C2E",
    surfaceContainerHigh: "#3A3A3C",
    surfaceContainerHighest: "#48484A",
    surfaceContainerLow: "#1C1C1E",
    surfaceContainerLowest: "#000000",
    surfaceDim: "#000000",
    surfaceVariant: "#1C1C1E",
    tertiary: "#00D2E0",
    tertiaryContainer: "#003F43",
  },
  effects: {
    blur: {
      enabled: true,
      radius: 20,
    },
    liquidGlass: {
      clearDimmingOpacity: 0.35,
      concentricRadii: true,
      layer: "functional",
      specularEdge: true,
      variant: "regular",
    },
    metallic: {
      enabled: false,
      gradient: {
        base: "#C0C0C0",
        highlight: "#E8E8E8",
        shadow: "#808080",
        shimmer: "#FFFFFF",
      },
      intensity: 0,
      variant: MetallicVariant.SILVER,
    },
    overlays: {
      blendMode: "screen",
      color: "#FFFFFF",
      enabled: true,
      opacity: 0.25,
    },
    shadows: {
      blur: 2,
      color: "#00000022",
      elevation: 1,
      enabled: true,
    },
  },
  typography: {
    fontFamily: "SF Pro, -apple-system, system-ui, sans-serif",
    fontSize: {
      large: 17,
      medium: 15,
      small: 12,
      xlarge: 22,
    },
    fontWeight: {
      bold: 700,
      light: 300,
      medium: 500,
      regular: 400,
    },
    letterSpacing: 0,
    lineHeight: 1.29,
  },
  adaptation: {},
};

export const PresetThemes = {
  NavyGold: NavyGoldTheme,
  EmeraldSilver: EmeraldSilverTheme,
  RoseGold: RoseGoldTheme,
  RoyalBronze: RoyalBronzeTheme,
  MidnightAmber: MidnightAmberTheme,
  ObsidianCrimson: ObsidianCrimsonTheme,
  SlateCyan: SlateCyanTheme,
  RoyalSilver: RoyalSilverTheme,
  ForestCopper: ForestCopperTheme,
  BurgundyRoseGold: BurgundyRoseGoldTheme,
  CharcoalChampagne: CharcoalChampagneTheme,
  SlateGunmetal: SlateGunmetalTheme,
  DeepPurplePlatinum: DeepPurplePlatinumTheme,
  PaperInk: PaperInkTheme,
  FrutigerAero: FrutigerAeroTheme,
  SolarpunkCivic: SolarpunkCivicTheme,
  NeoNoirNeon: NeoNoirNeonTheme,
  CalmClinical: CalmClinicalTheme,
  InkTerminalModern: InkTerminalModernTheme,
  AuroraGlassNight: AuroraGlassNightTheme,
  WindowsPhoneMetro: WindowsPhoneMetroTheme,
  LCARS: LCARSTheme,
  ArtNouveau: ArtNouveauTheme,
  ArtDeco: ArtDecoTheme,
  LcarsTng: LcarsTngTheme,
  LcarsBlue: LcarsBlueTheme,
  MetroCyan: MetroCyanTheme,
  MetroMagenta: MetroMagentaTheme,
  MetroZune: MetroZuneTheme,
  StargateAtlantis: StargateAtlantisTheme,
  StargateSg1: StargateSg1Theme,
  LinkpointGold: LinkpointGoldTheme,
  LinkpointCobalt: LinkpointCobaltTheme,
  MaterialDesign: MaterialDesignTheme,
  MaterialDesignDark: MaterialDesignDarkTheme,
  LiquidGlass: LiquidGlassTheme,
  LiquidGlassDark: LiquidGlassDarkTheme,
};

export const ENGINE_PRESET_IDS = Object.values(PresetThemes).map(
  (theme) => theme.metadata.id,
);

if (
  ENGINE_PRESET_IDS.length !== SHARED_PRESET_IDS.length ||
  ENGINE_PRESET_IDS.some((id, index) => id !== SHARED_PRESET_IDS[index])
) {
  throw new Error("Engine preset IDs are out of sync with shared preset IDs.");
}
