"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type SiteMode = "code" | "creative";
export type AccentSignal = "mono" | "volt" | "crimson" | "cyan";
export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const ACCENT_PRESETS: Record<
  AccentSignal,
  { name: string; tag: string; swatch: string; swatchLight: string; swatchDark: string; desc: string }
> = {
  mono: {
    name: "Monochrome Paper",
    tag: "MONO",
    swatch: "#F4F4EF",
    swatchLight: "#121214",
    swatchDark: "#F4F4EF",
    desc: "Archival warm paper & deep carbon ink",
  },
  volt: {
    name: "Acid Volt",
    tag: "VOLT",
    swatch: "#D9FF00",
    swatchLight: "#456200",
    swatchDark: "#D9FF00",
    desc: "Street-poster acid highlight / editorial olive",
  },
  crimson: {
    name: "Cinema Red",
    tag: "REC",
    swatch: "#FF453A",
    swatchLight: "#BE2017",
    swatchDark: "#FF453A",
    desc: "Broadcast tally red / Swiss vermilion",
  },
  cyan: {
    name: "Blueprint Wire",
    tag: "CYAN",
    swatch: "#38BDF8",
    swatchLight: "#0369A1",
    swatchDark: "#38BDF8",
    desc: "Technical schematic cyan / blueprint cobalt",
  },
};

export interface ToastPayload {
  tag?: string;
  message: string;
}

export function emitStudioToast(payload: ToastPayload) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<ToastPayload>("studio-toast", { detail: payload }));
  }
}

function applyThemeToDocument(pref: ThemePreference) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

  if (pref === "light" || pref === "dark") {
    root.dataset.theme = pref;
    if (meta) meta.content = pref;
  } else {
    delete root.dataset.theme;
    if (meta) meta.content = "light dark";
  }
}

interface ModeContextValue {
  mode: SiteMode;
  setMode: (mode: SiteMode, opts?: { silent?: boolean }) => void;
  toggleMode: () => void;
  accent: AccentSignal;
  setAccent: (accent: AccentSignal, opts?: { silent?: boolean }) => void;
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  systemTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference, opts?: { silent?: boolean }) => void;
  toggleTheme: () => void;
}

