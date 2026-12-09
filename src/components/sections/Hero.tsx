"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import {
  ArrowUpRight,
  MapPin,
  Download,
  Copy,
  Check,
  Clock,
  Sparkles,
  Code2,
  Film,
  Video,
  Mail,
  Palette,
} from "lucide-react";
import { SiGithub, SiNextdotjs, SiReact, SiTypescript } from "@icons-pack/react-simple-icons";
import Magnetic from "@/components/ui/Magnetic";
import { useMode } from "@/components/providers/ModeProvider";
import dynamic from "next/dynamic";

// WebGL scene is client-only and code-split so it never blocks first paint.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const codeStack = [
  "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4",
  "Framer Motion", "Node.js", "Prisma ORM", "AI Vector Systems",
];

const creativeStack = [
  "Motion Graphics",
  "After Effects",
  "Premiere Pro",
  "Photoshop & GFX",
  "Poster & Feeds IG",
  "CapCut & Mobile Edit",
  "Alight Motion",
  "Canva & Pixellab",
  "Video Editing",
  "Visual Storytelling",
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { mode, setMode } = useMode();
  const [copied, setCopied] = useState(false);
  const [surabayaTime, setSurabayaTime] = useState<string>("");

  // Live Surabaya clock
  useEffect(() => {
    const updateTime = () => {
      setSurabayaTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
        }).format(new Date())
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const yPortrait = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
    },
    []
  );

  const copyEmail = () => {
    navigator.clipboard.writeText("akirabusinessinq@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const activeMarquee = mode === "code" ? codeStack : creativeStack;

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="spotlight-section relative w-full min-h-[100dvh] pt-24 md:pt-28 pb-8 overflow-hidden flex flex-col justify-between"
    >
      {/* ── Background Grid (Desktop only) ── */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute left-[6%] top-0 bottom-0 w-px bg-foreground/[0.035] hidden lg:block" />
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-foreground/[0.035] hidden lg:block" />
        <div className="absolute right-[6%] top-0 bottom-0 w-px bg-foreground/[0.035] hidden lg:block" />
        <div className="absolute left-0 right-0 top-[20%] h-px bg-foreground/[0.03] hidden lg:block" />
        <div className="absolute left-0 right-0 top-[82%] h-px bg-foreground/[0.03] hidden lg:block" />
        <div className="hero-crosshair left-[6%] top-[20%] -translate-x-1/2 -translate-y-1/2 hidden lg:block" />
        <div className="hero-crosshair left-1/2 top-[20%] -translate-x-1/2 -translate-y-1/2 hidden lg:block" />
        <div className="hero-crosshair right-[6%] top-[20%] translate-x-1/2 -translate-y-1/2 hidden lg:block" />
        <div className="hero-crosshair left-[6%] top-[82%] -translate-x-1/2 -translate-y-1/2 hidden lg:block" />
        <div className="hero-crosshair left-1/2 top-[82%] -translate-x-1/2 -translate-y-1/2 hidden lg:block" />
        <div className="hero-crosshair right-[6%] top-[82%] translate-x-1/2 -translate-y-1/2 hidden lg:block" />
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              mode === "code"
                ? "radial-gradient(circle 700px at 70% 35%, rgba(37, 99, 235, 0.04), transparent 75%)"
                : "radial-gradient(circle 700px at 70% 35%, rgba(249, 115, 22, 0.05), transparent 75%)",
          }}
        />
      </div>

      {/* ── Main Container ── */}
      <div className="relative z-10 w-full max-w-[1520px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 flex-1 flex flex-col justify-between">

        {/* ── Top HUD Bar ── */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-4 py-3 border-b border-foreground/[0.07] mb-6 sm:mb-8"
        >
          {/* Row 1 on mobile: Clock + Available */}
          <div className="flex items-center justify-between w-full sm:w-auto sm:flex-none gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-foreground/[0.03] border border-foreground/[0.08]">
              <Clock className="w-3.5 h-3.5 text-foreground/50 animate-pulse" />
              <span className="font-mono text-[11px] font-medium tracking-wider text-foreground/75">
                {surabayaTime || "10:48 PM"}
              </span>
              <span className="text-[9px] font-mono font-semibold uppercase text-foreground/35 px-1.5 py-0.5 rounded bg-foreground/[0.05] hidden sm:inline">
                WIB
              </span>
            </div>
            {/* Available pill (visible on all sizes, right-aligned on mobile row) */}
            <div className="flex sm:hidden items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available</span>
            </div>
          </div>

          {/* Mode Switcher: Centered */}
          <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 flex items-center p-1 bg-foreground/[0.04] border border-foreground/[0.08] rounded-full z-10">
            <button
              onClick={() => setMode("code")}
              className={`relative flex items-center justify-center gap-2 w-[140px] sm:w-[156px] py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                mode === "code" ? "text-background" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {mode === "code" && (
                <motion.div layoutId="hero-mode-pill" className="absolute inset-0 bg-foreground rounded-full shadow-sm" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <Code2 className="relative z-10 w-3.5 h-3.5 shrink-0" />
              <span className="relative z-10 truncate">Software Engineer</span>
            </button>
            <button
              onClick={() => setMode("creative")}
              className={`relative flex items-center justify-center gap-2 w-[140px] sm:w-[156px] py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                mode === "creative" ? "text-background" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {mode === "creative" && (
                <motion.div layoutId="hero-mode-pill" className="absolute inset-0 bg-foreground rounded-full shadow-sm" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <Film className="relative z-10 w-3.5 h-3.5 shrink-0" />
              <span className="relative z-10 truncate">Editor</span>
            </button>
          </div>

          {/* Right: Available (desktop only) */}
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-600 font-medium ml-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Work</span>
          </div>
        </motion.div>

        {/* ── Two Column Hero Body ── */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center my-auto">

          {/* ── LEFT COLUMN: Typography, Identity & Actions ── */}
          <motion.div
            style={{ y: yContent }}
            className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left justify-center order-2 lg:order-1"
          >
            {/* Identity Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-2 mb-5 sm:mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-foreground/[0.04] border border-foreground/[0.08] text-[11px] font-mono tracking-widest uppercase text-foreground/70">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground/50" />
                <span>vinworkspace // 01</span>
              </span>
              <span className="text-[11px] font-mono text-foreground/40 uppercase tracking-widest hidden sm:inline">
                {mode === "code" ? "Full Stack & Web Architecture" : "Video Editor & GFX Designer @ CSYMedia"}
              </span>
            </motion.div>

            {/* Main Name */}
            <div className="mb-5 sm:mb-6 select-none">
              <h1 className="font-heading text-[52px] sm:text-[76px] md:text-[92px] lg:text-[100px] xl:text-[112px] font-extrabold tracking-tight text-foreground leading-[0.92]">
                <motion.span
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  Kelvin
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-foreground/90"
                >
                  Marcello
                  <span className="text-foreground/30 font-normal">.</span>
                </motion.span>
              </h1>
            </div>

            {/* Dynamic Tagline */}
            <div className="min-h-[80px] sm:min-h-[84px] mb-6 sm:mb-8 max-w-[520px]">
              <AnimatePresence mode="wait">
                {mode === "code" ? (
                  <motion.div key="code-tagline" initial={{ opacity: 0, y: 10, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(4px)" }} transition={{ duration: 0.35, ease: "easeOut" }} className="space-y-2">
                    <p className="text-base sm:text-lg md:text-xl text-foreground/80 font-normal leading-relaxed">
                      Software Engineer architecting high-performance web applications with{" "}
                      <span className="font-semibold text-foreground underline decoration-foreground/20 underline-offset-4">Next.js 16</span>
                      , TypeScript, and intelligent AI integrations.
                    </p>
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-xs font-mono text-foreground/45">
                      <span>• Scalable Systems</span>
                      <span>• Fluid Micro-Interactions</span>
                      <span>• Modern DX</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="creative-tagline" initial={{ opacity: 0, y: 10, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(4px)" }} transition={{ duration: 0.35, ease: "easeOut" }} className="space-y-2">
                    <p className="text-base sm:text-lg md:text-xl text-foreground/80 font-normal leading-relaxed">
                      Video Editor & GFX Designer at{" "}
                      <span className="font-semibold text-foreground underline decoration-foreground/20 underline-offset-4">CSYMedia</span>
                      . Creating dynamic motion graphics, commercial edits, posters, and Instagram feeds with Premiere, After Effects, Photoshop, and mobile suites.
                    </p>
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-xs font-mono text-foreground/45">
                      <span>• Motion Graphics</span>
                      <span>• GFX & Poster Design</span>
                      <span>• Video Editing & Feeds</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="flex flex-col gap-4 mb-6 sm:mb-8 w-full max-w-[480px] lg:max-w-none"
            >
              {/* Primary CTA - full width on mobile */}
              <Magnetic>
                <a
                  href={mode === "code" ? "#projects" : "/creative"}
                  className="group relative inline-flex items-center justify-center gap-2.5 text-[14px] sm:text-[15px] font-semibold px-8 py-4 bg-foreground text-background rounded-full hover:bg-foreground/90 transition-all duration-300 shadow-md hover:shadow-lg w-full sm:w-auto"
                >
                  <span>{mode === "code" ? "Explore Engineering" : "Watch Creative Reel"}</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </Magnetic>

              {/* Secondary buttons row */}
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <Magnetic>
                  <a
                    href={mode === "code" ? "/CV-Developer.pdf" : "/CV-Video-Editor.pdf"}
                    target="_blank"
                    download={mode === "code" ? "Kelvin_Marcello_Developer_CV.pdf" : "Kelvin_Marcello_Editor_CV.pdf"}
                    title={mode === "code" ? "Download Kelvin Marcello - Full-Stack Developer CV (PDF)" : "Download Kelvin Marcello - Video Editor & Motion Graphics CV (PDF)"}
                    className="inline-flex items-center justify-center gap-2 text-[13px] sm:text-[14px] font-medium px-5 sm:px-7 py-3.5 border border-foreground/15 rounded-full hover:border-foreground/40 hover:bg-foreground/[0.04] transition-all duration-300 text-foreground group"
                  >
                    <Download className="w-4 h-4 text-foreground/60 group-hover:text-foreground transition-colors" />
                    <span>Download CV</span>
                    <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full bg-foreground/[0.06] text-foreground/70 group-hover:bg-foreground group-hover:text-background transition-all">
                      {mode === "code" ? "Dev" : "Editor"}
                    </span>
                  </a>
                </Magnetic>

                <button
                  onClick={copyEmail}
                  className="inline-flex items-center justify-center gap-2 text-[13px] font-mono px-5 py-3.5 rounded-full border border-foreground/[0.09] bg-foreground/[0.02] hover:bg-foreground/[0.06] text-foreground/70 hover:text-foreground transition-all duration-200"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-foreground/40" />
                      <span>Email</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Socials & Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-mono text-foreground/60"
            >
              <div className="flex items-center gap-1.5 text-foreground/50 px-3 py-1.5 rounded-full bg-foreground/[0.03] border border-foreground/[0.07]">
                <MapPin className="w-3.5 h-3.5 text-foreground/45" />
                <span>Surabaya, ID</span>
              </div>
              <a
                href="https://github.com/akirausethis"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-foreground/[0.03] hover:bg-foreground/[0.08] border border-foreground/[0.08] text-foreground/70 hover:text-foreground transition-all duration-200"
                aria-label="GitHub"
              >
                <SiGithub className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/kelvinmarcello"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-foreground/[0.03] hover:bg-foreground/[0.08] border border-foreground/[0.08] text-foreground/70 hover:text-foreground transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:akirabusinessinq@gmail.com"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-foreground/[0.03] hover:bg-foreground/[0.08] border border-foreground/[0.08] text-foreground/70 hover:text-foreground transition-all duration-200"
                aria-label="Inquiries"
              >
                <Mail className="w-3.5 h-3.5 text-foreground/60" />
                <span>Inquiries</span>
              </a>
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN: Portrait ── */}
          <div className="lg:col-span-6 relative flex items-center justify-center order-1 lg:order-2">
            <motion.div
              style={{ y: yPortrait }}
              className="relative w-full max-w-[480px] lg:max-w-[580px] flex items-center justify-center"
            >
              {/* 3D scene (behind the portrait) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -inset-12 sm:-inset-20 lg:-inset-24 z-0 pointer-events-none"
              >
                <HeroScene mode={mode} scroll={scrollYProgress} />
              </motion.div>

              {/* Orbit rings */}
              <div className="absolute w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] lg:w-[500px] lg:h-[500px] rounded-full border border-foreground/[0.06] pointer-events-none" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
                className="absolute w-[310px] h-[310px] sm:w-[440px] sm:h-[440px] md:w-[510px] md:h-[510px] lg:w-[560px] lg:h-[560px] rounded-full border border-dashed border-foreground/[0.08] pointer-events-none"
              >
                <div className="absolute top-[8%] left-[15%] w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-background border border-foreground/10 flex items-center justify-center shadow-sm">
                  {mode === "code" ? <SiReact className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-foreground/60" /> : <Palette className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-foreground/60" />}
                </div>
                <div className="absolute top-[18%] right-[10%] w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-background border border-foreground/10 flex items-center justify-center shadow-sm">
                  {mode === "code" ? <SiNextdotjs className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-foreground/60" /> : <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-foreground/60" />}
                </div>
                <div className="absolute bottom-[10%] left-[25%] w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-background border border-foreground/10 flex items-center justify-center shadow-sm">
                  {mode === "code" ? <SiTypescript className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-foreground/60" /> : <Film className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-foreground/60" />}
                </div>
              </motion.div>

              {/* Portrait */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-[220px] h-[310px] sm:w-[300px] sm:h-[420px] md:w-[360px] md:h-[480px] lg:w-[420px] lg:h-[560px] flex items-end justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/hero-portrait.png"
                  alt="Kelvin Marcello"
                  className="w-full h-full object-contain object-bottom pointer-events-none select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.06)]"
                  style={{
                    maskImage: "linear-gradient(to bottom, black 65%, transparent 98%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 98%)",
                  }}
                />
              </motion.div>

              {/* Bento cards (tablet & desktop only) */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="hidden md:flex absolute top-6 -left-4 lg:-left-8 items-center gap-3 p-3 px-4 rounded-2xl bg-background/80 backdrop-blur-xl border border-foreground/[0.09] shadow-[0_8px_30px_rgba(0,0,0,0.04)] z-20"
              >
                <div className="w-8 h-8 rounded-xl bg-foreground/[0.04] border border-foreground/[0.08] flex items-center justify-center">
                  {mode === "code" ? <Code2 className="w-4 h-4 text-foreground/70" /> : <Film className="w-4 h-4 text-foreground/70" />}
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-foreground/45 font-medium">{mode === "code" ? "Primary Focus" : "Creative Role"}</p>
                  <p className="text-xs font-semibold text-foreground tracking-tight">{mode === "code" ? "Full Stack & Next.js 16" : "Video Editor & GFX Designer"}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="hidden md:flex absolute bottom-8 -left-2 lg:-left-6 items-center gap-3.5 p-3.5 px-4 rounded-2xl bg-background/85 backdrop-blur-xl border border-foreground/[0.09] shadow-[0_12px_40px_rgba(0,0,0,0.05)] z-20"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-foreground tracking-tight">Available for Work</p>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-foreground/[0.05] text-foreground/50">Q2/Q3</span>
                  </div>
                  <p className="text-[11px] text-foreground/50 font-medium">Freelance • Contract • Full-time</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="hidden md:flex absolute top-16 -right-2 lg:-right-6 items-center gap-2.5 p-2.5 px-3.5 rounded-2xl bg-background/80 backdrop-blur-xl border border-foreground/[0.09] shadow-[0_8px_30px_rgba(0,0,0,0.04)] z-20"
              >
                <Sparkles className="w-3.5 h-3.5 text-foreground/50" />
                <div className="text-left">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-foreground/40 font-medium leading-none">Impact</p>
                  <p className="text-xs font-bold text-foreground tracking-tight leading-tight mt-0.5">{mode === "code" ? "15+ Shipped Builds" : "50+ Videos & GFX Made"}</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>

        {/* ── Bottom Marquee ── */}
        <motion.div
          style={{ opacity: fadeOut }}
          className="relative z-10 w-full pt-6 pb-2 border-t border-foreground/[0.07]"
        >
          <div className="flex items-center gap-4 overflow-hidden">
            <div className="flex items-center gap-2 shrink-0 pr-2">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground/30" />
              <span className="text-[10px] font-mono font-semibold tracking-widest uppercase text-foreground/40">
                {mode === "code" ? "Tech Radar" : "Creative Arsenal"}
              </span>
            </div>
            <div className="flex-1 overflow-hidden relative group">
              <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
              <div className="flex animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
                {[...activeMarquee, ...activeMarquee].map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2.5 mx-4 px-3 py-1 rounded-full bg-foreground/[0.02] border border-foreground/[0.05] text-[12px] font-mono text-foreground/60 transition-colors hover:text-foreground hover:bg-foreground/[0.06]">
                    <span className="w-1 h-1 rounded-full bg-foreground/25" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
