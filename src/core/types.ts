/**
 * Core theme types and interfaces for Ktheme
 * Inspired by CleverFerret's advanced theming system
 */

/**
 * RGB Color representation
 */
export interface RGBColor {
  r: number; // 0-255
  g: number; // 0-255
  b: number; // 0-255
}

/**
 * RGBA Color representation with alpha channel
 */
export interface RGBAColor extends RGBColor {
  a: number; // 0-1
}

/**
 * HSL Color representation
 */
export interface HSLColor {
  h: number; // 0-360
  s: number; // 0-100
  l: number; // 0-100
}

/**
 * HSLA Color representation with alpha channel
 */
export interface HSLAColor extends HSLColor {
  a: number; // 0-1
}

/**
 * Hex color string (e.g., "#FF5733" or "#FF5733AA")
 */
export type HexColor = string;

/**
 * Color can be represented in multiple formats
 */
export type Color = RGBColor | RGBAColor | HexColor;

/**
 * Metallic gradient definition for shimmer and metallic effects
 */
export interface MetallicGradient {
  base: Color;
  highlight: Color;
  shadow: Color;
  shimmer: Color;
}

/**
 * Metallic theme variants
 */
export enum MetallicVariant {
  SILVER = "SILVER",
  GOLD = "GOLD",
  GOLD_ROYAL_BLUE = "GOLD_ROYAL_BLUE",
  BRONZE = "BRONZE",
  COPPER = "COPPER",
  PLATINUM = "PLATINUM",
  ROSE_GOLD = "ROSE_GOLD",
  TITANIUM = "TITANIUM",
  CHROME = "CHROME",
  COBALT = "COBALT",
}

/**
 * Complete color scheme for a theme
 */
export interface ColorScheme {
  primary: Color;
  onPrimary: Color;
  primaryContainer: Color;
  onPrimaryContainer: Color;

  secondary: Color;
  onSecondary: Color;
  secondaryContainer: Color;
  onSecondaryContainer: Color;

  tertiary: Color;
  onTertiary: Color;
  tertiaryContainer: Color;
  onTertiaryContainer: Color;

  error: Color;
  onError: Color;
  errorContainer: Color;
  onErrorContainer: Color;

  background: Color;
  onBackground: Color;
  surface: Color;
  onSurface: Color;
  surfaceVariant: Color;
  onSurfaceVariant: Color;

  // Material Design 3 Surface Container elevation tokens
  surfaceDim?: Color;
  surfaceBright?: Color;
  surfaceContainerLowest?: Color;
  surfaceContainerLow?: Color;
  surfaceContainer?: Color;
  surfaceContainerHigh?: Color;
  surfaceContainerHighest?: Color;

  // Material Design 3 fixed roles (scheme-independent) + surface tint
  // (docs/material-design.md; Google design tokens v0.192). Only the M3
  // baseline pair carries them; every other theme omits them. K16.
  primaryFixed?: Color;
  primaryFixedDim?: Color;
  onPrimaryFixed?: Color;
  onPrimaryFixedVariant?: Color;
  secondaryFixed?: Color;
  secondaryFixedDim?: Color;
  onSecondaryFixed?: Color;
  onSecondaryFixedVariant?: Color;
  tertiaryFixed?: Color;
  tertiaryFixedDim?: Color;
  onTertiaryFixed?: Color;
  onTertiaryFixedVariant?: Color;
  surfaceTint?: Color;

  outline: Color;
  outlineVariant: Color;

  // Additional colors
  scrim: Color;
  inverseSurface: Color;
  inverseOnSurface: Color;
  inversePrimary: Color;

  // Interactive state layer colors
  stateLayers?: {
    hover?: Color;
    pressed?: Color;
    focused?: Color;
    dragged?: Color;
  };

  // Semantic aliases for common product statuses
  semanticRoles?: {
    success: Color;
    onSuccess: Color;
    successContainer?: Color;
    onSuccessContainer?: Color;
    warning: Color;
    onWarning: Color;
    warningContainer?: Color;
    onWarningContainer?: Color;
    info: Color;
    onInfo: Color;
    infoContainer?: Color;
    onInfoContainer?: Color;
    critical?: Color;
    onCritical?: Color;
  };
}

