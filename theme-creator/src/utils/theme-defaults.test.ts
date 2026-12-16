import {
  createDefaultTheme,
  DEFAULT_COLOR_SCHEME,
  DEFAULT_EFFECTS,
  DEFAULT_TYPOGRAPHY,
} from "./theme-defaults";

describe("createDefaultTheme", () => {
  it("produces deep copies of default constants with distinct object references", () => {
    const theme = createDefaultTheme();

    expect(theme.colorScheme).toEqual(DEFAULT_COLOR_SCHEME);
    expect(theme.colorScheme).not.toBe(DEFAULT_COLOR_SCHEME);
    expect(theme.colorScheme.stateLayers).not.toBe(
      DEFAULT_COLOR_SCHEME.stateLayers,
    );
    expect(theme.colorScheme.semanticRoles).not.toBe(
      DEFAULT_COLOR_SCHEME.semanticRoles,
    );

    expect(theme.effects).toEqual(DEFAULT_EFFECTS);
    expect(theme.effects).not.toBe(DEFAULT_EFFECTS);
    expect(theme.effects?.metallic).not.toBe(DEFAULT_EFFECTS.metallic);
    expect(theme.effects?.metallic?.gradient).not.toBe(
      DEFAULT_EFFECTS.metallic?.gradient,
    );
    expect(theme.effects?.gradients?.stops).not.toBe(
      DEFAULT_EFFECTS.gradients?.stops,
    );
    expect(theme.effects?.transitions?.properties).not.toBe(
      DEFAULT_EFFECTS.transitions?.properties,
    );

    expect(theme.typography).toEqual(DEFAULT_TYPOGRAPHY);
    expect(theme.typography).not.toBe(DEFAULT_TYPOGRAPHY);
    expect(theme.typography?.fontSize).not.toBe(DEFAULT_TYPOGRAPHY.fontSize);
    expect(theme.typography?.fontWeight).not.toBe(
      DEFAULT_TYPOGRAPHY.fontWeight,
    );
  });

  it("isolates mutations to returned themes from default constants and subsequent calls", () => {
    const first = createDefaultTheme();

    const originalPrimary = DEFAULT_COLOR_SCHEME.primary;
    const originalHover = DEFAULT_COLOR_SCHEME.stateLayers?.hover;
    const originalGradientBase = DEFAULT_EFFECTS.metallic?.gradient.base;
    const originalStopsLength = DEFAULT_EFFECTS.gradients?.stops.length ?? 0;
    const originalTransitionCount =
      DEFAULT_EFFECTS.transitions?.properties.length ?? 0;
    const originalMediumFontSize = DEFAULT_TYPOGRAPHY.fontSize.medium;

    first.colorScheme.primary = "#123456";
    if (first.colorScheme.stateLayers) {
      first.colorScheme.stateLayers.hover = "#00000000";
    }
    if (first.effects?.metallic) {
      first.effects.metallic.gradient.base = "#ABCDEF";
    }
    first.effects?.gradients?.stops.push({ offset: 0.5, color: "#FF00FF" });
    first.effects?.transitions?.properties.push("opacity");
    if (first.typography) {
      first.typography.fontSize.medium = 24;
    }

    expect(DEFAULT_COLOR_SCHEME.primary).toBe(originalPrimary);
    expect(DEFAULT_COLOR_SCHEME.stateLayers?.hover).toBe(originalHover);
    expect(DEFAULT_EFFECTS.metallic?.gradient.base).toBe(originalGradientBase);
    expect(DEFAULT_EFFECTS.gradients?.stops).toHaveLength(originalStopsLength);
    expect(DEFAULT_EFFECTS.transitions?.properties).toHaveLength(
      originalTransitionCount,
    );
    expect(DEFAULT_TYPOGRAPHY.fontSize.medium).toBe(originalMediumFontSize);

    const second = createDefaultTheme();
    expect(second.colorScheme.primary).toBe(originalPrimary);
    expect(second.colorScheme).not.toBe(first.colorScheme);
    expect(second.effects).not.toBe(first.effects);
    expect(second.typography).not.toBe(first.typography);
  });
});
