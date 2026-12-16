import { Theme } from "../core/types";
import { normalizeSemanticRoles, toHexColor } from "./utils";

export interface BlenderPropertyGroupExport {
  pythonScript: string;
  propertyNames: string[];
}

const DEFAULT_RGBA_TUPLE: [number, number, number, number] = [
  0.5, 0.5, 0.5, 1.0,
];
const MAX_RGBA_CACHE_SIZE = 4096;
const RGBA_TUPLE_CACHE = new Map<string, [number, number, number, number]>();

const COLOR_PROPERTY_TITLES: Readonly<Record<string, string>> = {
  primary: "Primary",
  on_primary: "On Primary",
  primary_container: "Primary Container",
  on_primary_container: "On Primary Container",
  secondary: "Secondary",
  on_secondary: "On Secondary",
  secondary_container: "Secondary Container",
  on_secondary_container: "On Secondary Container",
  tertiary: "Tertiary",
  on_tertiary: "On Tertiary",
  tertiary_container: "Tertiary Container",
  on_tertiary_container: "On Tertiary Container",
  error: "Error",
  on_error: "On Error",
  error_container: "Error Container",
  on_error_container: "On Error Container",
  background: "Background",
  on_background: "On Background",
  surface: "Surface",
  on_surface: "On Surface",
  surface_variant: "Surface Variant",
  on_surface_variant: "On Surface Variant",
  outline: "Outline",
  outline_variant: "Outline Variant",
  scrim: "Scrim",
  inverse_surface: "Inverse Surface",
  inverse_on_surface: "Inverse On Surface",
  inverse_primary: "Inverse Primary",
  semantic_success: "Semantic Success",
  semantic_warning: "Semantic Warning",
  semantic_info: "Semantic Info",
  semantic_critical: "Semantic Critical",
};

