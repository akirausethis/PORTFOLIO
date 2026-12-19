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

export const ACCENT_PRESETS: Record<
  AccentSignal,
  { name: string; tag: string; swatch: string; desc: string }
> = {
  mono: {
    name: "Monochrome Paper",
    tag: "MONO",
    swatch: "#F4F4EF",
    desc: "Default raw black, paper-white & mid-grey",
  },
  volt: {
    name: "Acid Volt",
    tag: "VOLT",
    swatch: "#D9FF00",
    desc: "Street-poster acid highlighter",
  },
  crimson: {
    name: "Cinema Red",
    tag: "REC",
    swatch: "#FF3B30",
    desc: "Broadcast camera tally crimson",
  },
  cyan: {
    name: "Blueprint Wire",
    tag: "CYAN",
    swatch: "#38BDF8",
    desc: "Technical schematic cyan",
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

interface ModeContextValue {
  mode: SiteMode;
  setMode: (mode: SiteMode, opts?: { silent?: boolean }) => void;
  toggleMode: () => void;
  accent: AccentSignal;
  setAccent: (accent: AccentSignal, opts?: { silent?: boolean }) => void;
}

const ModeContext = createContext<ModeContextValue>({
  mode: "code",
  setMode: () => {},
  toggleMode: () => {},
  accent: "mono",
  setAccent: () => {},
});

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<SiteMode>("code");
  const [accent, setAccentState] = useState<AccentSignal>("mono");

  const modeRef = useRef<SiteMode>("code");
  const accentRef = useRef<AccentSignal>("mono");

  // Restore saved preferences on mount (keeps SSR markup clean and deterministic)
  useEffect(() => {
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
    } catch {
      // Ignore storage access restrictions
    }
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

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode, accent, setAccent }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  return useContext(ModeContext);
}