/**
 * Visual effects configuration
 */
export interface VisualEffects {
  // Metallic effects
  metallic?: {
    enabled: boolean;
    variant: MetallicVariant;
    gradient: MetallicGradient;
    intensity: number; // 0-1
  };

  // Shadow effects
  shadows?: {
    enabled: boolean;
    elevation: number;
    blur: number;
    color: Color;
  };

  // Gradient effects
  gradients?: {
    enabled: boolean;
    angle: number; // degrees
    stops: Array<{ offset: number; color: Color }>;
  };

  // Shimmer/shine effects
  shimmer?: {
    enabled: boolean;
    speed: number;
    intensity: number;
    angle: number;
  };

  // Blur effects
  blur?: {
    enabled: boolean;
    radius: number;
  };

  // Apple Liquid Glass material parameters (docs/liquid-glass.md; HIG,
  // June 9, 2025). Only the Liquid Glass pair carries this block.
  // `variant` is "regular" by default; "clear" is the special case for
  // media backgrounds. `layer` is "functional" in the canonical themes —
  // the HIG forbids glass in the content layer. K16.
  liquidGlass?: {
    variant: "regular" | "clear";
    clearDimmingOpacity: number; // 0-1
    layer: "functional" | "content";
    specularEdge: boolean;
    concentricRadii: boolean;
  };

  // Animation effects
  animations?: {
    enabled: boolean;
    duration: number; // milliseconds
    easing: "linear" | "ease" | "ease-in" | "ease-out" | "ease-in-out";
    reducedMotionPolicy?: "none" | "reduce" | "disable";
  };

  // Transition effects
  transitions?: {
    enabled: boolean;
    duration: number; // milliseconds
    properties: string[]; // CSS properties to transition
  };

  // Surface overlay effects
  overlays?: {
    enabled: boolean;
    color: Color;
    opacity: number; // 0-1
    blendMode?:
      | "normal"
      | "multiply"
      | "screen"
      | "overlay"
      | "soft-light"
      | "hard-light";
  };

  // Accessibility-focused focus ring
  focusRing?: {
    enabled: boolean;
    color: Color;
    width: number;
    offset: number;
  };

  // Subtle texture/noise for depth on flat surfaces
  noise?: {
    enabled: boolean;
    opacity: number; // 0-1
    scale: number;
  };
}

/**
 * Typography configuration
 */
export interface Typography {
  fontFamily: string;
  displayFontFamily?: string;
  displayFont?: string;
  fontSize: {
    small: number;
    medium: number;
    large: number;
    xlarge: number;
  };
  fontWeight: {
    light: number;
    regular: number;
    medium: number;
    bold: number;
  };
  lineHeight: number;
  letterSpacing: number;
}

/**
 * Responsive layout breakpoint thresholds (in dp / pixels).
 */
export interface LayoutBreakpoints {
  compact: number;
  medium: number;
  expanded: number;
}

/**
 * Multi-pane layout specification tokens.
 */
export interface MultiPaneSpecs {
  splitRatio: number;
  minPaneWidth: number;
}

/**
 * Layout adaptation tokens for reshaping app structure per theme.
 */
export interface LayoutAdaptation {
  density: "compact" | "comfortable" | "spacious";
  cornerStyle: "sharp" | "rounded" | "pill";
  spacingScale: number;
  panelStyle?: "flat" | "elevated" | "glass";
  navigationStyle?: "tabs" | "rail" | "drawer" | "pivot";
  accessibility?: LayoutAccessibilityProfile;
  breakpoints?: LayoutBreakpoints;
  multiPane?: MultiPaneSpecs;
}

/**
 * Accessibility contract for app layout semantics and focus behavior.
 */
export interface LayoutAccessibilityProfile {
  landmarks: {
    main: string;
    nav: string;
    header: string;
    footer: string;
  };
  naming: {
    strategy: "aria-label" | "aria-labelledby" | "native";
    main: string;
    nav: string;
    header: string;
    footer: string;
  };
  keyboard: {
    order: "document" | "landmarks-first" | "custom";
    focusPolicy: "native" | "managed" | "roving-tabindex";
    trapFocusWithinModals: boolean;
  };
  liveRegion: {
    mode: "off" | "polite" | "assertive";
    atomic: boolean;
    relevant: "additions" | "text" | "all";
  };
}

