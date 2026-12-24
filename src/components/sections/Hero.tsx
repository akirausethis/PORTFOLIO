"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import {
  ArrowUpRight,
  Download,
  Copy,
  Check,
  Code2,
  Film,
  Mail,
} from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import Magnetic from "@/components/ui/Magnetic";
import { emitStudioToast, useMode } from "@/components/providers/ModeProvider";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { mode, setMode, toggleMode } = useMode();
  const [copied, setCopied] = useState(false);
  const [surabayaTime, setSurabayaTime] = useState<string>("");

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

  // Subtle multi-plane cursor parallax (fine pointers only, zero jitter)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.5 });

  const backTypeX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const backTypeY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const portalX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const portalY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const frontSerifX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const frontSerifY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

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

  const orbitText =
    mode === "code"
      ? "SOFTWARE ENGINEER  •  FULL-STACK  •  NEXT.JS 16  •  SURABAYA  •  "
      : "VIDEO EDITOR  •  MOTION GRAPHICS  •  GFX & POSTERS  •  CSYMEDIA  •  ";

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="spotlight-section relative w-full min-h-[100dvh] pt-24 sm:pt-28 pb-8 sm:pb-10 overflow-hidden flex flex-col justify-between"
    >
      {/* Single subtle studio ambient glow behind the chromatic portal */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none z-0 transition-[background] duration-700"
        style={{
          background:
            "radial-gradient(circle 520px at 50% 45%, color-mix(in oklab, var(--hero-pop) 12%, transparent), transparent 72%)",
        }}
      />

      {/* Semantic H1 for screen readers & SEO */}
      <h1 className="sr-only">
        Kelvin Marcello — {mode === "code" ? "Full-Stack Software Engineer" : "Video Editor & GFX Designer"}
      </h1>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 flex-1 flex flex-col justify-between gap-4">
        {/* ── Quiet Editorial Top Strip ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="relative w-full flex flex-col md:flex-row items-center justify-between gap-3 pt-1"
        >
          {/* Left: quiet availability status */}
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-foreground/65">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Available for work</span>
          </div>

          {/* Center: Clean upright persona toggle */}
          <div
            role="group"
            aria-label="Portfolio mode"
            className="md:absolute md:left-1/2 md:-translate-x-1/2 inline-flex items-center p-1 rounded-full bg-surface/90 backdrop-blur-md border border-border shadow-sm"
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

          {/* Right: quiet location & live time */}
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-foreground/55 tabular-nums">
            <span>Surabaya, ID</span>
            <span className="opacity-35">·</span>
            <span>{surabayaTime || "11:20 PM"}</span>
          </div>

          {/* Mobile compact status line */}
          <div className="flex md:hidden items-center gap-2 text-[11px] font-mono text-foreground/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Available for work</span>
            <span className="opacity-35">·</span>
            <span>Surabaya, ID</span>
          </div>
        </motion.div>

        {/* ── CENTERPIECE: Sculptural Depth-Layered Magazine Cover ── */}
        <div className="relative flex-1 flex flex-col items-center justify-center my-auto py-3 sm:py-4 select-none">
          <div className="relative w-full flex flex-col items-center justify-center">
            {/* LAYER 1 (Back): Giant Sculptural Grotesque "Kelvin" */}
            <motion.div
              aria-hidden="true"
              style={{ x: backTypeX, y: backTypeY }}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
              className="pointer-events-none absolute top-[6%] sm:top-[7%] lg:top-[8%] inset-x-0 flex justify-center z-0"
            >
              <span
                className="font-heading font-extrabold text-foreground tracking-[-0.055em] leading-[0.84]"
                style={{ fontSize: "clamp(4.8rem, 15.5vw, 13.75rem)" }}
              >
                Kelvin
              </span>
            </motion.div>

            {/* LAYER 2 + 3: Chromatic Pop Portal + Orbital Ring + 3D Pop-Out Portrait */}
            <div className="relative flex items-center justify-center mt-4 sm:mt-6">
              {/* Delicate Rotating Orbital Typography Ring */}
              <motion.div
                aria-hidden="true"
                style={{ x: portalX, y: portalY }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
                className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] lg:w-[435px] lg:h-[435px] z-[5] flex items-center justify-center"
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

              {/* Interactive Centerpiece Frame (click to flip Dev / Editor vibe) */}
              <button
                type="button"
                onClick={toggleMode}
                data-cursor={mode === "code" ? "FLIP → EDITOR" : "FLIP → DEV"}
                aria-label={`Switch portfolio mode to ${mode === "code" ? "Editor" : "Software Engineer"}`}
                className="group relative w-[235px] h-[305px] sm:w-[275px] sm:h-[360px] lg:w-[305px] lg:h-[395px] flex items-end justify-center cursor-pointer focus-visible:outline-offset-8"
              >
                {/* LAYER 2: Bold Chromatic Pop Portal (morphs circle ↔ cinema arch & Vermilion ↔ Cobalt) */}
                <motion.div
                  style={{ x: portalX, y: portalY }}
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
                  className={`absolute inset-x-0 bottom-0 h-[255px] sm:h-[300px] lg:h-[330px] z-10 overflow-hidden transition-[border-radius,background-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] ring-1 ring-inset ring-black/10 ${
                    mode === "code" ? "rounded-full" : "rounded-[38px]"
                  }`}
                  aria-hidden="true"
                >
                  <div
                    className="absolute inset-0 transition-colors duration-300"
                    style={{ backgroundColor: "var(--hero-pop)" }}
                  />
                  {/* Tactile studio gel highlight */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle at 28% 22%, rgba(255, 255, 255, 0.26) 0%, transparent 62%)",
                    }}
                  />
                </motion.div>

                {/* LAYER 3: 3D Pop-Out Cutout Portrait (head pops out top; bottom tucks cleanly into portal curve) */}
                <motion.div
                  style={{ x: portraitX, y: portraitY }}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
                  className={`relative z-20 w-full h-full overflow-hidden flex items-end justify-center transition-[border-radius] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mode === "code" ? "rounded-b-full" : "rounded-b-[38px]"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/hero-portrait.png"
                    alt="Kelvin Marcello"
                    className="w-[86%] h-[96%] object-contain object-bottom pointer-events-none contrast-[1.08] drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </motion.div>
              </button>
            </div>

            {/* LAYER 3.5: Subtle translucent outline echo of "Kelvin" weaving across portrait */}
            <motion.div
              aria-hidden="true"
              style={{ x: backTypeX, y: backTypeY }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="pointer-events-none absolute top-[6%] sm:top-[7%] lg:top-[8%] inset-x-0 flex justify-center z-[25]"
            >
              <span
                className="font-heading font-extrabold text-transparent tracking-[-0.055em] leading-[0.84] opacity-25"
                style={{
                  fontSize: "clamp(4.8rem, 15.5vw, 13.75rem)",
                  WebkitTextStroke: "1.5px var(--foreground)",
                }}
              >
                Kelvin
              </span>
            </motion.div>

            {/* LAYER 4 (Front): Sweeping Sculpted Editorial Serif "Marcello." */}
            <motion.div
              aria-hidden="true"
              style={{ x: frontSerifX, y: frontSerifY }}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.26, ease: EASE }}
              className="pointer-events-none relative z-30 -mt-10 sm:-mt-14 lg:-mt-16 text-center"
            >
              <span
                className="font-serif-display italic font-normal text-foreground hero-serif-knockout tracking-[-0.025em] leading-[0.86] block"
                style={{ fontSize: "clamp(4.1rem, 11.8vw, 10.25rem)" }}
              >
                Marcello
                <span style={{ color: "var(--hero-pop)" }}>.</span>
              </span>
            </motion.div>
          </div>
        </div>

        {/* ── Clean Bottom Editorial Bar: Bio Left, Actions Right ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: EASE }}
          className="w-full pt-5 sm:pt-6 border-t border-border/70 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6"
        >
          {/* Left: concise, high-craft role statement */}
          <div className="max-w-md text-center lg:text-left min-h-[52px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={mode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: "easeOut" }}
                className="text-sm sm:text-[15.5px] text-foreground/70 leading-relaxed text-pretty"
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

          {/* Right: uncluttered action dock + minimal social icons */}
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
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 hover:border-foreground/45 px-4 py-3 text-xs font-mono font-semibold text-foreground transition-colors"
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
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 hover:border-foreground/45 px-4 py-3 text-xs font-mono font-medium text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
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
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-surface/80 border border-border text-foreground/70 hover:bg-accent hover:text-ink hover:border-accent transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
