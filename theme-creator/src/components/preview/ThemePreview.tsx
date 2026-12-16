import { useEffect, useMemo, useState } from "react";
import { useTheme } from "../../state/ThemeContext";
import type { KTheme } from "../../types/theme";

function getPrefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getCSSVars(
  theme: KTheme,
  prefersReducedMotion: boolean,
): React.CSSProperties {
  const c = theme.colorScheme;
  const effects = theme.effects || {};
  const typo = theme.typography;
  const metallic = effects.metallic;
  const shadows = effects.shadows;
  const gradients = effects.gradients;
  const focusRing = effects.focusRing;
  const transitions = effects.transitions;

  const vars: Record<string, string> = {
    "--ktheme-primary": c.primary,
    "--ktheme-on-primary": c.onPrimary,
    "--ktheme-primary-container": c.primaryContainer,
    "--ktheme-on-primary-container": c.onPrimaryContainer,
    "--ktheme-secondary": c.secondary,
    "--ktheme-on-secondary": c.onSecondary,
    "--ktheme-secondary-container": c.secondaryContainer,
    "--ktheme-on-secondary-container": c.onSecondaryContainer,
    "--ktheme-tertiary": c.tertiary,
    "--ktheme-on-tertiary": c.onTertiary,
    "--ktheme-background": c.background,
    "--ktheme-on-background": c.onBackground,
    "--ktheme-surface": c.surface,
    "--ktheme-on-surface": c.onSurface,
    "--ktheme-surface-variant": c.surfaceVariant,
    "--ktheme-on-surface-variant": c.onSurfaceVariant,
    "--ktheme-outline": c.outline,
    "--ktheme-error": c.error,
    "--ktheme-on-error": c.onError,

    "--md-sys-color-primary": c.primary,
    "--md-sys-color-on-primary": c.onPrimary,
    "--md-sys-color-primary-container": c.primaryContainer,
    "--md-sys-color-on-primary-container": c.onPrimaryContainer,
    "--md-sys-color-secondary": c.secondary,
    "--md-sys-color-on-secondary": c.onSecondary,
    "--md-sys-color-secondary-container": c.secondaryContainer,
    "--md-sys-color-on-secondary-container": c.onSecondaryContainer,
    "--md-sys-color-tertiary": c.tertiary,
    "--md-sys-color-on-tertiary": c.onTertiary,
    "--md-sys-color-background": c.background,
    "--md-sys-color-on-background": c.onBackground,
    "--md-sys-color-surface": c.surface,
    "--md-sys-color-on-surface": c.onSurface,
    "--md-sys-color-surface-variant": c.surfaceVariant,
    "--md-sys-color-on-surface-variant": c.onSurfaceVariant,
    "--md-sys-color-outline": c.outline,
    "--md-sys-color-error": c.error,
    "--md-sys-color-on-error": c.onError,

    "--c-primary": c.primary,
    "--c-on-primary": c.onPrimary,
    "--c-primary-container": c.primaryContainer,
    "--c-on-primary-container": c.onPrimaryContainer,
    "--c-secondary": c.secondary,
    "--c-on-secondary": c.onSecondary,
    "--c-secondary-container": c.secondaryContainer,
    "--c-on-secondary-container": c.onSecondaryContainer,
    "--c-tertiary": c.tertiary,
    "--c-on-tertiary": c.onTertiary,
    "--c-background": c.background,
    "--c-on-background": c.onBackground,
    "--c-surface": c.surface,
    "--c-on-surface": c.onSurface,
    "--c-surface-variant": c.surfaceVariant,
    "--c-on-surface-variant": c.onSurfaceVariant,
    "--c-outline": c.outline,
    "--c-error": c.error,
    "--c-on-error": c.onError,
    "--focus-color": focusRing?.color || c.primary,
    "--focus-width": `${focusRing?.enabled ? focusRing.width : 0}px`,
    "--focus-offset": `${focusRing?.offset || 0}px`,
  };

  if (typo) {
    vars["--font-family"] = typo.fontFamily;
    vars["--font-size-sm"] = `${typo.fontSize.small}px`;
    vars["--font-size-md"] = `${typo.fontSize.medium}px`;
    vars["--font-size-lg"] = `${typo.fontSize.large}px`;
    vars["--font-size-xl"] = `${typo.fontSize.xlarge}px`;
    vars["--line-height"] = String(typo.lineHeight);
    vars["--letter-spacing"] = `${typo.letterSpacing}px`;
  }

  if (shadows?.enabled) {
    vars["--shadow"] =
      `0 ${shadows.elevation}px ${shadows.blur}px ${shadows.color}`;
  } else {
    vars["--shadow"] = "none";
  }

  if (metallic?.enabled) {
    const g = metallic.gradient;
    vars["--metallic-gradient"] =
      `linear-gradient(135deg, ${g.shadow}, ${g.base}, ${g.highlight}, ${g.shimmer}, ${g.highlight}, ${g.base})`;
  }
  if (gradients?.enabled) {
    const stops = [...gradients.stops]
      .sort((a, b) => a.offset - b.offset)
      .map((stop) => `${stop.color} ${stop.offset * 100}%`)
      .join(", ");
    vars["--preview-background"] =
      `linear-gradient(${gradients.angle}deg, ${stops})`;
  } else vars["--preview-background"] = c.background;
  const effectiveTransitionDuration =
    prefersReducedMotion && transitions?.enabled
      ? Math.max(80, Math.round(transitions.duration * 0.4))
      : transitions?.duration ?? 0;
  vars["--preview-transition"] = transitions?.enabled
    ? transitions.properties
        .map(
          (property) => `${property} ${effectiveTransitionDuration}ms ease`,
        )
        .join(", ")
    : "none";

  return vars as React.CSSProperties;
}

