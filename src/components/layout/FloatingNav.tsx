"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Briefcase, User, GraduationCap, MessageSquare, Sparkles, Search } from "lucide-react";

const navItems = [
  { name: "Work",       href: "/#projects",   description: "Projects that I did",       icon: Briefcase },
  { name: "About",      href: "/#about",       description: "Know more about me",        icon: User },
  { name: "Experience", href: "/#experience",  description: "My professional journey",   icon: GraduationCap },
  { name: "Creative",   href: "/creative",     description: "Photography, design & film", icon: Sparkles },
  { name: "Contact",    href: "/#contact",     description: "Let&apos;s build together",  icon: MessageSquare },
];

export default function FloatingNav() {
  const pathname = usePathname();
  const [scrollSection, setScrollSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Route pages are known from the path; on the home page the active item follows scroll.
  const activeSection =
    pathname === "/creative" ? "creative" : pathname === "/promo" ? "promo" : scrollSection;

  useEffect(() => {
    if (pathname === "/creative" || pathname === "/promo") return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const sections = navItems
        .filter((i) => i.href.startsWith("/#"))
        .map((i) => i.href.replace("/#", ""));
      let current = "";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const { top, bottom } = el.getBoundingClientRect();
          if (top <= 200 && bottom >= 200) current = section;
        }
      }
      setScrollSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
  }, [isMobileMenuOpen]);

  if (pathname === "/promo") {
    return null;
  }

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 z-[100] transition-all duration-500 flex justify-center pointer-events-none",
          isScrolled ? "top-3 sm:top-4 lg:top-6" : "top-0 py-5 sm:py-8 lg:py-10"
        )}
      >
        <div
          className={clsx(
            "pointer-events-auto flex items-center justify-between transition-all duration-500",
            isScrolled && !isMobileMenuOpen
              ? "px-3 sm:px-4 py-2 lg:py-2.5 bg-background/90 backdrop-blur-xl border-b-2 border-accent zz-chamfer shadow-[0_8px_30px_rgb(0,0,0,0.5)] lg:w-auto w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] lg:gap-10"
              : "px-4 sm:px-6 md:px-12 w-full max-w-[1400px] bg-transparent border-transparent"
          )}
        >
          {/* ── Logo ── */}
          <Link
            href="/#home"
            className={clsx(
              "font-heading font-black italic uppercase tracking-tight shrink-0 relative z-50 group flex items-center gap-2 sm:gap-2.5 min-w-0",
              isScrolled && !isMobileMenuOpen ? "text-lg sm:text-xl pl-1 sm:pl-2" : "text-xl sm:text-2xl"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-mark.png"
              alt="vinworkspace logo"
              className={clsx(
                "invert w-auto object-contain transition-all duration-300 group-hover:scale-105 shrink-0",
                isScrolled && !isMobileMenuOpen ? "h-5 sm:h-6" : "h-5 sm:h-7"
              )}
            />
            <span className="truncate">
              <span className="text-accent group-hover:opacity-80 transition-opacity duration-200">vin</span>
              <span className={clsx(
                "text-foreground/40 group-hover:text-foreground transition-colors duration-200",
                "hidden sm:inline" // Hide "workspace" on mobile screens so it never overflows or pushes the burger menu off screen
              )}>workspace</span>
              <span className="text-accent">.</span>
            </span>
          </Link>

          {/* ── Desktop Center Nav ── */}
          <nav className={clsx(
            "hidden lg:flex items-center gap-1.5 transition-all duration-500",
            !isScrolled && "px-3 py-1.5 zz-chamfer-sm border border-foreground/10 bg-surface/70 backdrop-blur-sm"
          )}>
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace(/^\/#?/, "");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={clsx(
                    "relative px-4 py-1.5 font-heading italic uppercase text-[15px] font-bold tracking-wider transition-all duration-200",
                    isActive
                      ? "text-ink"
                      : "text-foreground/60 hover:text-accent"
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                  {/* Active pill background */}
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-accent -skew-x-12"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── Desktop Right CTA & Command Palette Trigger ── */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
              className={clsx(
                "group flex items-center gap-2 border border-foreground/15 zz-chamfer-sm font-mono text-foreground/50 hover:text-foreground hover:border-foreground/30 hover:bg-foreground/5 transition-all duration-300",
                isScrolled && !isMobileMenuOpen ? "px-3 py-1.5 text-xs" : "px-3.5 py-2 text-xs"
              )}
              title="Open Command Palette (Cmd + K)"
            >
              <Search className="w-3.5 h-3.5 text-foreground/40 group-hover:text-foreground" />
              <span className="hidden xl:inline text-[11px] font-sans">Quick search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-foreground/10 text-[10px] font-mono text-foreground/60">⌘K</kbd>
            </button>

            <Link
              href="/#contact"
              className={clsx(
                "zz-btn group font-heading",
                isScrolled && !isMobileMenuOpen ? "px-5 py-2 text-[14px]" : "px-6 py-2.5 text-[15px]"
              )}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* ── Mobile Actions: Search + Dedicated Creative Button + Hamburger ── */}
          <div className="lg:hidden flex items-center gap-1.5 sm:gap-2 relative z-50 shrink-0">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
              className={clsx(
                "flex items-center justify-center rounded-full border transition-all duration-300 shrink-0",
                isScrolled && !isMobileMenuOpen
                  ? "w-8 h-8 border-border/40 bg-foreground/5 text-foreground/70"
                  : "w-8 sm:w-9 h-8 sm:h-9 border-border/60 bg-background/80 text-foreground/70 hover:text-foreground"
              )}
              aria-label="Open Command Palette"
              title="Search (Cmd + K)"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <Link
              href="/creative"
              className={clsx(
                "flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wide border transition-all duration-300 shrink-0",
                isScrolled && !isMobileMenuOpen
                  ? "border-border/60 bg-foreground/5 text-foreground hover:bg-foreground hover:text-background"
                  : "border-border/60 bg-background/80 backdrop-blur-md text-foreground hover:bg-foreground hover:text-background"
              )}
            >
              <Sparkles className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
              <span>Creative</span>
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={clsx(
                "flex items-center justify-center rounded-full border transition-all duration-300 shrink-0",
                isScrolled && !isMobileMenuOpen 
                  ? "w-8 sm:w-9 h-8 sm:h-9 border-border/40 bg-foreground/5 text-foreground" 
                  : "w-9 sm:w-10 h-9 sm:h-10 border-border/60 bg-background/80 text-foreground hover:bg-foreground hover:text-background"
              )}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMobileMenuOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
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
            transition={{ duration: 0.3 }}
            data-lenis-prevent
            className="fixed inset-0 z-40 bg-background/97 backdrop-blur-xl flex flex-col px-5 sm:px-6 md:px-12 pt-24 sm:pt-28 pb-12 overflow-y-auto overflow-x-hidden overscroll-contain"
          >
            {/* Dedicated Creative Feature Card in Mobile Menu */}
            <div className="mb-4">
              <Link
                href="/creative"
                onClick={() => setIsMobileMenuOpen(false)}
                className="group relative flex items-center justify-between p-4 rounded-2xl border border-border bg-foreground/[0.03] hover:border-foreground/30 hover:bg-foreground/[0.06] transition-all duration-300"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-accent text-ink flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-bold text-lg text-foreground">Creative</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-foreground/10 text-foreground/70 font-semibold uppercase">Featured</span>
                    </div>
                    <p className="text-xs text-foreground/50">Photography, Design & Film</p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
            </div>

            {/* Nav list */}
            <nav className="flex flex-col divide-y divide-border/50">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.href.replace(/^\/#?/, "");
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={clsx(
                      "group flex items-center gap-5 py-6 transition-colors",
                      isActive ? "text-foreground" : "text-foreground/60 hover:text-foreground"
                    )}
                  >
                    <div className={clsx(
                      "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300",
                      isActive
                        ? "bg-accent text-ink border-accent"
                        : "border-border text-foreground/40 group-hover:border-foreground/30 group-hover:text-foreground"
                    )}>
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-heading font-semibold tracking-tight leading-none mb-1">{item.name}</h3>
                      <p className="text-sm text-foreground/40">{item.description}</p>
                    </div>
                    <ArrowUpRight className={clsx(
                      "w-5 h-5 shrink-0 transition-all duration-300 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                      isActive && "opacity-100"
                    )} />
                  </Link>
                );
              })}
            </nav>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-auto flex flex-col gap-4"
            >
              <div className="h-px w-full bg-border" />
              <Link
                href="/#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="zz-btn group font-heading text-xl px-8 py-5 w-full"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <p className="text-xs text-foreground/30 text-center font-medium tracking-wide">
                akirabusinessinq@gmail.com
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
