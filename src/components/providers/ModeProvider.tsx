"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type SiteMode = "code" | "creative";

interface ModeContextValue {
  mode: SiteMode;
  setMode: (mode: SiteMode) => void;
}

const ModeContext = createContext<ModeContextValue>({
  mode: "code",
  setMode: () => {},
});

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<SiteMode>("code");
  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  return useContext(ModeContext);
}
