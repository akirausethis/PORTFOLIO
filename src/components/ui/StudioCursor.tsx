"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

/**
 * Non-intrusive Studio Viewfinder Reticle & Contextual Cursor Tag.
 * Keeps the native OS pointer visible for 0ms pointing precision while adding
 * a subtle spring-tracked viewfinder ring and contextual action pills ([data-cursor]).
 * Only active on fine-pointer desktop devices with no-preference motion.
 */
export default function StudioCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  const [nearRightEdge, setNearRightEdge] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    evaluate();
    finePointer.addEventListener("change", evaluate);
    reducedMotion.addEventListener("change", evaluate);

    return () => {
      finePointer.removeEventListener("change", evaluate);
      reducedMotion.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
      setNearRightEdge(e.clientX > window.innerWidth - 150);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = tagged?.dataset.cursor || null;
      setCursorLabel(nextLabel);

      const interactive = Boolean(
        nextLabel || target?.closest("a, button, [role='button'], input, textarea, summary")
      );
      setIsInteractive(interactive);
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = (e: PointerEvent) => {
      setPressed(false);
      // Re-read data-cursor after click handlers update React state (e.g. mode flip button)
      requestAnimationFrame(() => {
        const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
        const tagged = el?.closest<HTMLElement>("[data-cursor]");
        setCursorLabel(tagged?.dataset.cursor || null);
      });
    };
    const onScroll = () => {
      setCursorLabel(null);
      setIsInteractive(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled, rawX, rawY, visible]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9990] overflow-hidden"
    >
      {/* Spring-tracked viewfinder ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? (cursorLabel ? 0.9 : isInteractive ? 0.65 : 0.35) : 0,
          scale: pressed ? 0.78 : cursorLabel ? 1.35 : isInteractive ? 1.25 : 1,
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`w-7 h-7 transition-colors duration-200 ${
            isInteractive
              ? "border border-accent rounded-[3px] rotate-45"
              : "border border-foreground/60 rounded-full"
          }`}
        />
      </motion.div>

      {/* Contextual action pill (flips left automatically near right viewport edge) */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className={`fixed top-0 left-0 translate-y-4 will-change-transform ${
          nearRightEdge ? "-translate-x-[calc(100%+16px)]" : "translate-x-4"
        }`}
      >
        <AnimatePresence>
          {visible && cursorLabel && (
            <motion.div
              key={cursorLabel}
              initial={{ opacity: 0, scale: 0.85, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 4 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="zz-chamfer-sm bg-accent text-ink px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.18em] zz-shadow-hard whitespace-nowrap flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 bg-ink inline-block" />
              <span>{cursorLabel}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
