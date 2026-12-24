"use client";

import { Sun, Moon } from "lucide-react";
import clsx from "clsx";
import { useMode } from "@/components/providers/ModeProvider";

interface ThemeSwitchProps {
  variant?: "track" | "compact";
  className?: string;
}

/**
 * Tactile ZONE chamfered Light / Dark switch.
 * Uses CSS-driven active state (.zz-theme-thumb / .zz-theme-icon-*) so the
 * initial server/client frame renders in the exact right position with zero
 * hydration flash or layout shift.
 */
export default function ThemeSwitch({ variant = "track", className }: ThemeSwitchProps) {
  const { toggleTheme } = useMode();

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        data-cursor="THEME"
        title="Toggle Light / Dark theme"
        className={clsx(
          "flex items-center justify-center w-8 sm:w-9 h-8 sm:h-9 zz-chamfer-sm border border-foreground/15 bg-surface/90 text-foreground/80 hover:text-accent hover:border-accent transition-colors shrink-0 cursor-pointer",
          className
        )}
      >
        <span className="zz-theme-icon-light items-center justify-center">
          <Sun className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
          <span className="sr-only">Switch to light mode</span>
        </span>
        <span className="zz-theme-icon-dark items-center justify-center">
          <Moon className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
          <span className="sr-only">Switch to dark mode</span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-cursor="THEME"
      title="Toggle Light / Dark theme"
      className={clsx(
        "group relative inline-grid grid-cols-2 items-center w-[64px] h-[34px] p-[3px] zz-chamfer-sm border border-foreground/15 bg-surface hover:border-accent/60 transition-colors shrink-0 cursor-pointer select-none",
        className
      )}
    >
      {/* Sliding chamfered indicator thumb (exact 28x26px grid cell match) */}
      <span
        aria-hidden="true"
        className="zz-theme-thumb absolute left-[3px] top-[3px] w-[28px] h-[26px] bg-accent transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />

      {/* Sun slot (Light) */}
      <span
        aria-hidden="true"
        className="zz-theme-sun relative z-10 flex items-center justify-center w-[28px] h-[26px] transition-colors duration-200"
      >
        <Sun className="w-3.5 h-3.5" strokeWidth={2.25} />
      </span>

      {/* Moon slot (Dark) */}
      <span
        aria-hidden="true"
        className="zz-theme-moon relative z-10 flex items-center justify-center w-[28px] h-[26px] transition-colors duration-200"
      >
        <Moon className="w-3.5 h-3.5" strokeWidth={2.25} />
      </span>

      {/* Accessible dynamic state text (hidden inactive branch via CSS) */}
      <span className="zz-theme-icon-light sr-only">Switch to light mode</span>
      <span className="zz-theme-icon-dark sr-only">Switch to dark mode</span>
    </button>
  );
}
