import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BlueskyPanel } from "./BlueskyPanel";
import { useBluesky } from "../../state/BlueskyContext";
import { useTheme } from "../../state/ThemeContext";
import {
  fetchSharedThemes,
  fetchUserThemes,
} from "../../services/bluesky-themes";

jest.mock("../../state/BlueskyContext", () => ({
  useBluesky: jest.fn(),
}));

jest.mock("../../state/ThemeContext", () => ({
  useTheme: jest.fn(),
}));

jest.mock("../../services/bluesky-themes", () => ({
  shareTheme: jest.fn(),
  shareThemePack: jest.fn(),
  fetchSharedThemes: jest.fn().mockResolvedValue([]),
  fetchUserThemes: jest.fn().mockResolvedValue([]),
}));

describe("BlueskyPanel Accessibility Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useTheme as jest.Mock).mockReturnValue({
      state: {
        currentTheme: { metadata: { name: "Test Theme" }, colorScheme: {} },
        savedThemes: [],
      },
      dispatch: jest.fn(),
    });
  });

  it('renders login error with role="alert" and aria-live="assertive" when authentication fails', async () => {
    const mockLogin = jest
      .fn()
      .mockRejectedValue(new Error("Invalid credentials"));
    (useBluesky as jest.Mock).mockReturnValue({
      agent: null,
      profile: null,
      isLoading: false,
      error: null,
      login: mockLogin,
      logout: jest.fn(),
      resumeSession: jest.fn(),
    });

    render(<BlueskyPanel />);

    const handleInput = screen.getByPlaceholderText("user.bsky.social");
    const passwordInput = screen.getByPlaceholderText("xxxx-xxxx-xxxx-xxxx");
    const loginBtn = screen.getByRole("button", { name: /Log In/i });

    expect(handleInput).toHaveAttribute("autoComplete", "username");
    expect(passwordInput).toHaveAttribute("autoComplete", "current-password");

    fireEvent.change(handleInput, { target: { value: "user.bsky.social" } });
    fireEvent.change(passwordInput, { target: { value: "invalid-pass" } });
    fireEvent.click(loginBtn);

    await waitFor(() => {
      const alertEl = screen.getByRole("alert");
      expect(alertEl).toBeInTheDocument();
      expect(alertEl.getAttribute("aria-live")).toBe("assertive");
      expect(alertEl).toHaveTextContent("Invalid credentials");
      expect(alertEl.id).toBeTruthy();
      expect(handleInput).toHaveAttribute("aria-invalid", "true");
      expect(handleInput).toHaveAttribute("aria-describedby", alertEl.id);
      expect(passwordInput).toHaveAttribute("aria-invalid", "true");
      expect(passwordInput).toHaveAttribute("aria-describedby", alertEl.id);
    });
  });

  it("has explicit WCAG-compliant autoComplete attributes on authentication inputs", () => {
    (useBluesky as jest.Mock).mockReturnValue({
      agent: null,
      profile: null,
      isLoading: false,
      error: null,
      login: jest.fn(),
      logout: jest.fn(),
      resumeSession: jest.fn(),
    });

    render(<BlueskyPanel />);

    const handleInput = screen.getByPlaceholderText("user.bsky.social");
    const passwordInput = screen.getByPlaceholderText("xxxx-xxxx-xxxx-xxxx");

    expect(handleInput).toHaveAttribute("autocomplete", "username");
    expect(passwordInput).toHaveAttribute("autocomplete", "current-password");
  });

  it("moves DOM focus, updates roving tabIndex, and loads themes on ArrowRight, ArrowLeft, Home, and End", async () => {
    const mockAgent = { session: { did: "did:plc:test" } };
    (useBluesky as jest.Mock).mockReturnValue({
      agent: mockAgent,
      profile: {
        handle: "alice.bsky.social",
        displayName: "Alice",
      },
      isLoading: false,
      error: null,
      login: jest.fn(),
      logout: jest.fn(),
      resumeSession: jest.fn(),
    });

    render(<BlueskyPanel />);

    const tablist = screen.getByRole("tablist", { name: "Bluesky sections" });
    expect(tablist).toHaveAttribute("aria-orientation", "horizontal");

    const communityTab = screen.getByRole("tab", { name: "Community" });
    const myThemesTab = screen.getByRole("tab", { name: "My Themes" });
    const shareTab = screen.getByRole("tab", { name: "Share" });

    expect(communityTab).toHaveAttribute("id", "bsky-tab-community");
    expect(myThemesTab).toHaveAttribute("id", "bsky-tab-my-themes");
    expect(shareTab).toHaveAttribute("id", "bsky-tab-share");
    expect(communityTab).toHaveAttribute("aria-selected", "true");
    expect(communityTab).toHaveAttribute("tabindex", "0");
    expect(myThemesTab).toHaveAttribute("tabindex", "-1");
    expect(shareTab).toHaveAttribute("tabindex", "-1");

    communityTab.focus();
    expect(document.activeElement).toBe(communityTab);

    // ArrowRight -> My Themes (triggers fetchUserThemes)
    fireEvent.keyDown(communityTab, { key: "ArrowRight" });
    expect(document.activeElement).toBe(myThemesTab);
    expect(myThemesTab).toHaveAttribute("aria-selected", "true");
    expect(myThemesTab).toHaveAttribute("tabindex", "0");
    expect(communityTab).toHaveAttribute("aria-selected", "false");
    expect(communityTab).toHaveAttribute("tabindex", "-1");
    await waitFor(() => {
      expect(fetchUserThemes).toHaveBeenCalledWith(mockAgent);
    });

    // ArrowRight -> Share
    fireEvent.keyDown(myThemesTab, { key: "ArrowRight" });
    expect(document.activeElement).toBe(shareTab);
    expect(shareTab).toHaveAttribute("aria-selected", "true");
    expect(shareTab).toHaveAttribute("tabindex", "0");

    // ArrowRight wraps -> Community (triggers fetchSharedThemes)
    fireEvent.keyDown(shareTab, { key: "ArrowRight" });
    expect(document.activeElement).toBe(communityTab);
    expect(communityTab).toHaveAttribute("aria-selected", "true");
    expect(communityTab).toHaveAttribute("tabindex", "0");
    await waitFor(() => {
      expect(fetchSharedThemes).toHaveBeenCalledWith(mockAgent);
    });

    // ArrowLeft wraps -> Share
    fireEvent.keyDown(communityTab, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(shareTab);
    expect(shareTab).toHaveAttribute("aria-selected", "true");
    expect(shareTab).toHaveAttribute("tabindex", "0");

    // Home -> Community
    fireEvent.keyDown(shareTab, { key: "Home" });
    expect(document.activeElement).toBe(communityTab);
    expect(communityTab).toHaveAttribute("aria-selected", "true");
    expect(communityTab).toHaveAttribute("tabindex", "0");
    await waitFor(() => {
      expect(fetchSharedThemes).toHaveBeenCalledTimes(2);
    });

    // End -> Share
    fireEvent.keyDown(communityTab, { key: "End" });
    expect(document.activeElement).toBe(shareTab);
    expect(shareTab).toHaveAttribute("aria-selected", "true");
    expect(shareTab).toHaveAttribute("tabindex", "0");
  });

  it("does not hijack ArrowDown or ArrowUp on the horizontal Bluesky tablist", () => {
    (useBluesky as jest.Mock).mockReturnValue({
      agent: { session: { did: "did:plc:test" } },
      profile: {
        handle: "alice.bsky.social",
        displayName: "Alice",
      },
      isLoading: false,
      error: null,
      login: jest.fn(),
      logout: jest.fn(),
      resumeSession: jest.fn(),
    });

    render(<BlueskyPanel />);

    const communityTab = screen.getByRole("tab", { name: "Community" });
    communityTab.focus();

    const downEvent = new KeyboardEvent("keydown", {
      key: "ArrowDown",
      bubbles: true,
      cancelable: true,
    });
    communityTab.dispatchEvent(downEvent);
    expect(downEvent.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(communityTab);
    expect(communityTab).toHaveAttribute("aria-selected", "true");

    const upEvent = new KeyboardEvent("keydown", {
      key: "ArrowUp",
      bubbles: true,
      cancelable: true,
    });
    communityTab.dispatchEvent(upEvent);
    expect(upEvent.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(communityTab);
    expect(communityTab).toHaveAttribute("aria-selected", "true");
  });
});
