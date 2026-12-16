import { Theme } from "../core/types";
import { toBlenderPropertyGroup } from "./toBlenderPropertyGroup";

const createTestTheme = (
  overrides: Partial<Theme["colorScheme"]> = {},
): Theme => ({
  metadata: {
    id: "blender-cache-test",
    name: "Blender Cache Test",
    description: "Theme for testing Blender PropertyGroup exporter",
    author: "Test",
    version: "1.0.0",
    tags: ["blender"],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  darkMode: true,
  colorScheme: {
    primary: "#102030",
    onPrimary: "#FFFFFF",
    primaryContainer: "#203040",
    onPrimaryContainer: "#FFFFFF",
    secondary: "#405060",
    onSecondary: "#FFFFFF",
    secondaryContainer: "#506070",
    onSecondaryContainer: "#FFFFFF",
    tertiary: "#708090",
    onTertiary: "#FFFFFF",
    tertiaryContainer: "#8090A0",
    onTertiaryContainer: "#FFFFFF",
    error: "#D32F2F",
    onError: "#FFFFFF",
    errorContainer: "#FFCDD2",
    onErrorContainer: "#000000",
    background: "#121212",
    onBackground: "#FFFFFF",
    surface: "#1E1E1E",
    onSurface: "#FFFFFF",
    surfaceVariant: "#2A2A2A",
    onSurfaceVariant: "#EEEEEE",
    outline: "#777777",
    outlineVariant: "#888888",
    scrim: "#000000",
    inverseSurface: "#FFFFFF",
    inverseOnSurface: "#000000",
    inversePrimary: "#102030",
    ...overrides,
  },
});

describe("toBlenderPropertyGroup", () => {
  it("produces identical output across repeated exports with cached RGBA tuples and static titles", () => {
    const theme = createTestTheme();
    const first = toBlenderPropertyGroup(theme);
    const second = toBlenderPropertyGroup(theme);

    expect(second).toEqual(first);
    expect(first.pythonScript).toContain(
      `primary: bpy.props.FloatVectorProperty(name="Primary", subtype='COLOR', size=4, min=0.0, max=1.0, default=(0.0627, 0.1255, 0.1882, 1), update=on_ktheme_update)`,
    );
    expect(first.pythonScript).toContain(
      `on_primary_container: bpy.props.FloatVectorProperty(name="On Primary Container", subtype='COLOR', size=4, min=0.0, max=1.0, default=(1, 1, 1, 1), update=on_ktheme_update)`,
    );
    expect(first.pythonScript).toContain(
      `semantic_critical: bpy.props.FloatVectorProperty(name="Semantic Critical", subtype='COLOR', size=4, min=0.0, max=1.0, default=(0.8275, 0.1843, 0.1843, 1), update=on_ktheme_update)`,
    );
  });

  it("supports 8-digit hex colors with alpha channel", () => {
    const theme = createTestTheme({
      primary: "#FF800080",
    });
    const exported = toBlenderPropertyGroup(theme);

    expect(exported.pythonScript).toContain(
      `primary: bpy.props.FloatVectorProperty(name="Primary", subtype='COLOR', size=4, min=0.0, max=1.0, default=(1, 0.502, 0, 0.502), update=on_ktheme_update)`,
    );
  });

  it("falls back to default RGBA tuple for invalid hex colors", () => {
    const theme = createTestTheme({
      primary: "not-a-hex",
      secondary: "#ZZZZZZ",
      tertiary: "#123",
    });
    const exported = toBlenderPropertyGroup(theme);

    expect(exported.pythonScript).toContain(
      `primary: bpy.props.FloatVectorProperty(name="Primary", subtype='COLOR', size=4, min=0.0, max=1.0, default=(0.5, 0.5, 0.5, 1), update=on_ktheme_update)`,
    );
    expect(exported.pythonScript).toContain(
      `secondary: bpy.props.FloatVectorProperty(name="Secondary", subtype='COLOR', size=4, min=0.0, max=1.0, default=(0.5, 0.5, 0.5, 1), update=on_ktheme_update)`,
    );
    expect(exported.pythonScript).toContain(
      `tertiary: bpy.props.FloatVectorProperty(name="Tertiary", subtype='COLOR', size=4, min=0.0, max=1.0, default=(0.5, 0.5, 0.5, 1), update=on_ktheme_update)`,
    );
  });

  it("maps all 32 standard color keys to expected Title Case names", () => {
    const exported = toBlenderPropertyGroup(createTestTheme());
    const expectedTitles: Record<string, string> = {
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

    for (const [key, title] of Object.entries(expectedTitles)) {
      expect(exported.pythonScript).toContain(
        `    ${key}: bpy.props.FloatVectorProperty(name="${title}",`,
      );
    }
  });
});