/**
 * Icon adaptation tokens for icon pack/weight/size control.
 */
export interface IconAdaptation {
  family: "material" | "fluent" | "sf-symbols" | "custom";
  style: "outlined" | "filled" | "duotone" | "line";
  sizeScale: number;
  strokeWidth?: number;
  cornerStyle?: "sharp" | "rounded";
}

/**
 * Explicit component-level layout/style override.
 */
export interface ComponentOverride {
  selector: string;
  styles: Record<string, string | number>;
}

/**
 * Window chrome adaptation specification for desktop windows.
 */
export interface WindowChromeSpec {
  titleBarHeight?: number;
  headerStyle?: "standard" | "embedded" | "compact" | "tabs" | "none" | string;
  cornerStyle?: "sharp" | "rounded" | "pill" | string;
  panelRadius?: number;
  controlRadius?: number;
  borderWidth?: number;
  backdropBlur?: number;
  shadow?: string;
}

/**
 * Menu bar adaptation specification for desktop application menus.
 */
export interface MenuBarSpec {
  height?: number;
  fontSize?: number;
  letterSpacing?: string;
  textTransform?: "uppercase" | "lowercase" | "capitalize" | "none" | string;
  dropdownRadius?: number;
  dropdownShadow?: string;
}

/**
 * Taskbar and dock adaptation specification.
 */
export interface TaskbarSpec {
  height?: number;
  buttonRadius?: number;
  dockAlignment?: "left" | "center" | "right" | string;
  quickChatBorderRadius?: number;
}

/**
 * Camera and HUD control panel adaptation specification.
 */
export interface CameraHudSpec {
  panelRadius?: number;
  buttonRadius?: number;
  shadow?: string;
}

/**
 * LCARS sweep / curved rail frame adaptation specification.
 */
export interface SweepSpec {
  elbowWidth?: number;
  titleCapRadius?: number | string;
  accentBand?: string;
  showElbowBar?: boolean;
}

/**
 * Desktop adaptation configuration aggregating desktop window chrome, menu bar, taskbar, HUD, and sweep specs.
 */
export interface DesktopAdaptation {
  windowChrome?: WindowChromeSpec;
  menuBar?: MenuBarSpec;
  taskbar?: TaskbarSpec;
  cameraHud?: CameraHudSpec;
  sweep?: SweepSpec;
}

/**
 * Layout specification entry for root layout variations.
 */
export interface LayoutSpec {
  id: string;
  name?: string;
  navModel?: "TILES" | "SWEEP" | "TABS" | "RAIL" | string;
  cornerProfile?: "SHARP" | "PILLED" | "ROUNDED" | string;
  densityProfile?: "COMFORTABLE" | "COMPACT" | "STANDARD" | string;
  motionProfile?: "STANDARD" | "EXPRESSIVE" | string;
  font?: string;
  displayFont?: string;
  cardLook?: string;
  headLook?: string;
  segLook?: string;
  description?: string;
}

/**
 * Theme adaptation profile used to restyle layout, icons and app chrome.
 */
export interface ThemeAdaptation {
  layout?: LayoutAdaptation;
  icons?: IconAdaptation;
  desktopAdaptation?: DesktopAdaptation;
  componentOverrides?: ComponentOverride[];
  assets?: {
    wallpaper?: string;
    iconSprite?: string;
    fontFamilyOverride?: string;
  };
}

/**
 * Spatial interaction tokens for target bounds and interaction padding.
 */
export interface SpatialTokens {
  minTargetHeight?: number | string;
  minTargetWidth?: number | string;
  touchTargetMinMobile?: number | string;
  touchTargetMinDesktop?: number | string;
  touchPaddingCompact?: number | string;
  touchPaddingCoarse?: number | string;
  targetBounds?: {
    minMobile?: number | string;
    minDesktop?: number | string;
    height?: number | string;
    width?: number | string;
  };
  padding?: {
    compact?: number | string;
    coarse?: number | string;
  };
}

/**
 * Design tokens beyond color/effects for shape/density scaling.
 */
