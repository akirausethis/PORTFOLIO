"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [phase, setPhase] = useState<"checking" | "loading" | "splitting" | "done">("checking");
  const [progress, setProgress] = useState(0);
  const hasTriggeredRef = useRef(false);

  const triggerSplit = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    try {
      sessionStorage.setItem("vin_preloaded", "1");
    } catch {
      // ignore storage errors
    }
    setPhase("splitting");
  }, []);

  // Only show preloader once per browser session, and skip immediately if user prefers reduced motion
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem("vin_preloaded") === "1";
    } catch {
      alreadyShown = false;
    }

    if (reduced || alreadyShown) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("done");
    } else {
      setPhase("loading");
    }
  }, []);

  // Allow Escape or Space to skip immediately
  useEffect(() => {
    if (phase !== "loading") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        triggerSplit();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, triggerSplit]);

  // Crisp, punchy progress ramp (~0.85s total)
  useEffect(() => {
    if (phase !== "loading") return;

    let current = 0;
    const interval = setInterval(() => {
      const step = current < 40 ? 7 : current < 80 ? 5 : 3.5;
      current += step;

      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          triggerSplit();
        }, 90);
      } else {
        setProgress(current);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [phase, triggerSplit]);

  // Transition to done after split animation completes
  useEffect(() => {
    if (phase !== "splitting") return;
    const doneTimeout = setTimeout(() => {
      setPhase("done");
    }, 760);
    return () => clearTimeout(doneTimeout);
  }, [phase]);

  if (phase === "checking" || phase === "done") return null;

  return (
    <AnimatePresence>
      <div
        onClick={triggerSplit}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") triggerSplit();
        }}
        className="fixed inset-0 z-[9999] cursor-pointer overflow-hidden pointer-events-auto"
        aria-label="Loading screen, click anywhere to skip"
      >
        {/* ── TOP SHUTTER ── */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: phase === "splitting" ? "-100%" : "0%" }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 50.15%, 0 50.15%)" }}
          className="absolute inset-0 bg-[#0A0A0B] will-change-transform z-10"
        >
          <CenterContent progress={progress} />
        </motion.div>

        {/* ── BOTTOM SHUTTER ── */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: phase === "splitting" ? "100%" : "0%" }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          style={{ clipPath: "polygon(0 49.85%, 100% 49.85%, 100% 100%, 0 100%)" }}
          className="absolute inset-0 bg-[#0A0A0B] will-change-transform z-10"
        >
          <CenterContent progress={progress} />
        </motion.div>

        {/* ── HORIZONTAL SPLIT FLASH LINE ── */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            phase === "splitting"
              ? { scaleX: 1, opacity: [0, 1, 0] }
              : { scaleX: 0, opacity: 0 }
          }
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2px] bg-accent z-20 pointer-events-none origin-center"
        />
      </div>
    </AnimatePresence>
  );
}

function CenterContent({ progress }: { progress: number }) {
  const pct = String(Math.round(Math.min(100, progress))).padStart(3, "0");

  return (
    <div className="relative w-full h-[100dvh] flex flex-col items-center justify-center select-none px-6 overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.45]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(244, 244, 239, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(244, 244, 239, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
        }}
      />

      {/* Soft radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 18%, rgba(10, 10, 11, 0.92) 80%)",
        }}
      />

      {/* Corner registration marks */}
      <span className="absolute top-6 left-6 w-5 h-5 border-t-2 border-l-2 border-foreground/25" />
      <span className="absolute top-6 right-6 w-5 h-5 border-t-2 border-r-2 border-foreground/25" />
      <span className="absolute bottom-6 left-6 w-5 h-5 border-b-2 border-l-2 border-foreground/25" />
      <span className="absolute bottom-6 right-6 w-5 h-5 border-b-2 border-r-2 border-foreground/25" />

      {/* Main Centered Stack */}
      <div className="relative z-10 flex flex-col items-center max-w-full">
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/45 mb-5 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-accent zz-blink" />
          INIT // VINWORKSPACE STUDIO
        </span>

        <div className="relative mb-5 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-mark.png"
            alt="vinworkspace logo"
            loading="eager"
            decoding="sync"
            className="invert w-[128px] sm:w-[170px] md:w-[200px] max-w-[60vw] h-auto object-contain"
          />
        </div>

        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight text-foreground mb-5 leading-none">
          <span className="font-black text-accent">vin</span>
          <span className="font-light text-foreground/80">workspace</span>
          <span className="text-accent">.</span>
        </h1>

        {/* Progress Bar + Live Counter */}
        <div className="w-56 sm:w-72 flex flex-col gap-2 mb-4">
          <div className="w-full h-[3px] bg-foreground/10 overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-75 ease-out"
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-foreground/45 tabular-nums">
            <span>DEV • MOTION • GFX</span>
            <span className="text-accent font-bold">{pct}%</span>
          </div>
        </div>
      </div>

      <p className="absolute bottom-7 sm:bottom-10 text-[10px] font-mono uppercase tracking-[0.25em] text-foreground/35">
        Click or press ESC to skip
      </p>
    </div>
  );
}
