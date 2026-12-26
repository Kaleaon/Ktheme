import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { PresetsPanel } from "./PresetsPanel";
import { useTheme } from "../../state/ThemeContext";
import { PRESET_THEMES } from "../../utils/preset-themes";
import type { KTheme } from "../../types/theme";

jest.mock("../../state/ThemeContext", () => ({
  useTheme: jest.fn(),
}));

const mockSavedTheme = {
  metadata: {
    id: "saved-custom-1",
    name: "My Custom Theme",
    description: "A custom user theme",
    tags: ["custom", "test"],
  },
  colorScheme: {
    background: "#000000",
    onBackground: "#ffffff",
    primary: "#ff0000",
    secondary: "#00ff00",
    tertiary: "#0000ff",
    surface: "#111111",
    onSurface: "#eeeeee",
    error: "#ff0055",
    surfaceVariant: "#222222",
  },
};

describe("PresetsPanel Theme Deletion Dialog", () => {
  let mockDispatch: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    mockDispatch = jest.fn();
    (useTheme as jest.Mock).mockReturnValue({
      state: {
        savedThemes: [mockSavedTheme],
      },
      dispatch: mockDispatch,
    });
  });

  it("does not delete theme immediately when delete button is clicked, but opens confirmation dialog", () => {
    render(<PresetsPanel />);

    // Switch to Saved tab
    const savedTab = screen.getByRole("tab", { name: /Saved/i });
    fireEvent.click(savedTab);

    // Click Delete button on saved theme card
    const deleteCardBtn = screen.getByRole("button", {
      name: /Delete saved theme My Custom Theme/i,
    });
    fireEvent.click(deleteCardBtn);

    // DELETE_SAVED should not have been dispatched yet
    expect(mockDispatch).not.toHaveBeenCalledWith(
      expect.objectContaining({ type: "DELETE_SAVED" }),
    );

    // Modal dialog should be displayed with dialog role and aria-modal="true"
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog.getAttribute("aria-modal")).toBe("true");

    // Modal content check inside dialog
    const dialogUtils = within(dialog);
    expect(dialogUtils.getByText("Delete Theme")).toBeInTheDocument();
    expect(
      dialogUtils.getByText(/Are you sure you want to delete/i),
    ).toBeInTheDocument();
    expect(dialogUtils.getByText("My Custom Theme")).toBeInTheDocument();
  });

  it("dismisses modal and does not dispatch DELETE_SAVED when Cancel button is clicked", () => {
    render(<PresetsPanel />);

    // Switch to Saved tab and click delete icon
    fireEvent.click(screen.getByRole("tab", { name: /Saved/i }));
    fireEvent.click(
      screen.getByRole("button", {
        name: /Delete saved theme My Custom Theme/i,
      }),
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    // Click Cancel button
    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    fireEvent.click(cancelBtn);

    // Dialog should be closed
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(mockDispatch).not.toHaveBeenCalledWith(
      expect.objectContaining({ type: "DELETE_SAVED" }),
    );
  });

  it("dismisses modal and does not dispatch DELETE_SAVED when Escape key is pressed", () => {
    render(<PresetsPanel />);

    fireEvent.click(screen.getByRole("tab", { name: /Saved/i }));
    fireEvent.click(
      screen.getByRole("button", {
        name: /Delete saved theme My Custom Theme/i,
      }),
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    // Press Escape
    fireEvent.keyDown(window, { key: "Escape" });

    // Dialog should be closed
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(mockDispatch).not.toHaveBeenCalledWith(
      expect.objectContaining({ type: "DELETE_SAVED" }),
    );
  });

  it("dispatches DELETE_SAVED with theme ID and closes modal when Delete button in dialog is clicked", () => {
    render(<PresetsPanel />);

    fireEvent.click(screen.getByRole("tab", { name: /Saved/i }));
    fireEvent.click(
      screen.getByRole("button", {
        name: /Delete saved theme My Custom Theme/i,
      }),
    );

    const confirmDeleteBtn = screen.getByRole("button", { name: "Delete" });
    fireEvent.click(confirmDeleteBtn);

    // Dispatch should be called with DELETE_SAVED and payload "saved-custom-1"
    expect(mockDispatch).toHaveBeenCalledWith({
      type: "DELETE_SAVED",
      payload: "saved-custom-1",
    });

    // Dialog should be closed
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("auto-focuses Cancel button when dialog opens", () => {
    render(<PresetsPanel />);

    fireEvent.click(screen.getByRole("tab", { name: /Saved/i }));
    const deleteCardBtn = screen.getByRole("button", {
      name: /Delete saved theme My Custom Theme/i,
    });
    deleteCardBtn.focus();
    fireEvent.click(deleteCardBtn);

    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    expect(document.activeElement).toBe(cancelBtn);
  });

  it("traps focus inside dialog when pressing Tab and Shift+Tab", () => {
    render(<PresetsPanel />);

    fireEvent.click(screen.getByRole("tab", { name: /Saved/i }));
    const deleteCardBtn = screen.getByRole("button", {
      name: /Delete saved theme My Custom Theme/i,
    });
    fireEvent.click(deleteCardBtn);

    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    const confirmDeleteBtn = screen.getByRole("button", { name: "Delete" });

    // Initial focus is Cancel button (first focusable)
    expect(document.activeElement).toBe(cancelBtn);

    // Press Shift+Tab from Cancel button (first element) -> wraps focus to Delete button (last element)
    fireEvent.keyDown(window, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(confirmDeleteBtn);

    // Press Tab from Delete button (last element) -> wraps focus back to Cancel button (first element)
    fireEvent.keyDown(window, { key: "Tab", shiftKey: false });
    expect(document.activeElement).toBe(cancelBtn);
  });

  it("restores focus to triggering element when dialog is dismissed", () => {
    render(<PresetsPanel />);

    fireEvent.click(screen.getByRole("tab", { name: /Saved/i }));
    const deleteCardBtn = screen.getByRole("button", {
      name: /Delete saved theme My Custom Theme/i,
    });
    deleteCardBtn.focus();
    expect(document.activeElement).toBe(deleteCardBtn);

    fireEvent.click(deleteCardBtn);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    // Dismiss with Cancel button
    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    fireEvent.click(cancelBtn);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.activeElement).toBe(deleteCardBtn);
  });
});

describe("PresetsPanel Theme Loading Reference Isolation", () => {
  let mockDispatch: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    mockDispatch = jest.fn();
    (useTheme as jest.Mock).mockReturnValue({
      state: {
        savedThemes: [mockSavedTheme],
      },
      dispatch: mockDispatch,
    });
  });

  it("dispatches a deep clone of a built-in preset without mutating the source preset", () => {
    render(<PresetsPanel />);

    const sourcePreset = PRESET_THEMES[0];
    const presetCard = screen.getByRole("article", {
      name: `${sourcePreset.metadata.name} preset`,
    });
    const loadBtn = within(presetCard).getByRole("button", { name: /Load/i });
    fireEvent.click(loadBtn);

    expect(mockDispatch).toHaveBeenCalledTimes(1);
    const action = mockDispatch.mock.calls[0][0] as {
      type: string;
      payload: KTheme;
    };
    expect(action.type).toBe("SET_THEME");

    const loadedTheme = action.payload;
    expect(loadedTheme).toEqual(sourcePreset);
    expect(loadedTheme).not.toBe(sourcePreset);
    expect(loadedTheme.metadata).not.toBe(sourcePreset.metadata);
    expect(loadedTheme.metadata.tags).not.toBe(sourcePreset.metadata.tags);
    expect(loadedTheme.colorScheme).not.toBe(sourcePreset.colorScheme);
    if (sourcePreset.effects) {
      expect(loadedTheme.effects).not.toBe(sourcePreset.effects);
    }

    const originalName = sourcePreset.metadata.name;
    const originalPrimary = sourcePreset.colorScheme.primary;
    const originalTagCount = sourcePreset.metadata.tags.length;

    loadedTheme.metadata.name = "Mutated Built-in Preset";
    loadedTheme.metadata.tags.push("mutated-tag");
    loadedTheme.colorScheme.primary = "#010203";

    expect(sourcePreset.metadata.name).toBe(originalName);
    expect(sourcePreset.metadata.tags).toHaveLength(originalTagCount);
    expect(sourcePreset.colorScheme.primary).toBe(originalPrimary);
  });

  it("dispatches a deep clone of a saved theme without mutating the saved theme entry", () => {
    render(<PresetsPanel />);

    fireEvent.click(screen.getByRole("tab", { name: /Saved/i }));

    const savedCard = screen.getByRole("article", {
      name: `${mockSavedTheme.metadata.name} preset`,
    });
    const loadBtn = within(savedCard).getByRole("button", { name: /Load/i });
    fireEvent.click(loadBtn);

    expect(mockDispatch).toHaveBeenCalledTimes(1);
    const action = mockDispatch.mock.calls[0][0] as {
      type: string;
      payload: KTheme;
    };
    expect(action.type).toBe("SET_THEME");

    const loadedTheme = action.payload;
    expect(loadedTheme).toEqual(mockSavedTheme);
    expect(loadedTheme).not.toBe(mockSavedTheme);
    expect(loadedTheme.metadata).not.toBe(mockSavedTheme.metadata);
    expect(loadedTheme.metadata.tags).not.toBe(mockSavedTheme.metadata.tags);
    expect(loadedTheme.colorScheme).not.toBe(mockSavedTheme.colorScheme);

    const originalName = mockSavedTheme.metadata.name;
    const originalPrimary = mockSavedTheme.colorScheme.primary;
    const originalTagCount = mockSavedTheme.metadata.tags.length;

    loadedTheme.metadata.name = "Mutated Saved Theme";
    loadedTheme.metadata.tags.push("mutated-tag");
    loadedTheme.colorScheme.primary = "#ABCDEF";

    expect(mockSavedTheme.metadata.name).toBe(originalName);
    expect(mockSavedTheme.metadata.tags).toHaveLength(originalTagCount);
    expect(mockSavedTheme.colorScheme.primary).toBe(originalPrimary);
  });
});