export interface DesignTokens {
  density?: {
    scale: number;
    baseSpacing: number;
  };
  corners?: {
    small: number;
    medium: number;
    large: number;
    xlarge?: number;
  };
  spatial?: SpatialTokens;
}

/**
 * Accessibility controls that products can expose to end users.
 */
export interface AccessibilityControls {
  allowContrastToggle?: boolean;
  allowMotionToggle?: boolean;
  allowFontScaleControl?: boolean;
  allowFocusRingToggle?: boolean;
}

/**
 * Accessibility defaults and guardrails that should be applied by host apps.
 */
export interface AccessibilitySettings {
  enabled?: boolean;
  minimumContrastRatio?: number;
  autoIncludeInGeneratedCSS?: boolean;
  controls?: AccessibilityControls;
  typography?: {
    fontScale?: number;
    lineHeight?: number;
    letterSpacing?: number;
  };
  motion?: {
    reduceMotionByDefault?: boolean;
    disableParallax?: boolean;
    disableShimmer?: boolean;
  };
  interaction?: {
    minimumTargetSize?: number;
    focusRingWidth?: number;
    focusRingOffset?: number;
    underlineLinks?: boolean;
  };
}

/**
 * Runtime accessibility preferences resolved from OS/user choices.
 */
export interface AccessibilityRuntimePreferences {
  prefersReducedMotion?: boolean;
  prefersHighContrast?: boolean;
  prefersForcedColors?: boolean;
  userFontScale?: number;
}

/**
 * Fully resolved accessibility policy used by render layers.
 */
export interface ResolvedAccessibilitySettings {
  enabled: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  forcedColors: boolean;
  minimumContrastRatio: number;
  fontScale: number;
  lineHeight: number;
  letterSpacing: number;
  minimumTargetSize: number;
  focusRingWidth: number;
  focusRingOffset: number;
  underlineLinks: boolean;
  disableParallax: boolean;
  disableShimmer: boolean;
  controls: Required<AccessibilityControls>;
}

/**
 * Individual vector path definition
 */
export interface VectorPath {
  d: string;
  fill?: Color;
  stroke?: Color;
  strokeWidth?: number;
  strokeLinecap?: "butt" | "round" | "square";
  strokeLinejoin?: "miter" | "round" | "bevel";
  fillRule?: "nonzero" | "evenodd";
  opacity?: number;
}

/**
 * Vector icon token definition
 */
export interface IconToken {
  id: string;
  name: string;
  viewBox?: string; // e.g., "0 0 24 24"
  width?: number;
  height?: number;
  paths: VectorPath[];
  svg?: string; // Optional raw SVG representation
  colorBindings?: Record<string, string>; // Maps element/binding key to color token role
  tags?: string[];
}

/**
 * Asset catalog for vector icons, graphic assets, and theme media
 */
export interface AssetCatalog {
  icons?: Record<string, IconToken>;
}

/**
 * Theme metadata
 */
export interface ThemeMetadata {
  id: string;
  name: string;
  description: string;
  author: string;
  version: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Complete theme definition
 */
export interface Theme {
  schemaVersion?: number;
  $schema?: string;
  layouts?: LayoutSpec[];
  metadata: ThemeMetadata;
  darkMode: boolean;
  colorScheme: ColorScheme;
  effects?: VisualEffects;
  typography?: Typography;
  tokens?: DesignTokens;
  spatial?: SpatialTokens;
  motion?: import("../exporters/ir/tokenIR").DTCGMotionTokenGroup;
  adaptation?: ThemeAdaptation;
  accessibility?: AccessibilitySettings;
  assets?: AssetCatalog;
}

/**
 * Theme validation result
 */
export interface ThemeValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  issues: ThemeValidationIssue[];
}

export type ThemeValidationSeverity = "error" | "warning";

export interface ThemeValidationIssue {
  severity: ThemeValidationSeverity;
  message: string;
  code:
    | "missing-schema"
    | "invalid-schema"
    | "missing-metadata"
    | "missing-color"
    | "invalid-effects"
    | "invalid-adaptation"
    | "invalid-component-override"
    | "unsafe-component-override"
    | "low-contrast"
    | "incomplete-semantic-role"
    | "invalid-token"
    | "invalid-accessibility"
    | "unknown-property";
  path?: string;
}
