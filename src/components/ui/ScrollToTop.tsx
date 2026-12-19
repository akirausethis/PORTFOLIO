"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y > 360);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPercent(max > 0 ? Math.round(Math.min(100, Math.max(0, (y / max) * 100))) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/promo") return null;

  const scrollTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={scrollTop}
          data-cursor="TOP"
          className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[75] w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center zz-chamfer-sm bg-surface/95 backdrop-blur-xl text-foreground border border-foreground/20 hover:border-accent hover:bg-accent hover:text-ink shadow-[4px_4px_0_rgba(0,0,0,0.75)] hover:shadow-[4px_4px_0_var(--accent-2)] transition-all duration-200 cursor-pointer"
          aria-label={`Scroll to top (${percent}% read)`}
          title={`Back to top (${percent}%)`}
        >
          {/* Subtle SVG scroll progress perimeter */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none opacity-60 group-hover:opacity-0 transition-opacity"
            viewBox="0 0 44 44"
          >
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-foreground/10"
            />
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="butt"
            />
          </svg>

          {/* Shows % at rest, ArrowUp on hover/focus */}
          <span className="font-mono text-[10px] font-bold tabular-nums text-foreground/80 group-hover:hidden group-focus-visible:hidden">
            {percent}%
          </span>
          <ArrowUp className="w-4 h-4 hidden group-hover:block group-focus-visible:block transition-transform group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
