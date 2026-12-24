"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Copy,
  Check,
  Code2,
  Film,
  Mail,
  RefreshCw,
  ChevronRight,
} from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import Magnetic from "@/components/ui/Magnetic";
import { projectsData } from "@/data/projects";
import { emitStudioToast, useMode } from "@/components/providers/ModeProvider";

const EASE = [0.16, 1, 0.3, 1] as const;
const IMPACT_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

type ShowcaseDrop = {
  id: string;
  title: string;
  tag: string;
  meta: string;
  image: string;
  href: string;
  cta: string;
};

const CODE_DROPS: ShowcaseDrop[] = projectsData.slice(0, 3).map((p) => ({
  id: p.slug,
  title: p.title,
  tag: p.category,
  meta: `${p.year} · ${p.technologies.frontend?.slice(0, 2).join(" / ") || "Full-Stack"}`,
  image: p.images[0],
  href: `/work/${p.slug}`,
  cta: "Case Study",
}));

const CREATIVE_DROPS: ShowcaseDrop[] = [
  {
    id: "gfx-azusa",
    title: "GFX Azusa",
    tag: "Graphic Design & Lighting",
    meta: "Photoshop · After Effects",
    image: "/creative/Motion Editing/GFX/GFX - Azusa.jpg",
    href: "/creative",
    cta: "Open Studio",
  },
  {
    id: "hackfest-poster",
    title: "Hackfest Identity",
    tag: "PDD Creative Direction",
    meta: "Poster · Brand Suite",
    image: "/creative/Motion Editing/Motion Design/HACKFEST/HACKFEST - Poster.png",
    href: "/creative",
    cta: "Open Studio",
  },
  {
    id: "rcn-recap",
    title: "Red Carpet Night",
    tag: "Event Visuals & Recap",
    meta: "Premiere · Motion GFX",
    image: "/creative/Motion Editing/Motion Design/RED CARPET NIGHT/RCN - Photobooth.png",
    href: "/creative",
    cta: "Open Studio",
  },
];

const CODE_CAPABILITIES = [
  { num: "01", label: "Next.js 16 & React", filter: "Next.js" },
  { num: "02", label: "TypeScript & Systems", filter: "TypeScript" },
  { num: "03", label: "UI/UX & AI Integration", filter: "Tailwind CSS" },
] as const;