describe("PresetsPanel Sub-Tablist Keyboard Navigation", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useTheme as jest.Mock).mockReturnValue({
      state: {
        savedThemes: [mockSavedTheme],
      },
      dispatch: jest.fn(),
    });
  });

  it("moves DOM focus, aria-selected, and roving tabIndex on ArrowRight, ArrowLeft, Home, and End", () => {
    render(<PresetsPanel />);

    const tablist = screen.getByRole("tablist", { name: "Preset source" });
    expect(tablist).toHaveAttribute("aria-orientation", "horizontal");

    const builtInTab = screen.getByRole("tab", { name: /Built-in/i });
    const savedTab = screen.getByRole("tab", { name: /Saved/i });

    expect(builtInTab).toHaveAttribute("id", "presets-tab-built-in");
    expect(savedTab).toHaveAttribute("id", "presets-tab-saved");
    expect(builtInTab).toHaveAttribute("aria-selected", "true");
    expect(builtInTab).toHaveAttribute("tabindex", "0");
    expect(savedTab).toHaveAttribute("aria-selected", "false");
    expect(savedTab).toHaveAttribute("tabindex", "-1");

    builtInTab.focus();
    expect(document.activeElement).toBe(builtInTab);

    // ArrowRight -> Saved
    fireEvent.keyDown(builtInTab, { key: "ArrowRight" });
    expect(document.activeElement).toBe(savedTab);
    expect(savedTab).toHaveAttribute("aria-selected", "true");
    expect(savedTab).toHaveAttribute("tabindex", "0");
    expect(builtInTab).toHaveAttribute("aria-selected", "false");
    expect(builtInTab).toHaveAttribute("tabindex", "-1");

    // ArrowLeft -> Built-in
    fireEvent.keyDown(savedTab, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(builtInTab);
    expect(builtInTab).toHaveAttribute("aria-selected", "true");
    expect(builtInTab).toHaveAttribute("tabindex", "0");
    expect(savedTab).toHaveAttribute("aria-selected", "false");
    expect(savedTab).toHaveAttribute("tabindex", "-1");

    // End -> Saved
    fireEvent.keyDown(builtInTab, { key: "End" });
    expect(document.activeElement).toBe(savedTab);
    expect(savedTab).toHaveAttribute("aria-selected", "true");
    expect(savedTab).toHaveAttribute("tabindex", "0");

    // Home -> Built-in
    fireEvent.keyDown(savedTab, { key: "Home" });
    expect(document.activeElement).toBe(builtInTab);
    expect(builtInTab).toHaveAttribute("aria-selected", "true");
    expect(builtInTab).toHaveAttribute("tabindex", "0");
  });

  it("does not hijack ArrowDown or ArrowUp on the horizontal presets tablist", () => {
    render(<PresetsPanel />);

    const builtInTab = screen.getByRole("tab", { name: /Built-in/i });
    const savedTab = screen.getByRole("tab", { name: /Saved/i });
    builtInTab.focus();

    const downEvent = new KeyboardEvent("keydown", {
      key: "ArrowDown",
      bubbles: true,
      cancelable: true,
    });
    builtInTab.dispatchEvent(downEvent);
    expect(downEvent.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(builtInTab);
    expect(builtInTab).toHaveAttribute("aria-selected", "true");
    expect(savedTab).toHaveAttribute("aria-selected", "false");

    const upEvent = new KeyboardEvent("keydown", {
      key: "ArrowUp",
      bubbles: true,
      cancelable: true,
    });
    builtInTab.dispatchEvent(upEvent);
    expect(upEvent.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(builtInTab);
    expect(builtInTab).toHaveAttribute("aria-selected", "true");
  });
});
