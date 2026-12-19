"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Top scroll progress bar.
 * Uses native CSS Scroll-Driven Animation (`animation-timeline: scroll()`) where supported
 * for zero-JS compositor performance, with a passive scroll listener fallback for older browsers.
 */
export default function ReadingProgress() {
  const pathname = usePathname();
  const [fallbackScale, setFallbackScale] = useState(0);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()");
    if (supportsScrollTimeline) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUseFallback(false);
      return;
    }

    setUseFallback(true);
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setFallbackScale(0);
        return;
      }
      setFallbackScale(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname === "/promo") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[120] pointer-events-none bg-foreground/[0.06]"
    >
      <div
        className="zz-scroll-progress h-full w-full bg-accent origin-left shadow-[0_0_12px_rgba(var(--accent-rgb,244,244,239),0.45)]"
        style={useFallback ? { transform: `scaleX(${fallbackScale})` } : undefined}
      />
    </div>
  );
}
