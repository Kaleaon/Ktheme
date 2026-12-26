import React, { useState } from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { Sidebar } from "./Sidebar";
import { useTheme } from "../../state/ThemeContext";

jest.mock("../../state/ThemeContext", () => ({
  useTheme: jest.fn(),
}));

function SidebarHarness({ initialTab = "customize" }: { initialTab?: string }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  return <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />;
}

describe("Sidebar Vertical Tablist Keyboard Navigation", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useTheme as jest.Mock).mockReturnValue({
      state: {
        currentTheme: {
          darkMode: true,
          metadata: { name: "Midnight Theme" },
        },
        isDirty: false,
      },
      dispatch: jest.fn(),
    });
  });

  it("renders vertical tablist with preserved main-tab-* IDs and aria-controls=main-content", () => {
    render(<SidebarHarness />);

    const tablist = screen.getByRole("tablist", {
      name: "Theme creator sections",
    });
    expect(tablist).toHaveAttribute("aria-orientation", "vertical");

    const expectedIds = [
      ["Customize", "main-tab-customize"],
      ["AI Designer", "main-tab-ai"],
      ["Bluesky", "main-tab-bluesky"],
      ["Presets", "main-tab-presets"],
      ["Catalog Sync", "main-tab-catalog"],
    ];

    for (const [name, id] of expectedIds) {
      const tab = screen.getByRole("tab", { name });
      expect(tab).toHaveAttribute("id", id);
      expect(tab).toHaveAttribute("aria-controls", "main-content");
    }
  });

  it("moves DOM focus, aria-selected, and roving tabIndex on ArrowDown, ArrowUp, Home, and End", () => {
    render(<SidebarHarness />);

    const customizeTab = screen.getByRole("tab", { name: "Customize" });
    const aiTab = screen.getByRole("tab", { name: "AI Designer" });
    const catalogTab = screen.getByRole("tab", { name: "Catalog Sync" });

    expect(customizeTab).toHaveAttribute("aria-selected", "true");
    expect(customizeTab).toHaveAttribute("tabindex", "0");
    expect(aiTab).toHaveAttribute("aria-selected", "false");
    expect(aiTab).toHaveAttribute("tabindex", "-1");

    customizeTab.focus();
    expect(document.activeElement).toBe(customizeTab);

    // ArrowDown -> AI Designer
    fireEvent.keyDown(customizeTab, { key: "ArrowDown" });
    expect(document.activeElement).toBe(aiTab);
    expect(aiTab).toHaveAttribute("aria-selected", "true");
    expect(aiTab).toHaveAttribute("tabindex", "0");
    expect(customizeTab).toHaveAttribute("aria-selected", "false");
    expect(customizeTab).toHaveAttribute("tabindex", "-1");

    // ArrowUp -> Customize
    fireEvent.keyDown(aiTab, { key: "ArrowUp" });
    expect(document.activeElement).toBe(customizeTab);
    expect(customizeTab).toHaveAttribute("aria-selected", "true");
    expect(customizeTab).toHaveAttribute("tabindex", "0");

    // ArrowUp wraps -> Catalog Sync
    fireEvent.keyDown(customizeTab, { key: "ArrowUp" });
    expect(document.activeElement).toBe(catalogTab);
    expect(catalogTab).toHaveAttribute("aria-selected", "true");
    expect(catalogTab).toHaveAttribute("tabindex", "0");

    // Home -> Customize
    fireEvent.keyDown(catalogTab, { key: "Home" });
    expect(document.activeElement).toBe(customizeTab);
    expect(customizeTab).toHaveAttribute("aria-selected", "true");
    expect(customizeTab).toHaveAttribute("tabindex", "0");

    // End -> Catalog Sync
    fireEvent.keyDown(customizeTab, { key: "End" });
    expect(document.activeElement).toBe(catalogTab);
    expect(catalogTab).toHaveAttribute("aria-selected", "true");
    expect(catalogTab).toHaveAttribute("tabindex", "0");
  });

  it("ignores ArrowLeft and ArrowRight on the vertical sidebar tablist", () => {
    render(<SidebarHarness />);

    const customizeTab = screen.getByRole("tab", { name: "Customize" });
    customizeTab.focus();

    const rightEvent = new KeyboardEvent("keydown", {
      key: "ArrowRight",
      bubbles: true,
      cancelable: true,
    });
    customizeTab.dispatchEvent(rightEvent);
    expect(rightEvent.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(customizeTab);
    expect(customizeTab).toHaveAttribute("aria-selected", "true");

    const leftEvent = new KeyboardEvent("keydown", {
      key: "ArrowLeft",
      bubbles: true,
      cancelable: true,
    });
    customizeTab.dispatchEvent(leftEvent);
    expect(leftEvent.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(customizeTab);
    expect(customizeTab).toHaveAttribute("aria-selected", "true");
  });
});
