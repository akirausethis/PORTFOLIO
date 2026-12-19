"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import clsx from "clsx";

const SECTIONS = [
  { id: "home", num: "01", label: "Intro" },
  { id: "about", num: "02", label: "About" },
  { id: "how-i-work", num: "03", label: "Process" },
  { id: "projects", num: "04", label: "Work" },
  { id: "experience", num: "05", label: "Record" },
  { id: "certificates", num: "06", label: "Creds" },
  { id: "skills", num: "07", label: "Arsenal" },
  { id: "creative", num: "08", label: "Studio" },
  { id: "packages", num: "09", label: "Packages" },
  { id: "contact", num: "10", label: "Contact" },
] as const;

export default function SectionTelemetryRail() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>("home");
  const [showRail, setShowRail] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;

    const handleScroll = () => {
      setShowRail(window.scrollY > 220);

      const triggerY = window.innerHeight * 0.38;
      let current = "home";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  if (pathname !== "/") return null;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (target: HTMLElement | number, opts?: { offset?: number }) => void };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      aria-label="Page sections"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: showRail ? 1 : 0, x: showRail ? 0 : 20 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-[80] flex-col items-end gap-1.5",
        !showRail && "pointer-events-none"
      )}
    >
      <div className="flex flex-col items-end gap-1 p-1.5 bg-surface/75 backdrop-blur-md border border-foreground/10 zz-chamfer-sm">
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              aria-current={isActive ? "true" : undefined}
              aria-label={`Jump to ${sec.label}`}
              className="group relative flex items-center justify-end gap-2 px-1.5 py-1 text-right cursor-pointer"
            >
              <span
                className={clsx(
                  "font-mono text-[9px] uppercase tracking-[0.18em] transition-all duration-200 whitespace-nowrap",
                  isActive
                    ? "text-accent font-bold opacity-100 translate-x-0"
                    : "text-foreground/45 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
                )}
              >
                {sec.label}
              </span>

              <span
                className={clsx(
                  "font-mono text-[9px] tabular-nums transition-colors duration-200 w-4 text-right",
                  isActive ? "text-accent font-bold" : "text-foreground/30 group-hover:text-foreground/70"
                )}
              >
                {sec.num}
              </span>

              <span
                className={clsx(
                  "block h-[3px] transition-all duration-300",
                  isActive
                    ? "w-4 bg-accent"
                    : "w-1.5 bg-foreground/20 group-hover:w-3 group-hover:bg-foreground/60"
                )}
              />
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}
