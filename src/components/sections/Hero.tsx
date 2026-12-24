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
  Mail,
  Palette,
  Pause,
  Play,
} from "lucide-react";
import { SiGithub, SiNextdotjs, SiReact, SiTypescript } from "@icons-pack/react-simple-icons";
import Magnetic from "@/components/ui/Magnetic";
import { emitStudioToast, useMode } from "@/components/providers/ModeProvider";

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
  const [tapePaused, setTapePaused] = useState(false);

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
    emitStudioToast({
      tag: "COPIED // EMAIL",
      message: "akirabusinessinq@gmail.com copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2400);
  };

  const activeMarquee = mode === "code" ? codeStack : creativeStack;

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="spotlight-section relative w-full min-h-[100dvh] pt-24 md:pt-28 pb-10 overflow-hidden flex flex-col justify-between"
    >
      {/* ── Background layers ── */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        {/* Halftone burst top-left */}
        <div className="absolute -top-10 -left-10 w-[55vw] h-[55vh] text-foreground/[0.09] zz-halftone-fade" />
        {/* Diagonal speed lines */}
        <div className="absolute inset-0 opacity-[0.035] zz-hazard-thin text-foreground" />
        {/* Giant outlined watermark */}
        <div
          className="absolute -bottom-6 left-0 right-0 text-center font-heading font-black italic uppercase leading-none whitespace-nowrap zz-outline opacity-[0.06]"
          style={{ fontSize: "clamp(8rem, 22vw, 24rem)" }}
        >
          {mode === "code" ? "BUILD//SHIP" : "CUT//RENDER"}
        </div>
        {/* Accent glow */}
        <div
          className="absolute inset-0 transition-[background] duration-700"
          style={{ background: "radial-gradient(circle 650px at 72% 40%, var(--hero-glow), transparent 70%)" }}
        />
      </div>

      {/* ── Main Container ── */}
      <div className="relative z-10 w-full max-w-[1520px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 flex-1 flex flex-col justify-between">

        {/* ── Top HUD Bar ── */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="relative w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-4 py-3 border-b-2 border-foreground/10 mb-6 sm:mb-8"
        >
          {/* Hazard edge under the HUD */}
          <div className="absolute -bottom-[2px] left-0 w-24 h-[2px] bg-accent" />

          <div className="flex items-center justify-between w-full sm:w-auto sm:flex-none gap-3">
            <div className="zz-chamfer-sm flex items-center gap-2.5 px-3 py-1.5 bg-surface border border-foreground/10">
              <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-widest text-accent-2">
                <span className="w-2 h-2 rounded-full bg-accent-2 zz-blink" />
                REC
              </span>
              <span className="w-px h-3 bg-foreground/15" />
              <Clock className="w-3.5 h-3.5 text-foreground/50" />
              <span className="font-mono text-[11px] font-semibold tracking-wider text-foreground/85 tabular-nums">
                {surabayaTime || "10:48:00 PM"}
              </span>
              <span className="text-[9px] font-mono font-bold uppercase text-ink px-1.5 py-0.5 bg-accent hidden lg:inline">
                WIB
              </span>
            </div>
            <div className="flex sm:hidden items-center gap-1.5 zz-chamfer-sm border border-foreground/20 bg-surface px-2.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 zz-blink" />
              Available
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 z-10 -skew-x-12 flex items-center p-1 bg-surface border-2 border-foreground/15">
            {([
              { key: "code", label: "Software Engineer", Icon: Code2 },
              { key: "creative", label: "Editor", Icon: Film },
            ] as const).map(({ key, label, Icon }) => (
              <button
                key={key}
                type="button"
                aria-pressed={mode === key}
                onClick={() => setMode(key)}
                className={`relative flex items-center justify-center gap-2 w-[140px] sm:w-[160px] py-1.5 text-[11px] font-heading font-extrabold uppercase tracking-wider transition-colors duration-150 cursor-pointer ${
                  mode === key ? "!text-ink" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {mode === key && (
                  <motion.div layoutId="hero-mode-pill" className="absolute inset-0 bg-accent" transition={{ type: "spring", stiffness: 550, damping: 38 }} />
                )}
                <span className="relative z-10 skew-x-12 flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate text-[13px]">{label}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="hidden sm:flex ml-auto items-center gap-2 zz-chamfer-sm border border-foreground/20 bg-surface px-3 py-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-foreground">
            <span className="w-2 h-2 rounded-full bg-emerald-500 zz-blink" />
            Available for Work
          </div>
        </motion.div>

        {/* ── Two Column Hero Body ── */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto">

          {/* ── LEFT COLUMN ── */}
          <motion.div
            style={{ y: yContent }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left justify-center order-2 lg:order-1"
          >
            {/* Identity tags */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="flex flex-col sm:flex-row items-center gap-2.5 mb-4"
            >
              <span className="zz-tag -rotate-2">File // 01 — vinworkspace</span>
              <span className="text-[11px] font-mono text-foreground/45 uppercase tracking-[0.2em] hidden sm:inline">
                {mode === "code" ? "Full Stack & Web Architecture" : "Video Editor & GFX @ CSYMedia"}
              </span>
            </motion.div>

            {/* Name */}
            <div className="mb-6 select-none">
              <h1 className="font-heading text-[78px] sm:text-[120px] md:text-[140px] lg:text-[150px] xl:text-[176px] font-black text-foreground !leading-[0.82] tracking-[-0.025em]">
                <motion.span
                  initial={{ opacity: 0, x: -60, skewX: -12 }}
                  animate={{ opacity: 1, x: 0, skewX: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease }}
                  className="block zz-glitch"
                >
                  Kel<span className="-ml-[0.09em]">vin</span>
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: 60, skewX: 12 }}
                  animate={{ opacity: 1, x: 0, skewX: 0 }}
                  transition={{ duration: 0.7, delay: 0.25, ease }}
                  className="relative block"
                >
                  {/* Offset accent shadow copy */}
                  <span aria-hidden className="absolute left-[6px] top-[6px] text-accent-2 select-none">Marcello</span>
                  <span className="relative zz-outline">Marcello</span>
                  <span className="relative text-accent-2">.</span>
                </motion.span>
              </h1>
            </div>

            {/* Tagline */}
            <div className="min-h-[96px] mb-7 max-w-[560px] lg:border-l-4 lg:border-accent lg:pl-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, x: -14, filter: "blur(4px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: 14, filter: "blur(4px)" }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="space-y-3"
                >
                  {mode === "code" ? (
                    <p className="text-base sm:text-lg md:text-xl text-foreground/80 leading-relaxed">
                      Software Engineer architecting high-performance web applications with{" "}
                      <span className="font-bold text-ink bg-accent px-1.5 -skew-x-6 inline-block">Next.js 16</span>
                      , TypeScript, and intelligent AI integrations.
                    </p>
                  ) : (
                    <p className="text-base sm:text-lg md:text-xl text-foreground/80 leading-relaxed">
                      Video Editor & GFX Designer at{" "}
                      <span className="font-bold text-ink bg-accent px-1.5 -skew-x-6 inline-block">CSYMedia</span>
                      . Creating dynamic motion graphics, commercial edits, posters, and Instagram feeds with Premiere, After Effects, Photoshop, and mobile suites.
                    </p>
                  )}
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-[11px] font-mono uppercase tracking-widest text-foreground/50">
                    {(mode === "code"
                      ? ["Scalable Systems", "Fluid Micro-Interactions", "Modern DX"]
                      : ["Motion Graphics", "GFX & Poster Design", "Video Editing & Feeds"]
                    ).map((t) => (
                      <span key={t} className="flex items-center gap-1.5">
                        <span className="text-accent">▸</span>
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="flex flex-col sm:flex-row items-center gap-4 mb-7 w-full max-w-[480px] sm:max-w-none"
            >
              <Magnetic>
                <span className="zz-btn-shadow w-full sm:w-auto">
                <a
                  href={mode === "code" ? "#projects" : "/creative"}
                  data-cursor={mode === "code" ? "VIEW WORK" : "OPEN STUDIO"}
                  className="zz-btn group text-[15px] sm:text-[17px] font-heading px-9 py-4 w-full sm:w-auto"
                >
                  <span>{mode === "code" ? "Explore Engineering" : "Watch Creative Reel"}</span>
                  <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" strokeWidth={2.5} />
                </a>
                </span>
              </Magnetic>

              <div className="flex items-center justify-center gap-3">
                <a
                  href={mode === "code" ? "/CV-Developer.pdf" : "/CV-Video-Editor.pdf"}
                  target="_blank"
                  download={mode === "code" ? "Kelvin_Marcello_Developer_CV.pdf" : "Kelvin_Marcello_Editor_CV.pdf"}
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
                  title={mode === "code" ? "Download Kelvin Marcello - Full-Stack Developer CV (PDF)" : "Download Kelvin Marcello - Video Editor & Motion Graphics CV (PDF)"}
                  className="zz-btn-ghost zz-chamfer-sm group text-[12px] font-mono px-5 py-3.5 text-foreground"
                >
                  <Download className="w-4 h-4" />
                  <span>CV</span>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 bg-foreground/10 group-hover:bg-accent group-hover:text-ink transition-colors">
                    {mode === "code" ? "DEV" : "EDITOR"}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY EMAIL"
                  className="zz-btn-ghost zz-chamfer-sm text-[12px] font-mono px-5 py-3.5 text-foreground/80 cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" />
                      <span className="text-accent">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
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
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[11px] font-mono uppercase tracking-wider"
            >
              <div className="flex items-center gap-1.5 text-foreground/50 px-3 py-1.5 border border-dashed border-foreground/20">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                <span>Surabaya, ID</span>
              </div>
              {[
                { href: "https://github.com/akirausethis", label: "GitHub", icon: <SiGithub className="w-3.5 h-3.5" />, external: true },
                {
                  href: "https://linkedin.com/in/kelvinmarcello",
                  label: "LinkedIn",
                  external: true,
                  icon: (
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                },
                { href: "mailto:akirabusinessinq@gmail.com", label: "Inquiries", icon: <Mail className="w-3.5 h-3.5" />, external: false },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  aria-label={s.label}
                  className="zz-chamfer-sm flex items-center gap-1.5 px-3 py-1.5 bg-surface border border-foreground/10 text-foreground/70 hover:bg-accent hover:text-ink hover:border-accent transition-colors duration-200"
                >
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN: Poster portrait ── */}
          <div className="lg:col-span-5 relative flex items-center justify-center order-1 lg:order-2">
            <motion.div
              style={{ y: yPortrait }}
              className="relative w-full max-w-[440px] lg:max-w-[500px] flex items-center justify-center"
            >
              {/* Outline echo slab */}
              <motion.svg
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.25, ease }}
                className="absolute w-[88%] h-[86%] translate-x-5 translate-y-4 pointer-events-none"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <polygon points="22,0 100,0 78,100 0,100" fill="none" stroke="currentColor" strokeWidth="0.5" vectorEffect="non-scaling-stroke" className="text-foreground/30" />
              </motion.svg>

              {/* Acid slab */}
              <motion.div
                initial={{ opacity: 0, x: -40, skewX: -8 }}
                animate={{ opacity: 1, x: 0, skewX: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease }}
                className="absolute w-[88%] h-[86%] bg-accent overflow-hidden transition-colors duration-500"
                style={{ clipPath: "polygon(22% 0, 100% 0, 78% 100%, 0 100%)" }}
              >
                <div className="absolute inset-0 text-ink/40 zz-halftone-fade" />
                <div
                  className="absolute -right-2 top-1/2 -translate-y-1/2 font-heading font-black italic uppercase leading-none text-transparent [-webkit-text-stroke:2px_var(--ink)] opacity-25"
                  style={{ fontSize: "clamp(7rem, 16vw, 13rem)" }}
                >
                  KM
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-5 opacity-90" style={{ backgroundImage: "repeating-linear-gradient(-45deg, var(--ink) 0 8px, transparent 8px 16px)" }} />
              </motion.div>

              {/* Portrait */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease }}
                className="relative z-10 w-[240px] h-[340px] sm:w-[310px] sm:h-[430px] md:w-[350px] md:h-[480px] lg:w-[400px] lg:h-[550px] flex items-end justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/hero-portrait.png"
                  alt="Kelvin Marcello"
                  className="w-full h-full object-contain object-bottom pointer-events-none select-none contrast-[1.08] zz-portrait-shadow"
                  style={{
                    maskImage: "linear-gradient(to bottom, black 70%, transparent 99%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 99%)",
                  }}
                />
              </motion.div>

              {/* Viewfinder corners */}
              {[
                "top-0 left-2 border-t-[3px] border-l-[3px]",
                "top-0 right-2 border-t-[3px] border-r-[3px]",
                "bottom-2 left-2 border-b-[3px] border-l-[3px]",
                "bottom-2 right-2 border-b-[3px] border-r-[3px]",
              ].map((c) => (
                <span key={c} className={`absolute z-20 w-6 h-6 border-foreground/70 pointer-events-none ${c}`} />
              ))}

              {/* Sticker: profile ID */}
              <motion.div
                initial={{ opacity: 0, scale: 1.4, rotate: -14 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.7 }}
                className="absolute z-30 top-6 -left-2 sm:-left-6 bg-foreground text-background px-3 py-1.5 font-heading font-black italic uppercase text-sm sm:text-base tracking-wide shadow-[4px_4px_0_var(--accent-2)]"
              >
                Profile // KM-01
              </motion.div>

              {/* Floating stack icons */}
              {[
                { pos: "top-[14%] -right-1 sm:right-0", delay: 0, code: <SiReact className="w-4 h-4" />, creative: <Palette className="w-4 h-4" /> },
                { pos: "top-[38%] -right-3 sm:-right-5", delay: 0.6, code: <SiNextdotjs className="w-4 h-4" />, creative: <Sparkles className="w-4 h-4" /> },
                { pos: "top-[62%] -right-1 sm:right-0", delay: 1.2, code: <SiTypescript className="w-4 h-4" />, creative: <Film className="w-4 h-4" /> },
              ].map((it, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: it.delay }}
                  className={`absolute z-30 ${it.pos} w-10 h-10 zz-chamfer-sm bg-surface border border-foreground/15 flex items-center justify-center text-accent`}
                >
                  {mode === "code" ? it.code : it.creative}
                </motion.div>
              ))}

              {/* Info cards */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.75, ease }}
                className="hidden md:flex absolute z-30 bottom-24 -left-10 lg:-left-16 items-center gap-3 p-3 pr-5 bg-surface/95 backdrop-blur border-l-4 border-accent zz-chamfer-tr zz-shadow-soft"
              >
                <div className="w-9 h-9 bg-accent text-ink flex items-center justify-center">
                  {mode === "code" ? <Code2 className="w-4 h-4" strokeWidth={2.5} /> : <Film className="w-4 h-4" strokeWidth={2.5} />}
                </div>
                <div>
                  <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-foreground/45 font-bold">{mode === "code" ? "Primary Focus" : "Creative Role"}</p>
                  <p className="font-heading font-extrabold italic uppercase text-[15px] text-foreground leading-tight">{mode === "code" ? "Full Stack & Next.js 16" : "Video Editor & GFX"}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.85, ease }}
                className="hidden md:flex absolute z-30 -bottom-2 right-0 lg:-right-6 items-center gap-3 p-3 pr-5 bg-foreground text-background zz-chamfer-tr shadow-[6px_6px_0_var(--accent-2)]"
              >
                <Sparkles className="w-5 h-5" strokeWidth={2.5} />
                <div>
                  <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-background/60 font-bold leading-none">Impact // Q2-Q3 Open</p>
                  <p className="font-heading font-black italic uppercase text-lg leading-tight mt-0.5">{mode === "code" ? "15+ Shipped Builds" : "50+ Videos & GFX"}</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Hazard-tape Marquee ── */}
      <motion.div style={{ opacity: fadeOut }} className="relative z-10 mt-10 -mx-[5%] w-[110%] -rotate-[1.5deg]">
        <div className="h-2 zz-hazard" />
        <div className="flex items-stretch bg-accent text-ink overflow-hidden transition-colors duration-500">
          <div className="shrink-0 flex items-center gap-2.5 bg-ink text-accent pl-[6%] pr-4 py-3 font-mono text-[11px] font-bold tracking-[0.25em] uppercase">
            <span className="w-2 h-2 bg-accent zz-blink" />
            <span>{mode === "code" ? "Tech Radar" : "Creative Arsenal"}</span>
            <button
              type="button"
              onClick={() => setTapePaused((p) => !p)}
              aria-label={tapePaused ? "Play skill ticker" : "Pause skill ticker"}
              title={tapePaused ? "Resume marquee" : "Pause marquee"}
              className="ml-1 p-1 border border-accent/30 hover:bg-accent hover:text-ink transition-colors cursor-pointer"
            >
              {tapePaused ? <Play className="w-3 h-3 fill-current" /> : <Pause className="w-3 h-3" />}
            </button>
          </div>
          <div className="flex-1 overflow-hidden group">
            <div
              className="flex animate-tape whitespace-nowrap py-3 group-hover:[animation-play-state:paused]"
              style={tapePaused ? { animationPlayState: "paused" } : undefined}
            >
              {[...activeMarquee, ...activeMarquee].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-5 mx-5 font-heading font-black italic uppercase text-lg sm:text-xl tracking-wide">
                  {item}
                  <span className="text-ink/40 text-sm">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="h-2 zz-hazard" />
      </motion.div>
    </section>
  );
}