function formatColorPropertyTitle(key: string): string {
  if (Object.prototype.hasOwnProperty.call(COLOR_PROPERTY_TITLES, key)) {
    return COLOR_PROPERTY_TITLES[key];
  }
  return key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function hexToRgbaTuple(hex: string): [number, number, number, number] {
  const cached = RGBA_TUPLE_CACHE.get(hex);
  if (cached !== undefined) {
    return cached;
  }

  const cleanHex = hex.startsWith("#") ? hex.slice(1) : hex;
  let tuple: [number, number, number, number] | null = null;

  if (cleanHex.length === 6 && /^[0-9a-fA-F]{6}$/.test(cleanHex)) {
    const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
    const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
    const b = parseInt(cleanHex.substring(4, 6), 16) / 255;
    tuple = [
      Math.round(r * 10000) / 10000,
      Math.round(g * 10000) / 10000,
      Math.round(b * 10000) / 10000,
      1.0,
    ];
  } else if (cleanHex.length === 8 && /^[0-9a-fA-F]{8}$/.test(cleanHex)) {
    const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
    const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
    const b = parseInt(cleanHex.substring(4, 6), 16) / 255;
    const a = parseInt(cleanHex.substring(6, 8), 16) / 255;
    tuple = [
      Math.round(r * 10000) / 10000,
      Math.round(g * 10000) / 10000,
      Math.round(b * 10000) / 10000,
      Math.round(a * 10000) / 10000,
    ];
  }

  if (tuple === null) {
    return DEFAULT_RGBA_TUPLE;
  }

  if (RGBA_TUPLE_CACHE.size < MAX_RGBA_CACHE_SIZE) {
    RGBA_TUPLE_CACHE.set(hex, tuple);
  }
  return tuple;
}

function formatTuple(tuple: [number, number, number, number]): string {
  return `(${tuple[0]}, ${tuple[1]}, ${tuple[2]}, ${tuple[3]})`;
}

export function toBlenderPropertyGroup(
  theme: Theme,
): BlenderPropertyGroupExport {
  const semantic = normalizeSemanticRoles(theme);

  const colors: Record<string, string> = {
    primary: toHexColor(theme.colorScheme.primary),
    on_primary: toHexColor(theme.colorScheme.onPrimary),
    primary_container: toHexColor(theme.colorScheme.primaryContainer),
    on_primary_container: toHexColor(theme.colorScheme.onPrimaryContainer),
    secondary: toHexColor(theme.colorScheme.secondary),
    on_secondary: toHexColor(theme.colorScheme.onSecondary),
    secondary_container: toHexColor(theme.colorScheme.secondaryContainer),
    on_secondary_container: toHexColor(theme.colorScheme.onSecondaryContainer),
    tertiary: toHexColor(theme.colorScheme.tertiary),
    on_tertiary: toHexColor(theme.colorScheme.onTertiary),
    tertiary_container: toHexColor(theme.colorScheme.tertiaryContainer),
    on_tertiary_container: toHexColor(theme.colorScheme.onTertiaryContainer),
    error: toHexColor(theme.colorScheme.error),
    on_error: toHexColor(theme.colorScheme.onError),
    error_container: toHexColor(theme.colorScheme.errorContainer),
    on_error_container: toHexColor(theme.colorScheme.onErrorContainer),
    background: toHexColor(theme.colorScheme.background),
    on_background: toHexColor(theme.colorScheme.onBackground),
    surface: toHexColor(theme.colorScheme.surface),
    on_surface: toHexColor(theme.colorScheme.onSurface),
    surface_variant: toHexColor(theme.colorScheme.surfaceVariant),
    on_surface_variant: toHexColor(theme.colorScheme.onSurfaceVariant),
    outline: toHexColor(theme.colorScheme.outline),
    outline_variant: toHexColor(theme.colorScheme.outlineVariant),
    scrim: toHexColor(theme.colorScheme.scrim),
    inverse_surface: toHexColor(theme.colorScheme.inverseSurface),
    inverse_on_surface: toHexColor(theme.colorScheme.inverseOnSurface),
    inverse_primary: toHexColor(theme.colorScheme.inversePrimary),
    semantic_success: semantic.success,
    semantic_warning: semantic.warning,
    semantic_info: semantic.info,
    semantic_critical: semantic.critical,
  };

  const propertyNames: string[] = [
    ...Object.keys(colors),
    "layout_margin",
    "layout_spacing",
    "panel_width_scale",
    "button_height_scale",
    "icon_set",
  ];

  const colorPropLines = Object.entries(colors)
    .map(([key, hex]) => {
      const tuple = hexToRgbaTuple(hex);
      const name = formatColorPropertyTitle(key);
      return `    ${key}: bpy.props.FloatVectorProperty(name="${name}", subtype='COLOR', size=4, min=0.0, max=1.0, default=${formatTuple(
        tuple,
      )}, update=on_ktheme_update)`;
    })
    .join("\n");

  const pythonScript = `import bpy


def on_ktheme_update(self, context):
    try:
        from . import ktheme_runtime
        if hasattr(ktheme_runtime, "on_property_update"):
            ktheme_runtime.on_property_update(self, context)
    except Exception:
        pass


class KthemePropertyGroup(bpy.types.PropertyGroup):
${colorPropLines}

    layout_margin: bpy.props.FloatProperty(name="Layout Margin", default=4.0, min=0.0, max=32.0, update=on_ktheme_update)
    layout_spacing: bpy.props.FloatProperty(name="Layout Spacing", default=6.0, min=0.0, max=32.0, update=on_ktheme_update)
    panel_width_scale: bpy.props.FloatProperty(name="Panel Width Scale", default=1.0, min=0.5, max=3.0, update=on_ktheme_update)
    button_height_scale: bpy.props.FloatProperty(name="Button Height Scale", default=1.0, min=0.5, max=3.0, update=on_ktheme_update)

    icon_set: bpy.props.EnumProperty(
        name="Icon Set",
        items=[
            ('DEFAULT', 'Default', 'Standard Blender stock icons'),
            ('COMPACT', 'Compact', 'Compact theme icon set'),
            ('EXPRESSIVE', 'Expressive', 'Expressive theme icon set')
        ],
        default='DEFAULT',
        update=on_ktheme_update
    )


_ktheme_icon_previews = None

def register_ktheme_icons():
    global _ktheme_icon_previews
    if _ktheme_icon_previews is None:
        _ktheme_icon_previews = bpy.utils.previews.new()


def unregister_ktheme_icons():
    global _ktheme_icon_previews
    if _ktheme_icon_previews is not None:
        bpy.utils.previews.remove(_ktheme_icon_previews)
        _ktheme_icon_previews = None


def get_ktheme_icon_id(key):
    if _ktheme_icon_previews and key in _ktheme_icon_previews:
        return _ktheme_icon_previews[key].icon_id
    return 0


def register_ktheme_properties():
    bpy.utils.register_class(KthemePropertyGroup)
    bpy.types.WindowManager.ktheme = bpy.props.PointerProperty(type=KthemePropertyGroup, options={'SKIP_SAVE'})
    register_ktheme_icons()


def unregister_ktheme_properties():
    unregister_ktheme_icons()
    if hasattr(bpy.types.WindowManager, "ktheme"):
        del bpy.types.WindowManager.ktheme
    bpy.utils.unregister_class(KthemePropertyGroup)
`;

  return {
    pythonScript,
    propertyNames,
  };
}
