"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Link from "next/link";
import {
  Menu,
  X,
  ArrowUpRight,
  Briefcase,
  User,
  GraduationCap,
  MessageSquare,
  Sparkles,
  Search,
  Code2,
  Film,
} from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";
import ThemeSwitch from "@/components/ui/ThemeSwitch";

const navItems = [
  { name: "Work", href: "/#projects", description: "Projects that I did", icon: Briefcase },
  { name: "About", href: "/#about", description: "Know more about me", icon: User },
  { name: "Experience", href: "/#experience", description: "My professional journey", icon: GraduationCap },
  { name: "Creative", href: "/creative", description: "Photography, design & film", icon: Sparkles },
  { name: "Contact", href: "/#contact", description: "Let's build together", icon: MessageSquare },
];

export default function FloatingNav() {
  const pathname = usePathname();
  const { mode, toggleMode, resolvedTheme } = useMode();
  const [scrollSection, setScrollSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeSection =
    pathname === "/creative" ? "creative" : pathname === "/promo" ? "promo" : scrollSection;

  useEffect(() => {
    if (pathname === "/promo") return;

    const handleScroll = () => {
      const y = Math.max(
        window.scrollY,
        document.documentElement.scrollTop,
        document.body.scrollTop
      );
      setIsScrolled(y > 40);
      if (pathname !== "/") return;

      const sections = navItems
        .filter((i) => i.href.startsWith("/#"))
        .map((i) => i.href.replace("/#", ""));
      let current = "";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const { top, bottom } = el.getBoundingClientRect();
          if (top <= 220 && bottom >= 220) current = section;
        }
      }
      setScrollSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, [pathname]);

  // Lock page & Lenis scroll while mobile drawer is open, and dismiss on Escape
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [isMobileMenuOpen]);

  if (pathname === "/promo") {
    return null;
  }

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 z-[100] transition-all duration-500 flex justify-center pointer-events-none",
          isScrolled ? "top-3 sm:top-4 lg:top-5" : "top-0 py-4 sm:py-7 lg:py-8"
        )}
      >
        <div
          className={clsx(
            "pointer-events-auto flex items-center justify-between transition-[padding,background-color,border-color,box-shadow] duration-200",
            isScrolled && !isMobileMenuOpen
              ? "px-3 sm:px-4 py-2 lg:py-2 bg-surface/95 backdrop-blur-xl border border-foreground/15 border-b-2 border-b-accent zz-chamfer zz-shadow-nav lg:w-auto w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] lg:gap-6 xl:gap-8"
              : "px-4 sm:px-6 md:px-12 w-full max-w-[1400px] bg-transparent border-transparent"
          )}
        >
          {/* ── Logo ── */}
          <Link
            href="/#home"
            className={clsx(
              "font-heading font-extrabold tracking-tight shrink-0 relative z-50 group flex items-center gap-2 sm:gap-2.5 min-w-0",
              isScrolled && !isMobileMenuOpen ? "text-lg sm:text-xl pl-1 sm:pl-2" : "text-xl sm:text-2xl"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-mark.png"
              alt="vinworkspace logo"
              className={clsx(
                "zz-logo-mark w-auto object-contain transition-all duration-300 group-hover:scale-105 shrink-0",
                isScrolled && !isMobileMenuOpen ? "h-5 sm:h-6" : "h-5 sm:h-7"
              )}
            />
            <span className="truncate">
              <span className="text-foreground group-hover:opacity-80 transition-opacity duration-200">vin</span>
              <span
                className={clsx(
                  "text-foreground/45 group-hover:text-foreground transition-colors duration-200",
                  "hidden sm:inline"
                )}
              >
                workspace
              </span>
              <span style={{ color: "var(--hero-pop)" }}>.</span>
            </span>
          </Link>

          {/* ── Desktop Center Nav ── */}
          <nav
            aria-label="Primary"
            className={clsx(
              "hidden lg:flex items-center gap-1 transition-all duration-300",
              !isScrolled && "px-2 py-1.5 rounded-full border border-foreground/12 bg-surface/80 backdrop-blur-md"
            )}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace(/^\/#?/, "");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={clsx(
                    "relative isolate px-4 py-1.5 rounded-full text-[13.5px] font-semibold tracking-tight transition-colors duration-150",
                    isActive ? "!text-ink" : "text-foreground/65 hover:text-foreground"
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 z-0 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── Desktop Right Controls: Quick Mode Switch + Search + CTA ── */}
          <div className="hidden lg:flex items-center gap-2">
            {isScrolled && (
              <button
                type="button"
                onClick={toggleMode}
                data-cursor="SWITCH MODE"
                title={`Switch to ${mode === "code" ? "Editor" : "Software Engineer"} mode`}
                className="flex items-center gap-1.5 px-2.5 py-1.5 zz-chamfer-sm border border-foreground/15 bg-surface hover:border-accent text-[10px] font-mono font-bold uppercase tracking-wider text-foreground/75 hover:text-accent transition-all cursor-pointer"
              >
                {mode === "code" ? (
                  <>
                    <Code2 className="w-3.5 h-3.5 text-accent" />
                    <span>DEV</span>
                  </>
                ) : (
                  <>
                    <Film className="w-3.5 h-3.5 text-accent" />
                    <span>EDIT</span>
                  </>
                )}
              </button>
            )}

            <ThemeSwitch variant="track" />

            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
              data-cursor="SEARCH"
              className={clsx(
                "group flex items-center gap-2 border border-foreground/15 bg-surface/85 backdrop-blur-md zz-chamfer-sm font-mono text-foreground/65 hover:text-foreground hover:border-accent/60 hover:bg-surface transition-all duration-200 cursor-pointer",
                isScrolled && !isMobileMenuOpen ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-2 text-xs"
              )}
              title="Open Command Palette (Cmd + K)"
              aria-label="Open Command Palette"
            >
              <Search className="w-3.5 h-3.5 text-foreground/45 group-hover:text-accent transition-colors" />
              <span className="hidden xl:inline text-[11px] font-sans">Search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-foreground/10 text-[10px] font-mono text-foreground/65">⌘K</kbd>
            </button>

            <Link
              href="/#contact"
              data-cursor="CONTACT"
              className={clsx(
                "group inline-flex items-center gap-1.5 rounded-full bg-accent text-ink font-semibold tracking-tight hover:opacity-90 transition-all duration-200",
                isScrolled && !isMobileMenuOpen ? "px-4 py-1.5 text-[13px]" : "px-5 py-2 text-[13.5px]"
              )}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* ── Mobile Actions (Unified ZONE Chamfered Aesthetic) ── */}
          <div className="lg:hidden flex items-center gap-1.5 sm:gap-2 relative z-50 shrink-0">
            <button
              type="button"
              onClick={toggleMode}
              aria-label={`Switch mode (current: ${mode === "code" ? "Software Engineer" : "Editor"})`}
              className="flex items-center gap-1 px-2.5 h-8 sm:h-9 zz-chamfer-sm border border-foreground/15 bg-surface/90 text-[10px] font-mono font-bold uppercase text-accent shrink-0 cursor-pointer"
            >
              {mode === "code" ? <Code2 className="w-3 h-3" /> : <Film className="w-3 h-3" />}
              <span>{mode === "code" ? "DEV" : "EDIT"}</span>
            </button>

            <ThemeSwitch variant="compact" />

            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
              className="flex items-center justify-center w-8 sm:w-9 h-8 sm:h-9 zz-chamfer-sm border border-foreground/15 bg-surface/90 text-foreground/75 hover:text-accent hover:border-accent transition-colors shrink-0 cursor-pointer"
              aria-label="Open Command Palette"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={clsx(
                "flex items-center justify-center w-9 sm:w-10 h-8 sm:h-9 zz-chamfer-sm border transition-all duration-300 shrink-0 cursor-pointer",
                isMobileMenuOpen
                  ? "border-accent bg-accent text-ink"
                  : "border-foreground/20 bg-surface/90 text-foreground hover:border-accent"
              )}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMobileMenuOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.18 }}
                >
                  {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            data-lenis-prevent
            className="fixed inset-0 z-[90] bg-background/97 backdrop-blur-xl flex flex-col px-5 sm:px-6 md:px-12 pt-24 sm:pt-28 pb-10 overflow-y-auto overflow-x-hidden overscroll-contain"
          >
            {/* Mode & Appearance Switcher inside Mobile Menu */}
            <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 zz-chamfer-sm border border-foreground/15 bg-surface flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-foreground/45">
                    Active Persona
                  </p>
                  <p className="font-heading font-bold text-base text-foreground">
                    {mode === "code" ? "Software Engineer" : "Video Editor & GFX"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={toggleMode}
                  className="zz-btn px-4 py-2 text-xs font-heading cursor-pointer shrink-0"
                >
                  Switch to {mode === "code" ? "Editor" : "Dev"}
                </button>
              </div>

              <div className="p-3 zz-chamfer-sm border border-foreground/15 bg-surface flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-foreground/45">
                    Appearance
                  </p>
                  <p className="font-heading font-bold text-base text-foreground">
                    {resolvedTheme === "light" ? "Editorial Paper Light" : "Obsidian Studio Dark"}
                  </p>
                </div>
                <ThemeSwitch variant="track" />
              </div>
            </div>

            {/* Dedicated Creative Feature Card */}
            <div className="mb-3">
              <Link
                href="/creative"
                onClick={() => setIsMobileMenuOpen(false)}
                className="group relative flex items-center justify-between p-4 zz-chamfer-sm border border-border bg-foreground/[0.03] hover:border-accent/40 hover:bg-foreground/[0.06] transition-all duration-300"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-accent text-ink flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-bold text-lg text-foreground">Creative Studio</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-foreground/10 text-foreground/70 font-semibold uppercase">
                        40+ Works
                      </span>
                    </div>
                    <p className="text-xs text-foreground/50">Photography, GFX, Motion & Reels</p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
            </div>

            {/* Nav list */}
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-border/50">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.href.replace(/^\/#?/, "");
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={clsx(
                      "group flex items-center gap-4 py-5 transition-colors",
                      isActive ? "text-foreground" : "text-foreground/60 hover:text-foreground"
                    )}
                  >
                    <div
                      className={clsx(
                        "w-11 h-11 zz-chamfer-sm flex items-center justify-center shrink-0 border transition-all duration-300",
                        isActive
                          ? "bg-accent text-ink border-accent"
                          : "border-border text-foreground/45 group-hover:border-accent/40 group-hover:text-foreground"
                      )}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-heading font-bold tracking-tight leading-none mb-1">
                        {item.name}
                      </h3>
                      <p className="text-xs text-foreground/45">{item.description}</p>
                    </div>
                    <ArrowUpRight
                      className={clsx(
                        "w-5 h-5 shrink-0 transition-all duration-300 opacity-30 group-hover:opacity-100 group-hover:text-accent",
                        isActive && "opacity-100 text-accent"
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-auto pt-6 flex flex-col gap-4"
            >
              <div className="h-px w-full bg-border" />
              <Link
                href="/#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="zz-btn group font-heading text-xl px-8 py-4 w-full"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <p className="text-xs text-foreground/35 text-center font-mono tracking-wider">
                akirabusinessinq@gmail.com
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
