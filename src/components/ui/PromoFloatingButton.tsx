"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

export default function PromoFloatingButton() {
  const pathname = usePathname();

  if (pathname === "/promo") {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -16, y: 8 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-[75] flex items-center"
    >
      <Link
        href="/promo"
        data-cursor="PLAY 30S REEL"
        className="group relative flex items-center h-11 px-2.5 zz-chamfer-sm bg-surface/95 backdrop-blur-xl text-foreground border border-foreground/20 hover:border-accent shadow-[4px_4px_0_rgba(0,0,0,0.75)] hover:shadow-[4px_4px_0_var(--accent-2)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-250"
        title="Watch 30s Promo Motion Reel"
        aria-label="Watch 30s Promo Video"
      >
        <span className="relative flex h-6 w-6 items-center justify-center bg-accent text-ink shrink-0">
          <Play className="w-2.5 h-2.5 fill-ink ml-0.5" />
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-foreground zz-blink"
          />
        </span>

        {/* Smoothly expands on hover/focus so it never blocks Hero or Footer text at rest */}
        <div className="flex flex-col text-left overflow-hidden max-w-0 opacity-0 group-hover:max-w-[110px] group-hover:opacity-100 group-hover:pl-2.5 group-hover:pr-1 group-focus-visible:max-w-[110px] group-focus-visible:opacity-100 group-focus-visible:pl-2.5 group-focus-visible:pr-1 transition-all duration-300 ease-out whitespace-nowrap">
          <span className="text-xs font-heading font-black italic uppercase leading-none tracking-wider text-foreground group-hover:text-accent transition-colors">
            Promo Reel
          </span>
          <span className="text-[9px] font-mono text-foreground/55 tracking-[0.16em] uppercase leading-none mt-0.5">
            30s Cut
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
