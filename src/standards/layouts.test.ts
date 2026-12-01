import Ajv2020 from "ajv/dist/2020";
import fs from "fs";
import path from "path";
import schema from "./layouts.schema.json";
import materialDesign from "../../themes/examples/material-design.json";
import liquidGlass from "../../themes/examples/liquid-glass.json";
import {
  getLayoutStandard,
  lcarsFrameGeometry,
  LAYOUT_STANDARDS,
  resolveLayoutStandard,
} from "./layouts";

describe("Universal layout standards v1", () => {
  const validate = new Ajv2020({ strict: true }).compile(schema);
  it("validates the portable contract and rejects missing layouts, mismatched IDs, and undersized targets", () => {
    expect(validate(LAYOUT_STANDARDS)).toBe(true);
    const invalid = JSON.parse(JSON.stringify(LAYOUT_STANDARDS));
    delete invalid.layouts.press;
    expect(validate(invalid)).toBe(false);
    const mismatched = JSON.parse(JSON.stringify(LAYOUT_STANDARDS));
    mismatched.layouts.sweep.id = "compose";
    expect(validate(mismatched)).toBe(false);
    const inaccessible = JSON.parse(JSON.stringify(LAYOUT_STANDARDS));
    inaccessible.common.minimumTarget = 24;
    expect(validate(inaccessible)).toBe(false);
    const undersizedMetadata = JSON.parse(JSON.stringify(LAYOUT_STANDARDS));
    undersizedMetadata.layouts.tiles.typography.minimumMetadata = 10;
    expect(validate(undersizedMetadata)).toBe(false);
  });
  it("registers seven independent layouts and accessible interaction requirements", () => {
    expect(Object.keys(LAYOUT_STANDARDS.layouts)).toEqual([
      "compose",
      "terminal",
      "sweep",
      "tiles",
      "glass",
      "rules",
      "press",
    ]);
    expect(LAYOUT_STANDARDS.common.minimumTarget).toBeGreaterThanOrEqual(48);
    expect(LAYOUT_STANDARDS.common.bodyContrast).toBeGreaterThanOrEqual(4.5);
    // K12: minimumMetadata is logical units, not points; the floor is 20
    // (WP7 Guide v2.0 p. 40: avoid type smaller than 15 pt = 20 px at the
    // guide's 96-dpi logical scale), so no layout may sit below it.
    expect(
      Object.values(LAYOUT_STANDARDS.layouts).every(
        (layout) => layout.typography.minimumMetadata >= 20,
      ),
    ).toBe(true);
    expect(LAYOUT_STANDARDS.common.themeLayers).toEqual([
      "layout",
      "palette",
      "effect",
    ]);
  });
  it("gives both opposing LCARS sweeps coincident inner/outer curve centers", () => {
    const f = lcarsFrameGeometry();
    expect(f.outerX).toBe(f.rail + f.inner);
    expect(f.headerBottom - f.outerY).toBe(f.headerBottom - f.bar - f.inner);
    expect(f.contentTop + f.outerY).toBe(f.shellTop + f.inner);
    expect(f.contentTop - f.headerBottom).toBe(f.gap);
    expect(f.field).toBe("#000000");
  });
  it("preserves media identity in Metro and consistent corners in Terminal", () => {
    expect(getLayoutStandard("tiles").typography.contentCase).toBe("preserve");
    expect(getLayoutStandard("tiles").typography.navigationCase).toBe(
      "lowercase",
    );
    expect(getLayoutStandard("tiles").maximumQuickActionHeight).toBe(160);
    expect(
      Object.values(getLayoutStandard("terminal").corners).every(
        (radius) => radius === 4,
      ),
    ).toBe(true);
  });
  it("documents the flat LCARS reference and quieter editorial actions", () => {
    expect(getLayoutStandard("sweep").referenceEffect).toBe("flat");
    expect(getLayoutStandard("sweep").player).toBe("docked-text");
    expect(getLayoutStandard("press").actions).toBe("quiet-solid");
    expect(getLayoutStandard("press").shadow).toBe("none");
  });
  it("resolves layout standards correctly based on theme metadata or layout ID string", () => {
    expect(resolveLayoutStandard("terminal").id).toBe("terminal");
    expect(resolveLayoutStandard("lcars-2400").id).toBe("sweep");
    expect(resolveLayoutStandard("metro-lumia").id).toBe("tiles");
    expect(resolveLayoutStandard("frutiger-aero").id).toBe("glass");
    expect(resolveLayoutStandard({ metadata: { id: "press-paper" } }).id).toBe(
      "press",
    );
    expect(resolveLayoutStandard(null).id).toBe("compose");
  });
  it("pins the K19 type-scale standard: rung names, platform precedents, floor", () => {
    const { typeScale } = LAYOUT_STANDARDS;
    // Rung names are the ones every typography-carrying canonical theme
    // already uses in its typography.fontSize / fontWeight blocks.
    expect(typeScale.sizeRungs).toEqual([
      "small",
      "medium",
      "large",
      "xlarge",
    ]);
    expect(typeScale.weightRungs).toEqual([
      "light",
      "regular",
      "medium",
      "bold",
    ]);
    // Platform precedents stay verbatim with their canonical theme
    // files: M3 (Google design tokens v0.192) and Liquid Glass (HIG).
    const m3 = typeScale.platformPrecedents["material-design"];
    expect(m3.small).toBe(materialDesign.typography.fontSize.small);
    expect(m3.medium).toBe(materialDesign.typography.fontSize.medium);
    expect(m3.large).toBe(materialDesign.typography.fontSize.large);
    expect(m3.xlarge).toBe(materialDesign.typography.fontSize.xlarge);
    expect(m3.lineHeight).toBe(materialDesign.typography.lineHeight);
    const lg = typeScale.platformPrecedents["liquid-glass"];
    expect(lg.small).toBe(liquidGlass.typography.fontSize.small);
    expect(lg.medium).toBe(liquidGlass.typography.fontSize.medium);
    expect(lg.large).toBe(liquidGlass.typography.fontSize.large);
    expect(lg.xlarge).toBe(liquidGlass.typography.fontSize.xlarge);
    expect(lg.lineHeight).toBe(liquidGlass.typography.lineHeight);
    // The floor is 20 logical units (WP7 Guide v2.0 p. 40: 15 pt = 20 px
    // at the guide's 96-dpi scale, K12) and no layout sits below it.
    expect(typeScale.floor).toBe(20);
    expect(
      Object.values(LAYOUT_STANDARDS.layouts).every(
        (layout) => layout.typography.minimumMetadata >= typeScale.floor,
      ),
    ).toBe(true);
    expect(typeScale.rules.length).toBeGreaterThan(0);
  });
  it("pins the K19 motion standard: profiles, settled settle, proposed rest", () => {
    const { motion } = LAYOUT_STANDARDS;
    expect(motion.profiles).toEqual(["STANDARD", "EXPRESSIVE"]);
    // Settle is the one settled token: 280 ms, implemented in
    // pivot-header.jsx, inside the proposed 250-300 ms range.
    expect(motion.tokens.settle).toContain("280 ms");
    expect(motion.tokens.settle).toContain("cubic-bezier(0.1, 0.9, 0.2, 1)");
    expect(motion.tokens.press).toContain("PROPOSED");
    expect(motion.tokens.reflow).toContain("PROPOSED");
    expect(motion.tokens.reducedMotion).toContain("respect-system");
    expect(motion.rules.length).toBeGreaterThan(0);
  });
  it("pins the K21 renderer adoption: pivot settle literals follow motion.tokens.settle", () => {
    const { motion } = LAYOUT_STANDARDS;
    const settleMs = Number(motion.tokens.settle.match(/(\d+)\s*ms/)![1]);
    const settleEase = motion.tokens.settle.match(/cubic-bezier\([^)]+\)/)![0];
    // pivot-header.jsx: the React component wires the token — same value,
    // not a re-time — and cites it as the source.
    const pivot = fs.readFileSync(
      path.join(__dirname, "../../pivot-header.jsx"),
      "utf8",
    );
    expect(Number(pivot.match(/PIVOT_SETTLE_MS\s*=\s*(\d+)/)![1])).toBe(
      settleMs,
    );
    expect(pivot.match(/PIVOT_SETTLE_EASE\s*=\s*"([^"]+)"/)![1]).toBe(
      settleEase,
    );
    expect(pivot).toContain("motion.tokens.settle");
    // themes/examples/iconic-previews.html: the vanilla port keeps the same
    // transition and the same settle + 20 ms normalise slack.
    const vanilla = fs.readFileSync(
      path.join(__dirname, "../../themes/examples/iconic-previews.html"),
      "utf8",
    );
    const anim = vanilla.match(
      /\.pv-anim\s*\{\s*transition:\s*transform\s*(\d+)ms\s*(cubic-bezier\([^)]+\))/,
    )!;
    expect(Number(anim[1])).toBe(settleMs);
    expect(anim[2]).toBe(settleEase);
    expect(
      Number(vanilla.match(/setTimeout\(normalise,\s*(\d+)\)/)![1]),
    ).toBe(settleMs + 20);
    expect(vanilla).toContain("motion.tokens.settle");
  });
});
