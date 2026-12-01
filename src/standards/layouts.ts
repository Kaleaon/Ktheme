import data from "./layouts.v1.json";

export type LayoutId =
  | "compose"
  | "terminal"
  | "sweep"
  | "tiles"
  | "glass"
  | "rules"
  | "press";
export interface PivotStandard {
  pattern: string;
  appTitle?: string;
  labels: string;
  headerWeight?: string;
  selectedState: string;
  peek?: string;
  drag: string;
  parallax?: string;
  settle?: string;
  tap: string;
  swipe: string;
  wrap: string;
  maxSections: number;
  forbiddenInside?: string[];
}

export interface TypeScaleStandard {
  /** The four size rungs every typography-carrying canonical theme
   * already uses in its typography.fontSize block (K19). */
  sizeRungs: ["small", "medium", "large", "xlarge"];
  /** The four weight rungs every typography-carrying canonical theme
   * already uses in its typography.fontWeight block (K19). */
  weightRungs: ["light", "regular", "medium", "bold"];
  /** Published platform scales, verbatim from the canonical theme
   * files: Material Design 3 (Google design tokens v0.192) and Apple
   * Liquid Glass (HIG, June 9, 2025). */
  platformPrecedents: {
    "material-design": {
      small: number;
      medium: number;
      large: number;
      xlarge: number;
      lineHeight: number;
    };
    "liquid-glass": {
      small: number;
      medium: number;
      large: number;
      xlarge: number;
      lineHeight: number;
    };
  };
  /** Minimum metadata type size in logical units (K12 floor, WP7
   * Guide v2.0 p. 40: avoid type smaller than 15 pt = 20 px at the
   * guide's 96-dpi logical scale). Enforced per layout in
   * typography.minimumMetadata. */
  floor: 20;
  floorSource: string;
  rules: string[];
}

export interface MotionStandard {
  /** The two motion profiles named per layout variation downstream
   * (layout-variations.json). */
  profiles: ["STANDARD", "EXPRESSIVE"];
  /** Named duration tokens. `settle` is settled (280 ms, implemented
   * in pivot-header.jsx); `press` is settled as a range (80-150 ms ease,
   * K23 — the range is the token) and `reflow` as a single 200 ms ease
   * value (K23) — see docs/universal-layout-standards.md. */
  tokens: {
    settle: string;
    press: string;
    reflow: string;
    reducedMotion: string;
  };
  rules: string[];
}

export interface LayoutStandard {
  id: LayoutId;
  name: string;
  navigation: { phone: string; wide: string };
  corners: {
    large: number;
    panel: number;
    tile: number;
    cover: number;
    control: number;
    icon: number;
    artwork: number;
  };
  typography: {
    body: string;
    /**
     * Minimum metadata type size in logical units (the document's
     * `units`: "logical"), emitted as px on web and sp on Android —
     * NOT points. Floor is 20: the WP7 UI Design & Interaction Guide
     * v2.0, p. 40, says to avoid type smaller than 15 pt, and
     * 15 pt = 20 px at the guide's 96-dpi logical scale (9 mm = 34 px,
     * p. 74). The schema enforces minimum 20 (K12, 2026-11-28).
     */
    minimumMetadata: number;
    contentCase: string;
    navigationCase: string;
    mediaTracking: number;
    wrap: string;
  };
  surfaces: string;
  actions: string;
  player: string;
  shadow: string;
  referenceEffect: string | null;
  acceptance: string[];
  maximumQuickActionHeight?: number;
  frame?: {
    rail: number;
    bar: number;
    gap: number;
    inner: number;
    arm: number;
    header: number;
    elbow: number;
    footer: number;
    field: string;
    outerRadiusRule: string;
    readouts: string;
    feedback: string;
    variants: string;
    deviations: string[];
    titleStyle?: string;
    verticalEnd?: string;
    fieldGrid?: string;
    segmentSemantics?: string;
    labelling?: string;
  };
  pivot?: PivotStandard;
}
export interface LayoutStandardsDocument {
  version: number;
  units: string;
  scope: string;
  common: {
    minimumTarget: number;
    bodyContrast: number;
    largeTextContrast: number;
    focusContrast: number;
    adaptiveWidth: number;
    contentCase: string;
    motion: string;
    status: string;
    themeLayers: string[];
  };
  layouts: Record<LayoutId, LayoutStandard>;
  /** Shared type-scale tokens (K19): rung names, platform precedents,
   * the metadata floor and the rules binding them. */
  typeScale: TypeScaleStandard;
  /** Shared motion tokens (K19): profiles, named durations and rules. */
  motion: MotionStandard;
}

/** Versioned conventions shared by web/native consumers, independently of palette and effects. */
export const LAYOUT_STANDARDS = data as LayoutStandardsDocument;

export function getLayoutStandard(id: LayoutId): LayoutStandard {
  return LAYOUT_STANDARDS.layouts[id];
}

/** Resolves a layout standard based on theme layout spec, theme ID, tags, or fallback to compose. */
export function resolveLayoutStandard(themeOrId?: unknown): LayoutStandard {
  if (!themeOrId) return LAYOUT_STANDARDS.layouts.compose;

  let candidateId = "";
  if (typeof themeOrId === "string") {
    candidateId = themeOrId;
  } else if (typeof themeOrId === "object" && themeOrId !== null) {
    const obj = themeOrId as Record<string, unknown>;
    const layouts = obj.layouts as Array<Record<string, unknown>> | undefined;
    if (layouts && layouts.length > 0 && typeof layouts[0].id === "string") {
      candidateId = layouts[0].id;
    } else {
      const metadata = obj.metadata as Record<string, unknown> | undefined;
      if (metadata && typeof metadata.id === "string") {
        candidateId = metadata.id;
      }
    }
  }

  candidateId = candidateId.toLowerCase();
  if (
    candidateId === "lcars" ||
    candidateId.includes("sweep") ||
    candidateId.includes("lcars")
  )
    return LAYOUT_STANDARDS.layouts.sweep;
  if (
    candidateId === "metro" ||
    candidateId.includes("tile") ||
    candidateId.includes("metro")
  )
    return LAYOUT_STANDARDS.layouts.tiles;
  if (candidateId.includes("terminal"))
    return LAYOUT_STANDARDS.layouts.terminal;
  if (
    candidateId.includes("glass") ||
    candidateId.includes("aero") ||
    candidateId.includes("frutiger")
  )
    return LAYOUT_STANDARDS.layouts.glass;
  if (candidateId.includes("press") || candidateId.includes("paper"))
    return LAYOUT_STANDARDS.layouts.press;
  if (candidateId.includes("rule")) return LAYOUT_STANDARDS.layouts.rules;
  if (candidateId.includes("compose") || candidateId.includes("navy"))
    return LAYOUT_STANDARDS.layouts.compose;

  if (candidateId in LAYOUT_STANDARDS.layouts) {
    return LAYOUT_STANDARDS.layouts[candidateId as LayoutId];
  }

  return LAYOUT_STANDARDS.layouts.compose;
}

/** Shared curve centers require an elliptical outer sweep for an unequal rail and bar. */
export function lcarsFrameGeometry() {
  const frame = LAYOUT_STANDARDS.layouts.sweep.frame!;
  const headerTop = frame.arm + frame.gap;
  const headerBottom = headerTop + frame.header;
  const contentTop = headerBottom + frame.gap;
  return {
    ...frame,
    outerX: frame.rail + frame.inner,
    outerY: frame.bar + frame.inner,
    headerTop,
    headerBottom,
    contentTop,
    shellTop: contentTop + frame.bar,
    railTop: contentTop + frame.elbow + frame.gap,
  };
}
