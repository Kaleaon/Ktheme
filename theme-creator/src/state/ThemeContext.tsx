/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { batchSetCssVariables } from "../../../packages/react/src/batchStyleMutation";
import type { KTheme, ThemePack } from "../types/theme";
import { createDefaultTheme } from "../utils/theme-defaults";

interface ThemeState {
  currentTheme: KTheme;
  savedThemes: KTheme[];
  themePacks: ThemePack[];
  isDirty: boolean;
}

type ThemeAction =
  | { type: "SET_THEME"; payload: KTheme }
  | { type: "UPDATE_THEME"; payload: Partial<KTheme> }
  | { type: "UPDATE_COLOR"; payload: { key: string; value: string } }
  | { type: "UPDATE_METADATA"; payload: Partial<KTheme["metadata"]> }
  | { type: "UPDATE_EFFECTS"; payload: Partial<KTheme["effects"]> }
  | { type: "UPDATE_TYPOGRAPHY"; payload: Partial<KTheme["typography"]> }
  | { type: "TOGGLE_DARK_MODE" }
  | { type: "SAVE_CURRENT" }
  | { type: "DELETE_SAVED"; payload: string }
  | { type: "LOAD_SAVED_THEMES"; payload: KTheme[] }
  | { type: "ADD_THEME_PACK"; payload: ThemePack }
  | { type: "LOAD_THEME_PACKS"; payload: ThemePack[] }
  | { type: "NEW_THEME" };

function themeReducer(state: ThemeState, action: ThemeAction): ThemeState {
  switch (action.type) {
    case "SET_THEME":
      return { ...state, currentTheme: action.payload, isDirty: false };

    case "UPDATE_THEME":
      return {
        ...state,
        currentTheme: { ...state.currentTheme, ...action.payload },
        isDirty: true,
      };

    case "UPDATE_COLOR":
      return {
        ...state,
        currentTheme: {
          ...state.currentTheme,
          colorScheme: {
            ...state.currentTheme.colorScheme,
            [action.payload.key]: action.payload.value,
          },
        },
        isDirty: true,
      };

    case "UPDATE_METADATA":
      return {
        ...state,
        currentTheme: {
          ...state.currentTheme,
          metadata: { ...state.currentTheme.metadata, ...action.payload },
        },
        isDirty: true,
      };

    case "UPDATE_EFFECTS":
      return {
        ...state,
        currentTheme: {
          ...state.currentTheme,
          effects: { ...state.currentTheme.effects, ...action.payload },
        },
        isDirty: true,
      };

    case "UPDATE_TYPOGRAPHY":
      return {
        ...state,
        currentTheme: {
          ...state.currentTheme,
          typography: action.payload as KTheme["typography"],
        },
        isDirty: true,
      };

    case "TOGGLE_DARK_MODE":
      return {
        ...state,
        currentTheme: {
          ...state.currentTheme,
          darkMode: !state.currentTheme.darkMode,
        },
        isDirty: true,
      };

    case "SAVE_CURRENT": {
      const now = new Date().toISOString();
      const themeToSave = {
        ...state.currentTheme,
        metadata: { ...state.currentTheme.metadata, updatedAt: now },
      };
      const existing = state.savedThemes.findIndex(
        (t) => t.metadata.id === themeToSave.metadata.id,
      );
      const updated = [...state.savedThemes];
      if (existing >= 0) {
        updated[existing] = themeToSave;
      } else {
        updated.push(themeToSave);
      }
      localStorage.setItem("ktheme-saved", JSON.stringify(updated));
      return {
        ...state,
        savedThemes: updated,
        currentTheme: themeToSave,
        isDirty: false,
      };
    }

    case "DELETE_SAVED": {
      const filtered = state.savedThemes.filter(
        (t) => t.metadata.id !== action.payload,
      );
      localStorage.setItem("ktheme-saved", JSON.stringify(filtered));
      return { ...state, savedThemes: filtered };
    }

    case "LOAD_SAVED_THEMES":
      return { ...state, savedThemes: action.payload };

    case "ADD_THEME_PACK": {
      const packs = [...state.themePacks, action.payload];
      localStorage.setItem("ktheme-packs", JSON.stringify(packs));
      return { ...state, themePacks: packs };
    }

    case "LOAD_THEME_PACKS":
      return { ...state, themePacks: action.payload };

    case "NEW_THEME":
      return { ...state, currentTheme: createDefaultTheme(), isDirty: false };

    default:
      return state;
  }
}

const initialState: ThemeState = {
  currentTheme: createDefaultTheme(),
  savedThemes: [],
  themePacks: [],
  isDirty: false,
};

const ThemeContext = createContext<{
  state: ThemeState;
  dispatch: React.Dispatch<ThemeAction>;
} | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(themeReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem("ktheme-saved");
      const packs = localStorage.getItem("ktheme-packs");
      return {
        ...init,
        savedThemes: saved ? JSON.parse(saved) : [],
        themePacks: packs ? JSON.parse(packs) : [],
      };
    } catch {
      return init;
    }
  });

  useEffect(() => {
    if (typeof document === "undefined") return;
    const c = state.currentTheme.colorScheme;
    if (!c) return;

    batchSetCssVariables(document.documentElement, {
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
    });
  }, [state.currentTheme.colorScheme]);

  const contextValue = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
