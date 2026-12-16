import React from "react";
import "@testing-library/jest-dom";
import { act, render } from "@testing-library/react";
import { ThemePreview } from "./ThemePreview";
import { useTheme } from "../../state/ThemeContext";
import {
  createDefaultTheme,
  DEFAULT_EFFECTS,
} from "../../utils/theme-defaults";

jest.mock("../../state/ThemeContext", () => ({
  useTheme: jest.fn(),
}));

function mockMatchMedia(initialMatches: boolean) {
  let matches = initialMatches;
  const listeners = new Set<(event: MediaQueryListEvent) => void>();

  const mql = {
    get matches() {
      return matches;
    },
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addEventListener: jest.fn(
      (type: string, listener: (event: MediaQueryListEvent) => void) => {
        if (type === "change") listeners.add(listener);
      },
    ),
    removeEventListener: jest.fn(
      (type: string, listener: (event: MediaQueryListEvent) => void) => {
        if (type === "change") listeners.delete(listener);
      },
    ),
    addListener: jest.fn(),
    removeListener: jest.fn(),
    dispatchEvent: jest.fn(),
  };

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: jest.fn().mockReturnValue(mql),
  });

  return {
    setMatches(next: boolean) {
      matches = next;
      const event = { matches: next } as MediaQueryListEvent;
      listeners.forEach((listener) => listener(event));
    },
  };
}

function buildTheme(
  reducedMotionPolicy: "none" | "reduce" | "disable",
  animationDuration = 400,
) {
  return {
    ...createDefaultTheme(),
    effects: {
      ...DEFAULT_EFFECTS,
      metallic: {
        ...DEFAULT_EFFECTS.metallic!,
        enabled: true,
      },
      shimmer: {
        ...DEFAULT_EFFECTS.shimmer!,
        enabled: true,
        speed: 3,
      },
      animations: {
        enabled: true,
        duration: animationDuration,
        easing: "ease-in-out" as const,
        reducedMotionPolicy,
      },
    },
  };
}

describe("ThemePreview reducedMotionPolicy support", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("disables preview animations and shimmer when OS reduced motion is active and policy is disable", () => {
    mockMatchMedia(true);
    (useTheme as jest.Mock).mockReturnValue({
      state: { currentTheme: buildTheme("disable", 400) },
    });

    const { container } = render(<ThemePreview />);
    const frame = container.querySelector(".preview-frame") as HTMLElement;
    const metallic = container.querySelector(".pv-metallic") as HTMLElement;

    expect(frame).toHaveAttribute("data-reduced-motion", "true");
    expect(frame).toHaveAttribute("data-reduced-motion-policy", "disable");
    expect(frame).not.toHaveClass("effects-animated");
    expect(frame.style.animationDuration).toBe("");
    expect(metallic).not.toHaveClass("pv-shimmer");
  });

  it("reduces animation duration and disables shimmer when OS reduced motion is active and policy is reduce", () => {
    mockMatchMedia(true);
    (useTheme as jest.Mock).mockReturnValue({
      state: { currentTheme: buildTheme("reduce", 400) },
    });

    const { container } = render(<ThemePreview />);
    const frame = container.querySelector(".preview-frame") as HTMLElement;
    const metallic = container.querySelector(".pv-metallic") as HTMLElement;

    expect(frame).toHaveAttribute("data-reduced-motion", "true");
    expect(frame).toHaveAttribute("data-reduced-motion-policy", "reduce");
    expect(frame).toHaveClass("effects-animated");
    expect(frame.style.animationDuration).toBe("140ms");
    expect(metallic).not.toHaveClass("pv-shimmer");
  });

  it("keeps configured animation duration when policy is none and responds live to matchMedia changes", () => {
    const media = mockMatchMedia(false);
    (useTheme as jest.Mock).mockReturnValue({
      state: { currentTheme: buildTheme("none", 400) },
    });

    const { container } = render(<ThemePreview />);
    const frame = container.querySelector(".preview-frame") as HTMLElement;
    const metallic = container.querySelector(".pv-metallic") as HTMLElement;

    expect(frame).toHaveAttribute("data-reduced-motion", "false");
    expect(frame).toHaveClass("effects-animated");
    expect(frame.style.animationDuration).toBe("400ms");
    expect(metallic).toHaveClass("pv-shimmer");

    act(() => {
      media.setMatches(true);
    });

    expect(frame).toHaveAttribute("data-reduced-motion", "true");
    expect(frame).toHaveClass("effects-animated");
    expect(frame.style.animationDuration).toBe("400ms");
    expect(metallic).not.toHaveClass("pv-shimmer");
  });
});