const ModeContext = createContext<ModeContextValue>({
  mode: "code",
  setMode: () => {},
  toggleMode: () => {},
  accent: "mono",
  setAccent: () => {},
  theme: "system",
  resolvedTheme: "dark",
  systemTheme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
});

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<SiteMode>("code");
  const [accent, setAccentState] = useState<AccentSignal>("mono");
  const [theme, setThemeState] = useState<ThemePreference>("system");
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>("dark");

  const modeRef = useRef<SiteMode>("code");
  const accentRef = useRef<AccentSignal>("mono");
  const themeRef = useRef<ThemePreference>("system");
  const systemThemeRef = useRef<ResolvedTheme>("dark");

  // Sync saved preferences + OS prefers-color-scheme listener + cross-tab storage sync
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystem = (matches: boolean) => {
      const nextSys: ResolvedTheme = matches ? "dark" : "light";
      systemThemeRef.current = nextSys;
      setSystemTheme(nextSys);
    };

    syncSystem(mq.matches);

    const onMediaChange = (e: MediaQueryListEvent) => {
      // Never retroactively clear a stored override when system preference changes
      syncSystem(e.matches);
    };
    mq.addEventListener("change", onMediaChange);

    try {
      const savedMode = sessionStorage.getItem("vin_mode");
      if (savedMode === "code" || savedMode === "creative") {
        modeRef.current = savedMode;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setModeState(savedMode);
      }

      const savedAccent = localStorage.getItem("vin_accent");
      if (
        savedAccent === "mono" ||
        savedAccent === "volt" ||
        savedAccent === "crimson" ||
        savedAccent === "cyan"
      ) {
        accentRef.current = savedAccent;
        setAccentState(savedAccent);
      }

      const savedTheme = localStorage.getItem("color-scheme");
      if (savedTheme === "light" || savedTheme === "dark") {
        themeRef.current = savedTheme;
        setThemeState(savedTheme);
        applyThemeToDocument(savedTheme);
      } else {
        themeRef.current = "system";
        setThemeState("system");
        applyThemeToDocument("system");
      }
    } catch {
      // Ignore storage access restrictions
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") {
        const next: ThemePreference =
          e.newValue === "light" || e.newValue === "dark" ? e.newValue : "system";
        themeRef.current = next;
        setThemeState(next);
        applyThemeToDocument(next);
      } else if (
        e.key === "vin_accent" &&
        (e.newValue === "mono" ||
          e.newValue === "volt" ||
          e.newValue === "crimson" ||
          e.newValue === "cyan")
      ) {
        accentRef.current = e.newValue;
        setAccentState(e.newValue);
        document.documentElement.dataset.accent = e.newValue;
      }
    };

    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    modeRef.current = mode;
    document.documentElement.dataset.mode = mode;
    try {
      sessionStorage.setItem("vin_mode", mode);
    } catch {
      // ignore
    }
  }, [mode]);

  useEffect(() => {
    accentRef.current = accent;
    document.documentElement.dataset.accent = accent;
    try {
      localStorage.setItem("vin_accent", accent);
    } catch {
      // ignore
    }
  }, [accent]);

  const setMode = useCallback((next: SiteMode, opts?: { silent?: boolean }) => {
    const changed = modeRef.current !== next;
    modeRef.current = next;
    setModeState(next);
    if (changed && !opts?.silent) {
      emitStudioToast({
        tag: next === "code" ? "MODE // DEV" : "MODE // EDITOR",
        message:
          next === "code"
            ? "Software Engineer portfolio & Dev CV active"
            : "Video Editor & GFX portfolio + Editor CV active",
      });
    }
  }, []);

  const toggleMode = useCallback(() => {
    const next: SiteMode = modeRef.current === "code" ? "creative" : "code";
    modeRef.current = next;
    setModeState(next);
    emitStudioToast({
      tag: next === "code" ? "MODE // DEV" : "MODE // EDITOR",
      message:
        next === "code"
          ? "Switched to Software Engineer mode"
          : "Switched to Video Editor & GFX mode",
    });
  }, []);

  const setAccent = useCallback((next: AccentSignal, opts?: { silent?: boolean }) => {
    const changed = accentRef.current !== next;
    accentRef.current = next;
    setAccentState(next);
    if (changed && !opts?.silent) {
      emitStudioToast({
        tag: `SIGNAL // ${ACCENT_PRESETS[next].tag}`,
        message: `Theme accent set to ${ACCENT_PRESETS[next].name}`,
      });
    }
  }, []);

  const setTheme = useCallback((next: ThemePreference, opts?: { silent?: boolean }) => {
    const changed = themeRef.current !== next;
    themeRef.current = next;
    setThemeState(next);
    applyThemeToDocument(next);

    try {
      if (next === "system") {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", next);
      }
    } catch {
      // Theme still applied even if storage is unavailable
    }

    if (changed && !opts?.silent) {
      const effective: ResolvedTheme = next === "system" ? systemThemeRef.current : next;
      emitStudioToast({
        tag: next === "system" ? "THEME // AUTO" : effective === "light" ? "THEME // LIGHT" : "THEME // DARK",
        message:
          next === "system"
            ? `Synced to system preference (currently ${effective})`
            : effective === "light"
            ? "Editorial Paper Light mode active"
            : "Obsidian Studio Dark mode active",
      });
    }
  }, []);

  // Two-state toggle semantics: flip currently rendered scheme; revert to system when target matches OS
  const toggleTheme = useCallback(() => {
    const currentResolved: ResolvedTheme =
      themeRef.current === "system" ? systemThemeRef.current : themeRef.current;
    const target: ResolvedTheme = currentResolved === "dark" ? "light" : "dark";
    const matchesSystem = target === systemThemeRef.current;
    const nextPref: ThemePreference = matchesSystem ? "system" : target;

    themeRef.current = nextPref;
    setThemeState(nextPref);
    applyThemeToDocument(nextPref);

    try {
      if (nextPref === "system") {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", nextPref);
      }
    } catch {
      // ignore storage errors
    }

    emitStudioToast({
      tag: target === "light" ? "THEME // LIGHT" : "THEME // DARK",
      message:
        target === "light"
          ? matchesSystem
            ? "Editorial Paper Light active (system default)"
            : "Editorial Paper Light active"
          : matchesSystem
          ? "Obsidian Studio Dark active (system default)"
          : "Obsidian Studio Dark active",
    });
  }, []);

  const resolvedTheme: ResolvedTheme = theme === "system" ? systemTheme : theme;

  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        accent,
        setAccent,
        theme,
        resolvedTheme,
        systemTheme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  return useContext(ModeContext);
}