const CREATIVE_CAPABILITIES = [
  { num: "01", label: "Motion & After Effects" },
  { num: "02", label: "Reels, Ads & Video Cuts" },
  { num: "03", label: "Posters, GFX & IG Feeds" },
] as const;

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { mode, setMode, toggleMode } = useMode();
  const [copied, setCopied] = useState(false);
  const [surabayaTime, setSurabayaTime] = useState<string>("");
  const [dropIndex, setDropIndex] = useState(0);

  // Track every persona flip synchronously during render (no useEffect setState!)
  const [prevMode, setPrevMode] = useState(mode);
  const [flipCount, setFlipCount] = useState(0);
  if (mode !== prevMode) {
    setPrevMode(mode);
    setFlipCount((c) => c + 1);
    setDropIndex(0);
  }

  // Forward 180deg spin parity: even turns = facing LEFT (Dev), odd turns = facing RIGHT (Editor)
  const spinTurns =
    flipCount % 2 === (mode === "creative" ? 1 : 0) ? flipCount : flipCount + 1;
  const targetRotateY = prefersReducedMotion ? (mode === "creative" ? 180 : 0) : spinTurns * 180;
  const isMirrored = spinTurns % 2 === 1;

  const drops = mode === "code" ? CODE_DROPS : CREATIVE_DROPS;
  const activeDrop = drops[dropIndex % drops.length];

  // Live Surabaya clock
  useEffect(() => {
    const updateTime = () => {
      setSurabayaTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  // Multi-plane spring parallax + gentle 3D tilt (fine pointers)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.5 });

  const backTypeX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const backTypeY = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const portalX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const portalY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);
  const frontSerifX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const frontSerifY = useTransform(smoothY, [-0.5, 0.5], [-9, 9]);
  const stageTiltY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const stageTiltX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);

      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const copyEmail = () => {
    navigator.clipboard.writeText("akirabusinessinq@gmail.com");
    setCopied(true);
    emitStudioToast({
      tag: "COPIED // EMAIL",
      message: "akirabusinessinq@gmail.com copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2400);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement) => void } }).__lenis;
    if (lenis) lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const handleCapabilityClick = (filter?: string) => {
    if (mode === "code" && filter) {
      window.dispatchEvent(new CustomEvent("filter-tech", { detail: filter }));
      emitStudioToast({
        tag: "FILTER // STACK",
        message: `Highlighting ${filter} builds below`,
      });
      scrollToSection("projects");
    } else {
      router.push("/creative");
    }
  };

  const cycleDrop = () => {
    setDropIndex((i) => (i + 1) % drops.length);
  };

  const orbitText =
    mode === "code"
      ? "SOFTWARE ENGINEER  •  FULL-STACK  •  NEXT.JS 16  •  SURABAYA  •  "
      : "VIDEO EDITOR  •  MOTION GRAPHICS  •  GFX & POSTERS  •  CSYMEDIA  •  ";

  const recoilDir = mode === "creative" ? 1 : -1;

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="spotlight-section relative w-full min-h-[100dvh] pt-24 sm:pt-28 pb-20 lg:pb-10 overflow-hidden flex flex-col justify-between"
    >
      {/* Clean chromatic studio glow centered behind the portal */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none z-0 transition-[background] duration-500"
        style={{
          background:
            "radial-gradient(circle 540px at 50% 47%, color-mix(in oklab, var(--hero-pop) 14%, transparent), transparent 72%)",
        }}
      />

      {/* Full-canvas subtle aperture flash bloom on persona flip */}
      {!prefersReducedMotion && flipCount > 0 && (
        <motion.div
          key={`flash-${flipCount}`}
          aria-hidden="true"
          initial={{ opacity: 0.24, scale: 0.6 }}
          animate={{ opacity: 0, scale: 1.45 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle 420px at 50% 46%, var(--hero-pop), transparent 70%)",
          }}
        />
      )}

      {/* Semantic H1 for screen readers & SEO */}
      <h1 className="sr-only">
        Kelvin Marcello —{" "}
        {mode === "code" ? "Full-Stack Software Engineer" : "Video Editor & GFX Designer"}
      </h1>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 flex-1 flex flex-col justify-between gap-5">
        {/* ── TOP EDITORIAL STRIP ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative w-full flex flex-col lg:flex-row items-center justify-between gap-3 pb-4 border-b border-border/70"
        >
          {/* Left: Edition stamp */}
          <div className="hidden lg:flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.16em] text-foreground/60">
            <span
              className="w-2 h-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: "var(--hero-pop)" }}
            />
            <span>Portfolio // Ed. 2026</span>
          </div>

          {/* Center: Clean tactile persona switcher */}
          <div
            role="group"
            aria-label="Portfolio mode"
            className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:-top-1 inline-flex items-center p-1 rounded-full bg-surface/95 backdrop-blur-md border border-border shadow-sm"
          >
            {(
              [
                { key: "code", label: "Software Engineer", Icon: Code2 },
                { key: "creative", label: "Editor", Icon: Film },
              ] as const
            ).map(({ key, label, Icon }) => {
              const active = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMode(key)}
                  className={`relative flex items-center justify-center gap-2 w-[150px] sm:w-[164px] py-2 rounded-full text-xs font-semibold tracking-tight transition-colors duration-150 cursor-pointer ${
                    active ? "!text-ink" : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-mode-pill"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 520, damping: 36 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={2.1} />
                    <span>{label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Live Surabaya telemetry */}
          <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono text-foreground/60 tabular-nums">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Surabaya, ID</span>
            <span className="opacity-35">·</span>
            <span>{surabayaTime || "11:40 PM"}</span>
          </div>

          {/* Mobile & tablet compact status */}
          <div className="flex lg:hidden items-center gap-2 text-[11px] font-mono text-foreground/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Available for work</span>
            <span className="opacity-35">·</span>
            <span>Surabaya, ID</span>
          </div>
        </motion.div>

        {/* ── MAIN 3-ZONE ARCHITECTURAL STAGE ── */}
        <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-center my-auto py-1 sm:py-2">
          {/* Subtle architectural corner registration crosshairs (desktop only) */}
          <span className="hidden lg:block hero-crosshair -top-1 left-0" aria-hidden="true" />
          <span className="hidden lg:block hero-crosshair -top-1 right-0" aria-hidden="true" />
          <span className="hidden lg:block hero-crosshair -bottom-1 left-0" aria-hidden="true" />
          <span className="hidden lg:block hero-crosshair -bottom-1 right-0" aria-hidden="true" />

          {/* ── LEFT WING (Desktop): Role Craft Index & Editorial Metrics ── */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
            className="hidden lg:flex lg:col-span-3 flex-col justify-between gap-7 pr-4 xl:pr-6 border-r border-border/60 py-2"
          >
            {/* Role Title Block */}
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-foreground/45 mb-2.5">
                {mode === "code" ? "01 // Discipline" : "02 // Discipline"}
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.24, ease: EASE }}
                >
                  <p className="font-heading font-bold text-2xl xl:text-[26px] leading-[1.08] tracking-tight text-foreground">
                    {mode === "code" ? "Full-Stack" : "Video Editor"}
                  </p>
                  <p className="font-serif-display italic text-[30px] xl:text-[34px] leading-[1.02] text-foreground/80">
                    {mode === "code" ? "Software Engineer" : "& GFX Designer"}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Capability List */}
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-foreground/45 mb-2">
                Core Craft
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`caps-${mode}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="divide-y divide-border/60 border-y border-border/60"
                >
                  {(mode === "code" ? CODE_CAPABILITIES : CREATIVE_CAPABILITIES).map((cap, idx) => (
                    <motion.button
                      key={cap.num}
                      type="button"
                      initial={flipCount > 0 ? { opacity: 0, x: -10 } : false}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.045, duration: 0.25, ease: EASE }}
                      onClick={() =>
                        handleCapabilityClick("filter" in cap ? cap.filter : undefined)
                      }
                      data-cursor={mode === "code" ? "FILTER" : "STUDIO"}
                      className="group w-full flex items-center justify-between py-2.5 text-left transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-[10px] text-foreground/35 group-hover:text-foreground transition-colors">
                          {cap.num}
                        </span>
                        <span className="text-[13px] font-medium text-foreground/75 group-hover:text-foreground truncate transition-colors">
                          {cap.label}
                        </span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-foreground/30 group-hover:text-foreground group-hover:translate-x-0.5 transition-all shrink-0" />
                    </motion.button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean Typographic Metric Pair */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`metrics-${mode}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE }}
                className="grid grid-cols-2 gap-4 pt-1"
              >
                <div>
                  <p className="font-heading font-extrabold text-3xl xl:text-4xl tracking-tight text-foreground leading-none">
                    {mode === "code" ? "15+" : "50+"}
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-foreground/45 mt-1.5">
                    {mode === "code" ? "Shipped Builds" : "Videos & GFX"}
                  </p>
                </div>
                <div className="border-l border-border/70 pl-4">
                  <p
                    className="font-heading font-extrabold text-3xl xl:text-4xl tracking-tight leading-none transition-colors duration-300"
                    style={{ color: "var(--hero-pop)" }}
                  >
                    {mode === "code" ? "02" : "CSY"}
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-foreground/45 mt-1.5">
                    {mode === "code" ? "Dual Crafts" : "Media Editor"}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.aside>

          {/* ── CENTER STAGE: Sculptural 3D-Flip Editorial Cover ── */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center select-none py-1">
            <div
              className="relative w-full flex flex-col items-center justify-center"
              style={{ perspective: "1200px" }}
            >
              {/* LAYER 1 (Back): Giant Sculptural Grotesque "Kelvin" with kinetic recoil */}
              <motion.div
                aria-hidden="true"
                style={{ x: backTypeX, y: backTypeY }}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
                className="pointer-events-none absolute top-[5%] sm:top-[6%] inset-x-0 flex justify-center z-0"
              >
                <motion.span
                  key={`kelvin-recoil-${flipCount}`}
                  initial={
                    !prefersReducedMotion && flipCount > 0
                      ? { x: recoilDir * 28, skewX: recoilDir * -6, opacity: 0.65 }
                      : false
                  }
                  animate={{ x: 0, skewX: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="font-heading font-extrabold text-foreground tracking-[-0.055em] leading-[0.84]"
                  style={{ fontSize: "clamp(4.6rem, 10.5vw, 9.6rem)" }}
                >
                  Kelvin
                </motion.span>
              </motion.div>

              {/* LAYER 2 + 3: Shockwave Burst + Kinetic Orbital Ring + 3D Coin-Flip Portrait Portal */}
              <motion.div
                style={{
                  rotateX: prefersReducedMotion ? 0 : stageTiltX,
                  rotateY: prefersReducedMotion ? 0 : stageTiltY,
                  transformStyle: "preserve-3d",
                }}
                className="relative flex items-center justify-center mt-4 sm:mt-5"
              >
                {/* KINETIC IMPACT WAVE: Dual expanding shockwave rings + 8 After Effects radial ticks */}
                {!prefersReducedMotion && flipCount > 0 && (
                  <div
                    key={`impact-${flipCount}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center z-[6]"
                  >
                    {/* Primary crisp chromatic shockwave */}
                    <motion.span
                      initial={{ scale: 0.72, opacity: 0.95 }}
                      animate={{ scale: 1.72, opacity: 0 }}
                      transition={{ duration: 0.56, ease: EASE }}
                      className={`absolute w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] border-2 ${
                        mode === "code" ? "rounded-full" : "rounded-[40px]"
                      }`}
                      style={{ borderColor: "var(--hero-pop)" }}
                    />

                    {/* Secondary echo ring */}
                    <motion.span
                      initial={{ scale: 0.85, opacity: 0.6 }}
                      animate={{ scale: 2.05, opacity: 0 }}
                      transition={{ duration: 0.72, delay: 0.06, ease: EASE }}
                      className="absolute w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] rounded-full border border-dashed"
                      style={{ borderColor: "var(--hero-pop)" }}
                    />

                    {/* 8 Radial Motion-Graphics Speed Ticks */}
                    {IMPACT_ANGLES.map((deg) => (
                      <div
                        key={deg}
                        className="absolute flex items-center justify-center"
                        style={{ transform: `rotate(${deg}deg)` }}
                      >
                        <motion.span
                          initial={{ y: -135, scaleY: 0.35, opacity: 0 }}
                          animate={{ y: -205, scaleY: [0.35, 1.4, 0], opacity: [0, 1, 0] }}
                          transition={{ duration: 0.44, ease: EASE }}
                          className="block w-[2px] h-5 rounded-full"
                          style={{ backgroundColor: "var(--hero-pop)" }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Offset dashed wireframe ring that punches & rotates on flip */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: backTypeX, y: backTypeY }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: flipCount * -45, scale: [1, 1.08, 1] }
                  }
                  transition={{ duration: 0.55, ease: EASE }}
                  className={`pointer-events-none absolute w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] lg:w-[330px] lg:h-[330px] translate-x-4 translate-y-3 border border-dashed border-foreground/20 transition-[border-radius] duration-300 z-[2] ${
                    mode === "code" ? "rounded-full" : "rounded-[42px]"
                  }`}
                />

                {/* Rotating Orbital Editorial Ring with kinetic whip-spin impulse on flip */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: portalX, y: portalY }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: prefersReducedMotion ? 0 : flipCount * 110,
                  }}
                  transition={{
                    opacity: { duration: 0.85, delay: 0.16, ease: EASE },
                    rotate: { type: "spring", stiffness: 115, damping: 16, mass: 0.8 },
                  }}
                  className="pointer-events-none absolute w-[310px] h-[310px] sm:w-[375px] sm:h-[375px] lg:w-[400px] lg:h-[400px] z-[5] flex items-center justify-center"
                >
                  <svg
                    viewBox="0 0 300 300"
                    className="w-full h-full animate-orbit text-foreground/35 overflow-visible"
                  >
                    <defs>
                      <path
                        id="hero-orbit-path"
                        d="M 150, 150 m -132, 0 a 132,132 0 1,1 264,0 a 132,132 0 1,1 -264,0"
                      />
                    </defs>
                    <text
                      fill="currentColor"
                      className="font-mono uppercase"
                      style={{ fontSize: "8.2px", letterSpacing: "0.24em" }}
                    >
                      <textPath href="#hero-orbit-path" startOffset="0%">
                        {orbitText}
                      </textPath>
                    </text>
                  </svg>
                </motion.div>

                {/* Interactive Centerpiece Trigger (tactile shutter press + 3D coin flip!) */}
                <motion.button
                  type="button"
                  onClick={toggleMode}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  data-cursor={mode === "code" ? "FLIP → EDITOR" : "FLIP → DEV"}
                  aria-label={`Flip portfolio mode to ${mode === "code" ? "Editor" : "Software Engineer"}`}
                  className="group relative w-[230px] h-[298px] sm:w-[270px] sm:h-[350px] lg:w-[288px] lg:h-[374px] flex items-end justify-center cursor-pointer focus-visible:outline-offset-8"
                  style={{ perspective: "1100px" }}
                >
                  {/* 3D SPINNING PORTAL + PORTRAIT STAGE (rotates 180° in real 3D space so Kelvin turns to face the active side!) */}
                  <motion.div
                    key="portal-3d-rig"
                    animate={{
                      rotateY: targetRotateY,
                      scale: !prefersReducedMotion && flipCount > 0 ? [1, 0.84, 1.06, 1] : 1,
                    }}
                    transition={{
                      rotateY: prefersReducedMotion
                        ? { duration: 0.01 }
                        : { type: "spring", stiffness: 250, damping: 20, mass: 0.78 },
                      scale: { duration: 0.46, times: [0, 0.25, 0.72, 1], ease: EASE },
                    }}
                    className="relative w-full h-full flex items-end justify-center"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Chromatic Pop Portal (Circular Blueprint in Dev ↔ Rounded Cinema Viewfinder in Editor) */}
                    <div
                      className={`absolute inset-x-0 bottom-0 h-[250px] sm:h-[292px] lg:h-[312px] z-10 overflow-hidden transition-[border-radius,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ring-1 ring-inset ring-black/10 ${
                        mode === "code" ? "rounded-full" : "rounded-[34px]"
                      }`}
                      aria-hidden="true"
                    >
                      <div
                        className="absolute inset-0 transition-colors duration-300"
                        style={{ backgroundColor: "var(--hero-pop)" }}
                      />

                      {/* Studio gel radial highlight */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "radial-gradient(circle at 28% 22%, rgba(255, 255, 255, 0.30) 0%, transparent 62%)",
                        }}
                      />

                      {/* Mode-distinct interior studio texture (un-mirrored so text reads cleanly!) */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ transform: isMirrored ? "scaleX(-1)" : "none" }}
                      >
                        {mode === "code" ? (
                          /* Dev Mode: crisp architectural blueprint coordinate grid */
                          <div
                            className="absolute inset-0 opacity-[0.18]"
                            style={{
                              backgroundImage:
                                "linear-gradient(to right, rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.65) 1px, transparent 1px)",
                              backgroundSize: "28px 28px",
                            }}
                          />
                        ) : (
                          /* Editor Mode: cinema camera viewfinder crop brackets + live REC 24FPS HUD */
                          <>
                            <span className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-white/55" />
                            <span className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-white/55" />
                            <span className="absolute bottom-5 left-4 w-5 h-5 border-b-2 border-l-2 border-white/55" />
                            <span className="absolute bottom-5 right-4 w-5 h-5 border-b-2 border-r-2 border-white/55" />
                            <span className="absolute top-[36%] left-3.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/25 backdrop-blur-xs text-[9px] font-mono font-bold tracking-[0.18em] text-white/95 uppercase">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-400 zz-blink" />
                              REC 24
                            </span>
                          </>
                        )}
                      </div>

                      {/* Split-second cinema shutter highlight sweep on flip */}
                      {!prefersReducedMotion && flipCount > 0 && (
                        <motion.div
                          key={`shutter-${flipCount}`}
                          initial={{ opacity: 0.9 }}
                          animate={{ opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeOut" }}
                          className="absolute inset-0 bg-white mix-blend-overlay pointer-events-none"
                        />
                      )}
                    </div>

                    {/* 3D Pop-Out Cutout Portrait (physically flips Left ↔ Right during the 180° 3D turn!) */}
                    <div
                      className={`relative z-20 w-full h-full overflow-hidden flex items-end justify-center transition-[border-radius] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        mode === "code" ? "rounded-b-full" : "rounded-b-[34px]"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/hero-portrait.png"
                        alt="Kelvin Marcello"
                        className={`w-[86%] h-[96%] object-contain object-bottom pointer-events-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)] transition-[filter,transform] duration-300 ease-out group-hover:scale-[1.03] ${
                          mode === "code" ? "contrast-[1.08]" : "contrast-[1.15] brightness-[1.03]"
                        }`}
                      />
                    </div>
                  </motion.div>

                  {/* Interactive Flip Dial Pill perched cleanly on lower-right rim (never covering "Kelvin"!) */}
                  <motion.span
                    key={`badge-${mode}-${flipCount}`}
                    aria-hidden="true"
                    initial={
                      !prefersReducedMotion && flipCount > 0
                        ? { scale: 1.28, rotate: -14 }
                        : false
                    }
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 18 }}
                    className="hidden sm:inline-flex items-center gap-1.5 absolute z-30 bottom-[28%] -right-7 px-2.5 py-1 rounded-full bg-surface/95 backdrop-blur-md border border-border text-[10px] font-mono font-bold text-foreground/85 shadow-md group-hover:border-foreground/60 transition-colors"
                  >
                    <RefreshCw className="w-2.5 h-2.5 group-hover:rotate-180 transition-transform duration-500" />
                    <span>{mode === "code" ? "01/DEV" : "02/EDIT"}</span>
                  </motion.span>
                </motion.button>
              </motion.div>

              {/* LAYER 3.5: Hairline Outline Weave of "Kelvin" across Portrait */}
              <motion.div
                aria-hidden="true"
                style={{ x: backTypeX, y: backTypeY }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.28 }}
                className="pointer-events-none absolute top-[5%] sm:top-[6%] inset-x-0 flex justify-center z-[25]"
              >
                <motion.span
                  key={`kelvin-outline-${flipCount}`}
                  initial={
                    !prefersReducedMotion && flipCount > 0
                      ? { x: recoilDir * 28, skewX: recoilDir * -6 }
                      : false
                  }
                  animate={{ x: 0, skewX: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="font-heading font-extrabold text-transparent tracking-[-0.055em] leading-[0.84] opacity-25"
                  style={{
                    fontSize: "clamp(4.6rem, 10.5vw, 9.6rem)",
                    WebkitTextStroke: "1.5px var(--foreground)",
                  }}
                >
                  Kelvin
                </motion.span>
              </motion.div>

              {/* LAYER 4 (Front): Sweeping Sculpted Serif "Marcello." with opposite kinetic counter-recoil */}
              <motion.div
                aria-hidden="true"
                style={{ x: frontSerifX, y: frontSerifY }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
                className="pointer-events-none relative z-30 -mt-9 sm:-mt-12 lg:-mt-14 text-center"
              >
                <motion.span
                  key={`marcello-recoil-${flipCount}`}
                  initial={
                    !prefersReducedMotion && flipCount > 0
                      ? { x: recoilDir * -30, scale: 1.05 }
                      : false
                  }
                  animate={{ x: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 250, damping: 19 }}
                  className="font-serif-display italic font-normal text-foreground hero-serif-knockout tracking-[-0.025em] leading-[0.86] block"
                  style={{ fontSize: "clamp(3.9rem, 8.8vw, 8.2rem)" }}
                >
                  Marcello
                  <span style={{ color: "var(--hero-pop)" }}>.</span>
                </motion.span>
              </motion.div>
            </div>
          </div>

          {/* ── RIGHT WING (Desktop): Interactive Selected Drop Showcase Deck ── */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
            className="hidden lg:flex lg:col-span-3 flex-col justify-between gap-5 pl-4 xl:pl-6 border-l border-border/60 py-2"
          >
            {/* Header row + cycle button */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full transition-colors duration-300"
                  style={{ backgroundColor: "var(--hero-pop)" }}
                />
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-foreground/65">
                  {mode === "code" ? "Selected Drop" : "Studio Cut"}
                </span>
              </div>
              <button
                type="button"
                onClick={cycleDrop}
                data-cursor="NEXT DROP"
                aria-label="Show next featured work"
                className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-foreground/55 hover:text-foreground px-2 py-1 rounded-full border border-border bg-surface/80 hover:border-foreground/40 transition-colors cursor-pointer"
              >
                <span>
                  {String((dropIndex % drops.length) + 1).padStart(2, "0")}/
                  {String(drops.length).padStart(2, "0")}
                </span>
                <RefreshCw className="w-2.5 h-2.5" />
              </button>
            </div>

            {/* Physical Stacked Showcase Card */}
            <div className="relative group">
              {/* Subtle stacked card peeking behind */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl border border-border/80 bg-surface-elevated/70 translate-x-2 translate-y-2 rotate-[1.8deg] transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5 group-hover:rotate-[2.5deg]"
              />

              <div className="relative rounded-2xl border border-foreground/15 bg-surface overflow-hidden shadow-md transition-transform duration-300 group-hover:-translate-y-0.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${mode}-${activeDrop.id}`}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.97 }}
                    transition={{ duration: 0.26, ease: EASE }}
                  >
                    <Link
                      href={activeDrop.href}
                      data-cursor={activeDrop.cta.toUpperCase()}
                      className="block"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={activeDrop.image}
                          alt={activeDrop.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#0A0A0B]/80 backdrop-blur-md border border-white/15 text-[9px] font-mono uppercase tracking-wider text-[#F4F4EF]">
                          {activeDrop.meta}
                        </span>
                      </div>

                      <div className="p-3.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono uppercase tracking-wider text-foreground/45 truncate">
                            {activeDrop.tag}
                          </p>
                          <p className="font-heading font-bold text-base text-foreground truncate mt-0.5">
                            {activeDrop.title}
                          </p>
                        </div>
                        <span
                          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ backgroundColor: "var(--hero-pop)", color: "#FAF9F5" }}
                        >
                          <ArrowUpRight className="w-4 h-4" strokeWidth={2.4} />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>

                {/* Interactive progress selector bars */}
                <div className="px-3.5 pb-3 flex items-center gap-1.5">
                  {drops.map((d, idx) => {
                    const selected = idx === dropIndex % drops.length;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDropIndex(idx)}
                        aria-label={`Preview ${d.title}`}
                        className="h-1 flex-1 rounded-full overflow-hidden bg-foreground/12 cursor-pointer"
                      >
                        <span
                          className="block h-full rounded-full transition-all duration-300"
                          style={{
                            width: selected ? "100%" : "0%",
                            backgroundColor: "var(--hero-pop)",
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Quiet availability footer note */}
            <div className="flex items-center justify-between pt-2 border-t border-border/60 text-[11px] font-mono text-foreground/55">
              <span>Q2–Q3 Open</span>
              <span className="text-foreground/80 font-semibold">Full-time · Freelance</span>
            </div>
          </motion.aside>
        </div>

        {/* ── BOTTOM EDITORIAL BAR: Manifesto + Scroll Cue + Action Dock ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
          className="w-full pt-5 border-t border-border/70 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-5"
        >
          {/* Left: concise role manifesto */}
          <div className="max-w-md text-center lg:text-left min-h-[48px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={mode}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="text-sm sm:text-[15px] text-foreground/70 leading-relaxed text-pretty"
              >
                {mode === "code" ? (
                  <>
                    Full-stack engineer crafting fast, resilient web apps with{" "}
                    <span className="font-semibold text-foreground">Next.js 16</span>, TypeScript, and{" "}
                    <span className="font-serif-display italic text-[1.15em] text-foreground">
                      purposeful AI
                    </span>
                    .
                  </>
                ) : (
                  <>
                    Video editor &amp; GFX designer at{" "}
                    <span className="font-semibold text-foreground">CSYMedia</span> — crafting reels,
                    motion graphics, posters, and{" "}
                    <span className="font-serif-display italic text-[1.15em] text-foreground">
                      visual stories
                    </span>
                    .
                  </>
                )}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Center (XL): Subtle interactive scroll cue */}
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            data-cursor="EXPLORE"
            aria-label="Scroll to About section"
            className="hidden xl:inline-flex flex-col items-center gap-1 text-[10px] font-mono uppercase tracking-[0.22em] text-foreground/45 hover:text-foreground transition-colors cursor-pointer pb-0.5"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>

          {/* Right: Action dock + social icon circles */}
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5">
            <Magnetic>
              <a
                href={mode === "code" ? "#projects" : "/creative"}
                data-cursor={mode === "code" ? "VIEW WORK" : "OPEN STUDIO"}
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent text-ink px-6 py-3 text-sm font-semibold tracking-tight hover:opacity-92 transition-all duration-200 shadow-sm"
              >
                <span>{mode === "code" ? "Explore Work" : "Watch Creative Reel"}</span>
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ backgroundColor: "var(--hero-pop)", color: "#FAF9F5" }}
                >
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
              </a>
            </Magnetic>

            <a
              href={mode === "code" ? "/CV-Developer.pdf" : "/CV-Video-Editor.pdf"}
              target="_blank"
              download={
                mode === "code"
                  ? "Kelvin_Marcello_Developer_CV.pdf"
                  : "Kelvin_Marcello_Editor_CV.pdf"
              }
              onClick={() =>
                emitStudioToast({
                  tag: mode === "code" ? "CV // DEV" : "CV // EDITOR",
                  message:
                    mode === "code"
                      ? "Downloading Full-Stack Developer CV (PDF)"
                      : "Downloading Video Editor & Motion GFX CV (PDF)",
                })
              }
              data-cursor={mode === "code" ? "DEV CV" : "EDITOR CV"}
              title={
                mode === "code"
                  ? "Download Kelvin Marcello — Full-Stack Developer CV (PDF)"
                  : "Download Kelvin Marcello — Video Editor & Motion Graphics CV (PDF)"
              }
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface/85 hover:border-foreground/45 px-4 py-3 text-xs font-mono font-semibold text-foreground transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CV</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-foreground/[0.08] text-foreground/75 group-hover:bg-accent group-hover:text-ink transition-colors">
                {mode === "code" ? "DEV" : "EDITOR"}
              </span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              data-cursor="COPY EMAIL"
              title="Copy email to clipboard"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/85 hover:border-foreground/45 px-4 py-3 text-xs font-mono font-medium text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Email</span>
                </>
              )}
            </button>

            <span className="hidden sm:block w-px h-6 bg-border mx-0.5" aria-hidden="true" />

            <div className="flex items-center gap-1.5">
              {[
                {
                  href: "https://github.com/akirausethis",
                  label: "GitHub",
                  icon: <SiGithub className="w-3.5 h-3.5" />,
                  external: true,
                },
                {
                  href: "https://linkedin.com/in/kelvinmarcello",
                  label: "LinkedIn",
                  external: true,
                  icon: (
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                },
                {
                  href: "mailto:akirabusinessinq@gmail.com",
                  label: "Email inquiries",
                  icon: <Mail className="w-3.5 h-3.5" />,
                  external: false,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  aria-label={s.label}
                  title={s.label}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-surface/85 border border-border text-foreground/70 hover:bg-accent hover:text-ink hover:border-accent transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── MOBILE COMPACT SHOWCASE STRIP (< lg) ── */}
        <div className="lg:hidden mt-3 w-full rounded-2xl border border-border bg-surface/90 p-2.5 flex items-center gap-3">
          <Link
            href={activeDrop.href}
            className="w-16 h-12 rounded-xl overflow-hidden bg-surface-elevated shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeDrop.image}
              alt={activeDrop.title}
              className="w-full h-full object-cover"
            />
          </Link>
          <Link href={activeDrop.href} className="min-w-0 flex-1">
            <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-foreground/45 truncate">
              {mode === "code" ? "Selected Drop" : "Studio Cut"} · {activeDrop.tag}
            </p>
            <p className="font-heading font-bold text-sm text-foreground truncate">
              {activeDrop.title}
            </p>
          </Link>
          <button
            type="button"
            onClick={cycleDrop}
            aria-label="Next featured work"
            className="w-8 h-8 rounded-full border border-border bg-background/70 flex items-center justify-center text-foreground/65 shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <Link
            href={activeDrop.href}
            aria-label={`Open ${activeDrop.title}`}
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
            style={{ backgroundColor: "var(--hero-pop)", color: "#FAF9F5" }}
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
