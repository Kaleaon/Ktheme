import { useId, type ReactNode } from "react";
import { useTheme } from "../../state/ThemeContext";
import { METALLIC_PRESETS } from "../../utils/theme-defaults";
import type { MetallicVariant, VisualEffects } from "../../types/theme";
import { DEFAULT_EFFECTS } from "../../utils/theme-defaults";

export function EffectsEditor() {
  const { state, dispatch } = useTheme();
  const effects = { ...DEFAULT_EFFECTS, ...state.currentTheme.effects };

  const metallicEnabledId = useId();
  const metallicVariantId = useId();
  const metallicIntensityId = useId();
  const metallicGradientBaseId = useId();

  const shadowsEnabledId = useId();
  const shadowsElevationId = useId();
  const shadowsBlurId = useId();

  const shimmerEnabledId = useId();
  const shimmerSpeedId = useId();
  const shimmerIntensityId = useId();
  const shimmerAngleId = useId();

  const gradientStopsBaseId = useId();
  const overlayColorId = useId();
  const overlayBlendModeId = useId();
  const focusRingColorId = useId();
  const animationsEasingId = useId();
  const animationsReducedMotionPolicyId = useId();
  const transitionsPropertiesId = useId();

  function updateEffects(patch: Partial<VisualEffects>) {
    dispatch({ type: "UPDATE_EFFECTS", payload: patch });
  }

  const metallic = effects.metallic || {
    enabled: false,
    variant: "GOLD" as MetallicVariant,
    gradient: METALLIC_PRESETS.GOLD,
    intensity: 0.6,
  };

  const shadows = effects.shadows || {
    enabled: true,
    elevation: 4,
    blur: 8,
    color: "#00000040",
  };

  const shimmer = effects.shimmer || {
    enabled: false,
    speed: 3,
    intensity: 0.5,
    angle: 135,
  };

  const blur = effects.blur!;
  const gradients = effects.gradients!;
  const animations = effects.animations!;
  const transitions = effects.transitions!;
  const overlays = effects.overlays!;
  const focusRing = effects.focusRing!;
  const noise = effects.noise!;

  return (
    <section className="editor-section">
      <h3 className="section-title">Effects</h3>

      {/* Metallic */}
      <div className="effect-block">
        <label className="toggle-row" htmlFor={metallicEnabledId}>
          <input
            id={metallicEnabledId}
            type="checkbox"
            checked={metallic.enabled}
            onChange={(e) =>
              updateEffects({
                metallic: { ...metallic, enabled: e.target.checked },
              })
            }
          />
          <span className="toggle-label">Metallic Effect</span>
        </label>
        {metallic.enabled && (
          <div className="effect-controls">
            <label className="form-field" htmlFor={metallicVariantId}>
              <span className="field-label">Variant</span>
              <select
                id={metallicVariantId}
                value={metallic.variant}
                onChange={(e) => {
                  const v = e.target.value as MetallicVariant;
                  const preset = METALLIC_PRESETS[v] || METALLIC_PRESETS.GOLD;
                  updateEffects({
                    metallic: { ...metallic, variant: v, gradient: preset },
                  });
                }}
              >
                {Object.keys(METALLIC_PRESETS).map((v) => (
                  <option key={v} value={v}>
                    {v.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field" htmlFor={metallicIntensityId}>
              <span className="field-label">
                Intensity: {metallic.intensity}
              </span>
              <input
                id={metallicIntensityId}
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={metallic.intensity}
                aria-valuenow={metallic.intensity}
                aria-valuemin={0}
                aria-valuemax={1}
                aria-valuetext={`${metallic.intensity}`}
                aria-label="Metallic intensity"
                onChange={(e) =>
                  updateEffects({
                    metallic: {
                      ...metallic,
                      intensity: parseFloat(e.target.value),
                    },
                  })
                }
              />
            </label>
            <div className="gradient-preview-row">
              {Object.entries(metallic.gradient).map(([key, val]) => {
                const pickerId = `${metallicGradientBaseId}-${key}`;
                return (
                  <label
                    key={key}
                    className="color-picker mini"
                    htmlFor={pickerId}
                  >
                    <input
                      id={pickerId}
                      type="color"
                      className="k-target-min-size"
                      value={val}
                      onChange={(e) =>
                        updateEffects({
                          metallic: {
                            ...metallic,
                            gradient: {
                              ...metallic.gradient,
                              [key]: e.target.value,
                            },
                          },
                        })
                      }
                    />
                    <span className="color-label">{key}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Shadows */}
      <div className="effect-block">
        <label className="toggle-row" htmlFor={shadowsEnabledId}>
          <input
            id={shadowsEnabledId}
            type="checkbox"
            checked={shadows.enabled}
            onChange={(e) =>
              updateEffects({
                shadows: { ...shadows, enabled: e.target.checked },
              })
            }
          />
          <span className="toggle-label">Shadows</span>
        </label>
        {shadows.enabled && (
          <div className="effect-controls">
            <label className="form-field" htmlFor={shadowsElevationId}>
              <span className="field-label">
                Elevation: {shadows.elevation}
              </span>
              <input
                id={shadowsElevationId}
                type="range"
                min="0"
                max="24"
                step="1"
                value={shadows.elevation}
                aria-valuenow={shadows.elevation}
                aria-valuemin={0}
                aria-valuemax={24}
                aria-valuetext={`${shadows.elevation}`}
                aria-label="Shadow elevation"
                onChange={(e) =>
                  updateEffects({
                    shadows: {
                      ...shadows,
                      elevation: parseInt(e.target.value),
                    },
                  })
                }
              />
            </label>
            <label className="form-field" htmlFor={shadowsBlurId}>
              <span className="field-label">Blur: {shadows.blur}px</span>
              <input
                id={shadowsBlurId}
                type="range"
                min="0"
                max="48"
                step="1"
                value={shadows.blur}
                aria-valuenow={shadows.blur}
                aria-valuemin={0}
                aria-valuemax={48}
                aria-valuetext={`${shadows.blur}px`}
                aria-label="Shadow blur"
                onChange={(e) =>
                  updateEffects({
                    shadows: { ...shadows, blur: parseInt(e.target.value) },
                  })
                }
              />
            </label>
          </div>
        )}
      </div>

      {/* Shimmer */}
      <div className="effect-block">
        <label className="toggle-row" htmlFor={shimmerEnabledId}>
          <input
            id={shimmerEnabledId}
            type="checkbox"
            checked={shimmer.enabled}
            onChange={(e) =>
              updateEffects({
                shimmer: { ...shimmer, enabled: e.target.checked },
              })
            }
          />
          <span className="toggle-label">Shimmer</span>
        </label>
        {shimmer.enabled && (
          <div className="effect-controls">
            <label className="form-field" htmlFor={shimmerSpeedId}>
              <span className="field-label">Speed: {shimmer.speed}s</span>
              <input
                id={shimmerSpeedId}
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={shimmer.speed}
                aria-valuenow={shimmer.speed}
                aria-valuemin={1}
                aria-valuemax={10}
                aria-valuetext={`${shimmer.speed}s`}
                aria-label="Shimmer speed"
                onChange={(e) =>
                  updateEffects({
                    shimmer: { ...shimmer, speed: parseFloat(e.target.value) },
                  })
                }
              />
            </label>
            <label className="form-field" htmlFor={shimmerIntensityId}>
              <span className="field-label">
                Intensity: {shimmer.intensity}
              </span>
              <input
                id={shimmerIntensityId}
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={shimmer.intensity}
                aria-valuenow={shimmer.intensity}
                aria-valuemin={0}
                aria-valuemax={1}
                aria-valuetext={`${shimmer.intensity}`}
                aria-label="Shimmer intensity"
                onChange={(e) =>
                  updateEffects({
                    shimmer: {
                      ...shimmer,
                      intensity: parseFloat(e.target.value),
                    },
                  })
                }
              />
            </label>
            <label className="form-field" htmlFor={shimmerAngleId}>
              <span className="field-label">Angle: {shimmer.angle}deg</span>
              <input
                id={shimmerAngleId}
                type="range"
                min="0"
                max="360"
                step="5"
                value={shimmer.angle}
                aria-valuenow={shimmer.angle}
                aria-valuemin={0}
                aria-valuemax={360}
                aria-valuetext={`${shimmer.angle}deg`}
                aria-label="Shimmer angle"
                onChange={(e) =>
                  updateEffects({
                    shimmer: { ...shimmer, angle: parseInt(e.target.value) },
                  })
                }
              />
            </label>
          </div>
        )}
      </div>

      <EffectToggle
        label="Surface Gradient"
        enabled={gradients.enabled}
        onToggle={(enabled) =>
          updateEffects({ gradients: { ...gradients, enabled } })
        }
      >
        <Range
          label="Angle"
          value={gradients.angle}
          min={0}
          max={360}
          step={5}
          suffix="deg"
          onChange={(angle) =>
            updateEffects({ gradients: { ...gradients, angle } })
          }
        />
        {gradients.stops.map((stop, index) => {
          const stopColorId = `${gradientStopsBaseId}-${index}`;
          return (
            <div className="gradient-stop" key={index}>
              <label className="color-picker" htmlFor={stopColorId}>
                <input
                  id={stopColorId}
                  type="color"
                  className="k-target-min-size"
                  value={stop.color}
                  onChange={(e) =>
                    updateEffects({
                      gradients: {
                        ...gradients,
                        stops: gradients.stops.map((item, i) =>
                          i === index
                            ? { ...item, color: e.target.value }
                            : item,
                        ),
                      },
                    })
                  }
                />
                <span className="color-label">Stop {index + 1}</span>
              </label>
              <Range
                label="Position"
                value={Math.round(stop.offset * 100)}
                min={0}
                max={100}
                suffix="%"
                onChange={(offset) =>
                  updateEffects({
                    gradients: {
                      ...gradients,
                      stops: gradients.stops.map((item, i) =>
                        i === index ? { ...item, offset: offset / 100 } : item,
                      ),
                    },
                  })
                }
              />
            </div>
          );
        })}
      </EffectToggle>

      <EffectToggle
        label="Backdrop Blur"
        enabled={blur.enabled}
        onToggle={(enabled) => updateEffects({ blur: { ...blur, enabled } })}
      >
        <Range
          label="Radius"
          value={blur.radius}
          min={0}
          max={40}
          suffix="px"
          onChange={(radius) => updateEffects({ blur: { ...blur, radius } })}
        />
      </EffectToggle>

      <EffectToggle
        label="Color Overlay"
        enabled={overlays.enabled}
        onToggle={(enabled) =>
          updateEffects({ overlays: { ...overlays, enabled } })
        }
      >
        <label className="color-picker" htmlFor={overlayColorId}>
          <input
            id={overlayColorId}
            type="color"
            className="k-target-min-size"
            value={overlays.color}
            onChange={(e) =>
              updateEffects({
                overlays: { ...overlays, color: e.target.value },
              })
            }
          />
          <span className="color-label">Overlay color</span>
        </label>
        <Range
          label="Opacity"
          value={overlays.opacity}
          min={0}
          max={1}
          step={0.01}
          onChange={(opacity) =>
            updateEffects({ overlays: { ...overlays, opacity } })
          }
        />
        <label className="form-field" htmlFor={overlayBlendModeId}>
          <span className="field-label">Blend mode</span>
          <select
            id={overlayBlendModeId}
            value={overlays.blendMode}
            onChange={(e) =>
              updateEffects({
                overlays: {
                  ...overlays,
                  blendMode: e.target.value as typeof overlays.blendMode,
                },
              })
            }
          >
            {[
              "normal",
              "multiply",
              "screen",
              "overlay",
              "soft-light",
              "hard-light",
            ].map((mode) => (
              <option key={mode}>{mode}</option>
            ))}
          </select>
        </label>
      </EffectToggle>

      <EffectToggle
        label="Noise Texture"
        enabled={noise.enabled}
        onToggle={(enabled) => updateEffects({ noise: { ...noise, enabled } })}
      >
        <Range
          label="Opacity"
          value={noise.opacity}
          min={0}
          max={0.3}
          step={0.01}
          onChange={(opacity) =>
            updateEffects({ noise: { ...noise, opacity } })
          }
        />
        <Range
          label="Scale"
          value={noise.scale}
          min={2}
          max={16}
          suffix="px"
          onChange={(scale) => updateEffects({ noise: { ...noise, scale } })}
        />
      </EffectToggle>

      <EffectToggle
        label="Focus Ring"
        enabled={focusRing.enabled}
        onToggle={(enabled) =>
          updateEffects({ focusRing: { ...focusRing, enabled } })
        }
      >
        <label className="color-picker" htmlFor={focusRingColorId}>
          <input
            id={focusRingColorId}
            type="color"
            className="k-target-min-size"
            value={focusRing.color}
            onChange={(e) =>
              updateEffects({
                focusRing: { ...focusRing, color: e.target.value },
              })
            }
          />
          <span className="color-label">Ring color</span>
        </label>
        <Range
          label="Width"
          value={focusRing.width}
          min={1}
          max={8}
          suffix="px"
          onChange={(width) =>
            updateEffects({ focusRing: { ...focusRing, width } })
          }
        />
        <Range
          label="Offset"
          value={focusRing.offset}
          min={0}
          max={8}
          suffix="px"
          onChange={(offset) =>
            updateEffects({ focusRing: { ...focusRing, offset } })
          }
        />
      </EffectToggle>

      <EffectToggle
        label="Animations"
        enabled={animations.enabled}
        onToggle={(enabled) =>
          updateEffects({ animations: { ...animations, enabled } })
        }
      >
        <Range
          label="Duration"
          value={animations.duration}
          min={50}
          max={2000}
          step={50}
          suffix="ms"
          onChange={(duration) =>
            updateEffects({ animations: { ...animations, duration } })
          }
        />
        <label className="form-field" htmlFor={animationsEasingId}>
          <span className="field-label">Easing</span>
          <select
            id={animationsEasingId}
            value={animations.easing}
            onChange={(e) =>
              updateEffects({
                animations: {
                  ...animations,
                  easing: e.target.value as typeof animations.easing,
                },
              })
            }
          >
            {["linear", "ease", "ease-in", "ease-out", "ease-in-out"].map(
              (value) => (
                <option key={value}>{value}</option>
              ),
            )}
          </select>
        </label>
        <label className="form-field" htmlFor={animationsReducedMotionPolicyId}>
          <span className="field-label">Reduced motion policy</span>
          <select
            id={animationsReducedMotionPolicyId}
            value={animations.reducedMotionPolicy ?? "reduce"}
            onChange={(e) =>
              updateEffects({
                animations: {
                  ...animations,
                  reducedMotionPolicy: e.target
                    .value as NonNullable<
                    typeof animations.reducedMotionPolicy
                  >,
                },
              })
            }
          >
            {(["none", "reduce", "disable"] as const).map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </EffectToggle>

      <EffectToggle
        label="Transitions"
        enabled={transitions.enabled}
        onToggle={(enabled) =>
          updateEffects({ transitions: { ...transitions, enabled } })
        }
      >
        <Range
          label="Duration"
          value={transitions.duration}
          min={0}
          max={1000}
          step={25}
          suffix="ms"
          onChange={(duration) =>
            updateEffects({ transitions: { ...transitions, duration } })
          }
        />
        <label className="form-field" htmlFor={transitionsPropertiesId}>
          <span className="field-label">CSS properties</span>
          <input
            id={transitionsPropertiesId}
            type="text"
            value={transitions.properties.join(", ")}
            onChange={(e) =>
              updateEffects({
                transitions: {
                  ...transitions,
                  properties: e.target.value
                    .split(",")
                    .map((value) => value.trim())
                    .filter(Boolean),
                },
              })
            }
          />
        </label>
      </EffectToggle>
    </section>
  );
}

function Range({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <label className="form-field" htmlFor={id}>
      <span className="field-label">
        {label}: {value}
        {suffix}
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={`${value}${suffix}`}
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

function EffectToggle({
  label,
  enabled,
  onToggle,
  children,
}: {
  label: string;
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className="effect-block">
      <label className="toggle-row" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          checked={enabled}
          onChange={(e) => onToggle(e.target.checked)}
        />
        <span className="toggle-label">{label}</span>
      </label>
      {enabled && <div className="effect-controls">{children}</div>}
    </div>
  );
}