export function ThemePreview() {
  const { state } = useTheme();
  const theme = state.currentTheme;
  const effects = theme.effects || {};
  const shimmer = effects.shimmer;
  const metallic = effects.metallic;
  const blur = effects.blur;
  const overlay = effects.overlays;
  const noise = effects.noise;
  const animations = effects.animations;
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    getPrefersReducedMotion,
  );

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mql.matches);
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", handleChange);
      return () => mql.removeEventListener("change", handleChange);
    }
    if (typeof mql.addListener === "function") {
      mql.addListener(handleChange);
      return () => mql.removeListener(handleChange);
    }
  }, []);

  const reducedMotionPolicy = animations?.reducedMotionPolicy ?? "reduce";
  const effectiveAnimationsEnabled =
    Boolean(animations?.enabled) &&
    !(prefersReducedMotion && reducedMotionPolicy === "disable");
  const effectiveAnimationDuration =
    effectiveAnimationsEnabled && animations
      ? prefersReducedMotion && reducedMotionPolicy === "reduce"
        ? Math.max(80, Math.round(animations.duration * 0.35))
        : animations.duration
      : undefined;
  const effectiveShimmerEnabled =
    Boolean(shimmer?.enabled) && !prefersReducedMotion;

  const previewVars = useMemo(
    () => getCSSVars(theme, prefersReducedMotion),
    [theme, prefersReducedMotion],
  );

  return (
    <div className="preview-wrapper" style={previewVars}>
      <div
        className={`preview-frame ${
          effectiveAnimationsEnabled ? "effects-animated" : ""
        }`}
        data-reduced-motion={prefersReducedMotion ? "true" : "false"}
        data-reduced-motion-policy={reducedMotionPolicy}
        style={{
          background: "var(--preview-background)",
          color: "var(--c-on-background)",
          fontFamily: "var(--font-family, system-ui)",
          backdropFilter: blur?.enabled ? `blur(${blur.radius}px)` : undefined,
          transition: "var(--preview-transition)",
          animationDuration:
            effectiveAnimationDuration !== undefined
              ? `${effectiveAnimationDuration}ms`
              : undefined,
          animationTimingFunction: effectiveAnimationsEnabled
            ? animations?.easing
            : undefined,
        }}
      >
        {overlay?.enabled && (
          <div
            className="pv-effect-layer"
            aria-hidden="true"
            style={{
              background: overlay.color,
              opacity: overlay.opacity,
              mixBlendMode: overlay.blendMode,
            }}
          />
        )}
        {noise?.enabled && (
          <div
            className="pv-effect-layer pv-noise"
            aria-hidden="true"
            style={{
              opacity: noise.opacity,
              backgroundSize: `${noise.scale}px ${noise.scale}px`,
            }}
          />
        )}
        {/* App bar */}
        <div
          className="pv-appbar"
          style={{
            background: "var(--c-surface)",
            color: "var(--c-on-surface)",
            boxShadow: "var(--shadow)",
          }}
        >
          <span
            className="pv-appbar-title"
            style={{ fontSize: "var(--font-size-lg)", fontWeight: 700 }}
          >
            {theme.metadata.name || "Theme Preview"}
          </span>
          <div className="pv-appbar-actions">
            <div
              className="pv-chip"
              style={{
                background: "var(--c-primary)",
                color: "var(--c-on-primary)",
              }}
            >
              Active
            </div>
            <div
              className="pv-chip-outline"
              style={{
                borderColor: "var(--c-outline)",
                color: "var(--c-on-surface-variant)",
              }}
            >
              v{theme.metadata.version}
            </div>
          </div>
        </div>

        {/* Content cards */}
        <div className="pv-content">
          <div
            className="pv-card"
            style={{
              background: "var(--c-primary)",
              color: "var(--c-on-primary)",
              boxShadow: "var(--shadow)",
            }}
          >
            <h3 style={{ fontSize: "var(--font-size-lg)" }}>Primary Card</h3>
            <p
              style={{
                fontSize: "var(--font-size-md)",
                lineHeight: "var(--line-height)",
              }}
            >
              This card demonstrates the primary color. Text should be clearly
              readable against this background.
            </p>
            <button
              className="pv-btn"
              style={{
                background: "var(--c-on-primary)",
                color: "var(--c-primary)",
              }}
            >
              Action
            </button>
          </div>

          <div
            className="pv-card"
            style={{
              background: "var(--c-secondary-container)",
              color: "var(--c-on-secondary-container)",
              boxShadow: "var(--shadow)",
            }}
          >
            <h3 style={{ fontSize: "var(--font-size-lg)" }}>
              Secondary Container
            </h3>
            <p
              style={{
                fontSize: "var(--font-size-md)",
                lineHeight: "var(--line-height)",
                color: "var(--c-on-secondary-container)",
              }}
            >
              Container colors provide subtle backgrounds for content grouping.
            </p>
            <div className="pv-row">
              <button
                className="pv-btn"
                style={{
                  background: "var(--c-secondary)",
                  color: "var(--c-on-secondary)",
                }}
              >
                Accept
              </button>
              <button
                className="pv-btn-outline"
                style={{
                  borderColor: "var(--c-outline)",
                  color: "var(--c-on-secondary-container)",
                }}
              >
                Cancel
              </button>
            </div>
          </div>

          <div
            className="pv-card"
            style={{
              background: "var(--c-surface)",
              color: "var(--c-on-surface)",
              boxShadow: "var(--shadow)",
            }}
          >
            <h3 style={{ fontSize: "var(--font-size-lg)" }}>Surface Card</h3>
            <p
              style={{
                fontSize: "var(--font-size-md)",
                lineHeight: "var(--line-height)",
                color: "var(--c-on-surface-variant)",
              }}
            >
              Surface variant text appears in a slightly muted tone for
              hierarchy.
            </p>

            {/* Metallic element */}
            {metallic?.enabled && (
              <div
                className={`pv-metallic ${
                  effectiveShimmerEnabled ? "pv-shimmer" : ""
                }`}
                style={{
                  background: "var(--metallic-gradient)",
                  backgroundSize: effectiveShimmerEnabled
                    ? "200% 100%"
                    : undefined,
                  animationDuration: effectiveShimmerEnabled
                    ? `${shimmer?.speed}s`
                    : undefined,
                  color: metallic.gradient.shadow,
                  boxShadow: "var(--shadow)",
                }}
              >
                Metallic Effect
              </div>
            )}

            {/* Input sample */}
            <div className="pv-input-row">
              <div
                className="pv-input"
                style={{
                  borderColor: "var(--c-outline)",
                  color: "var(--c-on-surface)",
                  background: "var(--c-surface-variant)",
                }}
              >
                Sample input field
              </div>
            </div>
          </div>

          {/* Error state */}
          <div
            className="pv-card"
            style={{
              background: "var(--c-error)",
              color: "var(--c-on-error)",
              boxShadow: "var(--shadow)",
            }}
          >
            <h3 style={{ fontSize: "var(--font-size-md)" }}>Error State</h3>
            <p style={{ fontSize: "var(--font-size-sm)" }}>
              This is how error states will appear.
            </p>
          </div>

          {/* Color palette strip */}
          <div className="pv-palette-strip">
            {[
              "primary",
              "secondary",
              "tertiary",
              "error",
              "background",
              "surface",
            ].map((key) => (
              <div
                key={key}
                className="pv-palette-swatch"
                style={{ background: `var(--c-${key})` }}
                title={key}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
