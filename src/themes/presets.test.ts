import { ThemeEngine } from "../core/ThemeEngine";
import type { Theme } from "../core/types";
import * as fs from "fs";
import * as path from "path";
import {
  AuroraGlassNightTheme,
  CalmClinicalTheme,
  FrutigerAeroTheme,
  InkTerminalModernTheme,
  LCARSTheme,
  NeoNoirNeonTheme,
  PresetThemes,
  SolarpunkCivicTheme,
  WindowsPhoneMetroTheme,
} from "./presets";
import { ThemeSets } from "./sets";

describe("preset themes coverage", () => {
  it("includes iconic and next-wave presets in exported map", () => {
    expect(PresetThemes.LCARS.metadata.id).toBe("lcars");
    expect(PresetThemes.WindowsPhoneMetro.metadata.id).toBe(
      "windows-phone-metro",
    );
    expect(PresetThemes.FrutigerAero.metadata.id).toBe("frutiger-aero");
    expect(PresetThemes.SolarpunkCivic.metadata.id).toBe("solarpunk-civic");
    expect(PresetThemes.NeoNoirNeon.metadata.id).toBe("neo-noir-neon");
    expect(PresetThemes.CalmClinical.metadata.id).toBe("calm-clinical");
    expect(PresetThemes.InkTerminalModern.metadata.id).toBe(
      "ink-terminal-modern",
    );
    expect(PresetThemes.AuroraGlassNight.metadata.id).toBe(
      "aurora-glass-night",
    );
  });

  it("keeps iconic and next-wave themes operational for runtime validation", () => {
    const engine = new ThemeEngine();

    expect(engine.validateTheme(LCARSTheme).valid).toBe(true);
    expect(engine.validateTheme(WindowsPhoneMetroTheme).valid).toBe(true);
    expect(engine.validateTheme(FrutigerAeroTheme).valid).toBe(true);
    expect(engine.validateTheme(SolarpunkCivicTheme).valid).toBe(true);
    expect(engine.validateTheme(NeoNoirNeonTheme).valid).toBe(true);
    expect(engine.validateTheme(CalmClinicalTheme).valid).toBe(true);
    expect(engine.validateTheme(InkTerminalModernTheme).valid).toBe(true);
    expect(engine.validateTheme(AuroraGlassNightTheme).valid).toBe(true);
    expect(LCARSTheme.adaptation?.layout?.navigationStyle).toBe("rail");
    expect(WindowsPhoneMetroTheme.adaptation?.layout?.navigationStyle).toBe(
      "pivot",
    );
    expect(FrutigerAeroTheme.adaptation?.layout?.panelStyle).toBe("glass");
    expect(
      InkTerminalModernTheme.typography?.fontFamily.toLowerCase(),
    ).toContain("mono");
  });

  it("exposes iconic and next-wave themes in curated sets for use-case coverage", () => {
    const iconic = ThemeSets.iconicInterfaces;
    const iconicActivation = ThemeSets.iconicActivation;
    const creative = ThemeSets.creativeStudio;
    const nextWave = ThemeSets.nextWave;

    expect(iconic.themes.map((theme) => theme.metadata.id)).toEqual(
      expect.arrayContaining(["lcars", "windows-phone-metro"]),
    );

    expect(iconicActivation.themes.map((theme) => theme.metadata.id)).toEqual(
      expect.arrayContaining([
        "windows-phone-metro",
        "lcars",
        "frutiger-aero",
        "neo-noir-neon",
      ]),
    );
    expect(creative.themes.map((theme) => theme.metadata.id)).toContain(
      "frutiger-aero",
    );
    expect(nextWave.themes.map((theme) => theme.metadata.id)).toEqual(
      expect.arrayContaining([
        "solarpunk-civic",
        "neo-noir-neon",
        "calm-clinical",
        "ink-terminal-modern",
        "aurora-glass-night",
      ]),
    );
  });

  it("locks preset metadata timestamps to stable release values", () => {
    const metadata = Object.values(PresetThemes)
      .map((theme) => ({
        id: theme.metadata.id,
        createdAt: theme.metadata.createdAt,
        updatedAt: theme.metadata.updatedAt,
      }))
      .sort((a, b) => a.id.localeCompare(b.id));

    expect(metadata).toMatchInlineSnapshot(`
[
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "art-deco",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "art-nouveau",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "aurora-glass-night",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "burgundy-rose-gold",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "calm-clinical",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "charcoal-champagne",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "deep-purple-platinum",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "emerald-silver",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "forest-copper",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "frutiger-aero",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "ink-terminal-modern",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "lcars",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-11-30T00:00:00.000Z",
    "id": "lcars-blue",
    "updatedAt": "2026-11-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-04-27T00:00:00.000Z",
    "id": "lcars-tng",
    "updatedAt": "2026-11-28T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "linkpoint-cobalt",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "linkpoint-gold",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-11-29T00:00:00.000Z",
    "id": "liquid-glass",
    "updatedAt": "2026-11-29T00:00:00.000Z",
  },
  {
    "createdAt": "2026-11-29T00:00:00.000Z",
    "id": "liquid-glass-dark",
    "updatedAt": "2026-11-29T00:00:00.000Z",
  },
  {
    "createdAt": "2026-11-29T00:00:00.000Z",
    "id": "material-design",
    "updatedAt": "2026-11-29T00:00:00.000Z",
  },
  {
    "createdAt": "2026-11-29T00:00:00.000Z",
    "id": "material-design-dark",
    "updatedAt": "2026-11-29T00:00:00.000Z",
  },
  {
    "createdAt": "2026-04-27T00:00:00.000Z",
    "id": "metro-cyan",
    "updatedAt": "2026-11-28T00:00:00.000Z",
  },
  {
    "createdAt": "2026-11-30T00:00:00.000Z",
    "id": "metro-magenta",
    "updatedAt": "2026-11-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-11-28T00:00:00.000Z",
    "id": "metro-zune",
    "updatedAt": "2026-11-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "midnight-amber",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "navy-gold",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "neo-noir-neon",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "obsidian-crimson",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "paper-ink",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "rose-gold",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "royal-bronze",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "royal-silver",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "slate-cyan",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "slate-gunmetal",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "solarpunk-civic",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
  {
    "createdAt": "2026-04-27T00:00:00.000Z",
    "id": "stargate-atlantis",
    "updatedAt": "2026-11-25T00:00:00.000Z",
  },
  {
    "createdAt": "2026-04-27T00:00:00.000Z",
    "id": "stargate-sg1",
    "updatedAt": "2026-11-25T00:00:00.000Z",
  },
  {
    "createdAt": "2026-03-30T00:00:00.000Z",
    "id": "windows-phone-metro",
    "updatedAt": "2026-03-30T00:00:00.000Z",
  },
]
`);
  });

  it("asserts all raw preset themes pass ThemeEngine validation with zero errors", () => {
    const engine = new ThemeEngine();
    for (const [key, theme] of Object.entries(PresetThemes)) {
      const result = engine.validateTheme(theme);
      expect(result.valid).toBe(true);
      expect(result.errors).toEqual([]);
    }
  });

  it("keeps the 11 generated presets verbatim against their canonical JSON (K16, K18, K20)", () => {
    // The 8 presets generated from themes/examples/*.json at K13 plus the 2
    // minted at K18 plus metro-zune promoted at K20 must carry the JSON
    // verbatim. K16 closed the type gap
    // that forced the M3 fixed roles + surfaceTint and the Liquid Glass
    // block to be dropped, so a preset that silently omits them fails here
    // instead of drifting.
    const generatedIds = [
      "lcars-tng",
      "metro-cyan",
      "stargate-atlantis",
      "stargate-sg1",
      "material-design",
      "material-design-dark",
      "liquid-glass",
      "liquid-glass-dark",
      "lcars-blue",
      "metro-magenta",
      "metro-zune",
    ];
    const examplesDir = path.resolve(__dirname, "../../themes/examples");
    for (const id of generatedIds) {
      const theme = JSON.parse(
        fs.readFileSync(path.join(examplesDir, `${id}.json`), "utf8"),
      ) as Theme;
      const preset = Object.values(PresetThemes).find(
        (t) => t.metadata.id === id,
      );
      expect(preset).toBeDefined();
      expect(preset).toEqual(theme);
    }
  });

  it("covers every canonical theme file in the engine preset registry (K13)", () => {
    // Every themes/examples/*.json is a canonical theme; the shared registry
    // (and the README catalog it generates) must list all of them, or the
    // docs silently drop themes the system actually ships.
    const examplesDir = path.resolve(__dirname, "../../themes/examples");
    const engineIds = new Set(
      Object.values(PresetThemes).map((theme) => theme.metadata.id),
    );
    const engine = new ThemeEngine();
    const files = fs
      .readdirSync(examplesDir)
      .filter((f) => f.endsWith(".json"))
      .sort();
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const theme = JSON.parse(
        fs.readFileSync(path.join(examplesDir, file), "utf8"),
      ) as { metadata: { id: string; name: string } };
      expect(engineIds.has(theme.metadata.id)).toBe(true);
      const preset = Object.values(PresetThemes).find(
        (t) => t.metadata.id === theme.metadata.id,
      );
      expect(preset).toBeDefined();
      expect(engine.validateTheme(preset!).valid).toBe(true);
    }
  });
});
