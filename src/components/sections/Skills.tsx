"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiFlutter,
  SiDart,
  SiKotlin,
  SiLaravel,
  SiTypescript,
  SiMysql,
  SiPostgresql,
  SiFirebase,
  SiGithub,
  SiVscodium,
  SiFigma,
  SiPrisma,
  SiNodedotjs,
} from "@icons-pack/react-simple-icons";
import {
  ArrowUpRight,
  Film,
  Sparkles,
  Palette,
  Camera,
  Video,
  Scissors,
  Wand2,
  Sliders,
  Music,
  Layers,
  PenTool,
  Smartphone,
  Pause,
  Play,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { emitStudioToast, useMode } from "@/components/providers/ModeProvider";

type Skill = {
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
  desc: string;
  category: string;
  level: "Expert" | "Proficient" | "Learning";
};

const codeSkills: Skill[] = [
  { name: "Next.js", Icon: SiNextdotjs, desc: "Full-stack React framework", category: "Frontend", level: "Expert" },
  { name: "React", Icon: SiReact, desc: "Component-based UI library", category: "Frontend", level: "Expert" },
  { name: "TypeScript", Icon: SiTypescript, desc: "Strongly typed JavaScript", category: "Frontend", level: "Expert" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, desc: "Utility-first styling system", category: "Frontend", level: "Expert" },
  { name: "HTML", Icon: SiHtml5, desc: "Semantic web markup", category: "Frontend", level: "Expert" },
  { name: "CSS", Icon: SiCss, desc: "Modern layout & motion", category: "Frontend", level: "Proficient" },
  { name: "Flutter", Icon: SiFlutter, desc: "Cross-platform mobile UI", category: "Frontend", level: "Proficient" },
  { name: "Dart", Icon: SiDart, desc: "Flutter application language", category: "Frontend", level: "Proficient" },
  { name: "Node.js", Icon: SiNodedotjs, desc: "Server-side JS runtime", category: "Backend", level: "Proficient" },
  { name: "Laravel", Icon: SiLaravel, desc: "PHP web application framework", category: "Backend", level: "Proficient" },
  { name: "Prisma", Icon: SiPrisma, desc: "Type-safe database ORM", category: "Backend", level: "Proficient" },
  { name: "Kotlin", Icon: SiKotlin, desc: "Modern Android development", category: "Backend", level: "Learning" },
  { name: "PostgreSQL", Icon: SiPostgresql, desc: "Production relational DB", category: "Database", level: "Proficient" },
  { name: "MySQL", Icon: SiMysql, desc: "Relational database engine", category: "Database", level: "Proficient" },
  { name: "Firebase", Icon: SiFirebase, desc: "Realtime BaaS & Auth", category: "Database", level: "Proficient" },
  { name: "GitHub", Icon: SiGithub, desc: "Version control & CI/CD", category: "Tools", level: "Expert" },
  { name: "Figma", Icon: SiFigma, desc: "UI/UX systems & prototyping", category: "Tools", level: "Expert" },
  { name: "VS Code", Icon: SiVscodium, desc: "Primary code workspace", category: "Tools", level: "Expert" },
];

const creativeSkills: Skill[] = [
  { name: "Premiere Pro", Icon: Film, desc: "Multi-track editing & grading", category: "Video & Motion", level: "Expert" },
  { name: "After Effects", Icon: Sparkles, desc: "Motion graphics & kinetic type", category: "Video & Motion", level: "Expert" },
  { name: "CapCut", Icon: Scissors, desc: "Fast-paced short-form & reels", category: "Mobile & Agile", level: "Expert" },
  { name: "Alight Motion", Icon: Wand2, desc: "Mobile keyframe & AMV motion", category: "Mobile & Agile", level: "Proficient" },
  { name: "Photoshop", Icon: Palette, desc: "GFX posters, thumbnails & art", category: "GFX & Design", level: "Expert" },
  { name: "Canva", Icon: Layers, desc: "IG feeds, carousels & decks", category: "GFX & Design", level: "Expert" },
  { name: "Pixellab", Icon: Smartphone, desc: "Mobile typography & GFX edits", category: "Mobile & Agile", level: "Proficient" },
  { name: "Lightroom", Icon: Sliders, desc: "Photo grading & tone presets", category: "GFX & Design", level: "Proficient" },
  { name: "Videography", Icon: Video, desc: "Event filming & framing", category: "Production", level: "Proficient" },
  { name: "Photography", Icon: Camera, desc: "Event & street documentation", category: "Production", level: "Proficient" },
  { name: "Script & Pacing", Icon: PenTool, desc: "Hooks, rhythm & storyboards", category: "Production", level: "Expert" },
  { name: "Sound & Sync", Icon: Music, desc: "Beat-synced cuts & SFX design", category: "Video & Motion", level: "Proficient" },
];

const LEVEL_BARS: Record<Skill["level"], number> = {
  Expert: 3,
  Proficient: 2,
  Learning: 1,
};

export default function Skills() {
  const { mode } = useMode();
  const router = useRouter();
  const [codeCategory, setCodeCategory] = useState<string>("All");
  const [creativeCategory, setCreativeCategory] = useState<string>("All");
  const [marqueePaused, setMarqueePaused] = useState(false);

  const skills = mode === "code" ? codeSkills : creativeSkills;
  const categories =
    mode === "code"
      ? ["All", "Frontend", "Backend", "Database", "Tools"]
      : ["All", "Video & Motion", "GFX & Design", "Mobile & Agile", "Production"];

  const activeCategory = mode === "code" ? codeCategory : creativeCategory;
  const setActiveCategory = mode === "code" ? setCodeCategory : setCreativeCategory;

  const filtered =
    activeCategory === "All" ? skills : skills.filter((s) => s.category === activeCategory);

  const marqueeTop = [...skills, ...skills, ...skills];
  const marqueeBottom = [...skills]
    .reverse()
    .concat([...skills].reverse())
    .concat([...skills].reverse());

  return (
    <section id="skills" className="relative py-28 md:py-32 w-full border-t border-border bg-background overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* ── Header ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 md:mb-16">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="zz-tag">
                07 // {mode === "code" ? "Skills & Tools" : "Creative Suite"}
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-medium tracking-tight text-foreground leading-[1.05]"
            >
              {mode === "code" ? (
                <>
                  Technical<br />
                  <span className="text-foreground/25">Arsenal</span>
                </>
              ) : (
                <>
                  Creative<br />
                  <span className="text-foreground/25">Toolkit</span>
                </>
              )}
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-end"
          >
            <p className="text-base sm:text-lg text-foreground/55 font-light leading-relaxed max-w-md">
              {mode === "code"
                ? "Technologies I use daily to architect, design, and ship production web & mobile applications. Click any linked skill to filter matching projects."
                : "Desktop powerhouses and nimble mobile suites I use to cut videos, animate motion graphics, and design GFX posters & social feeds."}
            </p>
          </motion.div>
        </div>

        {/* ── Category filter tabs ── */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            const count = cat === "All" ? skills.length : skills.filter((s) => s.category === cat).length;
            return (
              <button
                key={`${mode}-${cat}`}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 zz-chamfer-sm text-xs font-mono uppercase tracking-wider font-bold transition-all duration-200 border cursor-pointer ${
                  isSelected
                    ? "bg-accent text-ink border-accent shadow-[3px_3px_0_var(--accent-2)]"
                    : "bg-surface/60 text-foreground/60 border-border hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {cat}
                <span className={`ml-1.5 text-[10px] ${isSelected ? "text-ink/70" : "text-foreground/35"}`}>
                  [{count}]
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Skill grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${mode}-${activeCategory}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 mb-12"
          >
            {filtered.map((skill) => {
              const matchingProjects =
                mode === "code"
                  ? projectsData.filter((p) => {
                      const allTech = [
                        ...(p.technologies.frontend ?? []),
                        ...(p.technologies.backend ?? []),
                        ...(p.technologies.database ?? []),
                        ...(p.technologies.apis ?? []),
                      ];
                      return allTech.some((t) => t.toLowerCase() === skill.name.toLowerCase());
                    })
                  : [];

              const hasProjects = matchingProjects.length > 0;
              const isActionable = mode === "creative" || hasProjects;
              const filledBars = LEVEL_BARS[skill.level];

              return (
                <button
                  key={skill.name}
                  type="button"
                  data-cursor={
                    mode === "creative"
                      ? "OPEN STUDIO"
                      : hasProjects
                      ? `FILTER ${matchingProjects.length}P`
                      : undefined
                  }
                  onClick={() => {
                    if (mode === "creative") {
                      router.push("/creative");
                    } else if (hasProjects) {
                      window.dispatchEvent(new CustomEvent("filter-tech", { detail: skill.name }));
                      emitStudioToast({
                        tag: "FILTER // TECH",
                        message: `Showing ${matchingProjects.length} project${matchingProjects.length === 1 ? "" : "s"} using ${skill.name}`,
                      });
                      const el = document.getElementById("projects");
                      const lenis = (
                        window as unknown as {
                          __lenis?: { scrollTo: (t: HTMLElement) => void };
                        }
                      ).__lenis;
                      if (el) {
                        if (lenis) lenis.scrollTo(el);
                        else el.scrollIntoView({ behavior: "smooth" });
                      }
                    }
                  }}
                  className={`relative group flex flex-col items-start justify-between text-left p-4 sm:p-5 min-h-[150px] zz-chamfer-sm border border-border bg-surface hover:bg-surface-elevated hover:border-accent hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 ${
                    isActionable ? "cursor-pointer" : "cursor-default"
                  }`}
                  title={
                    mode === "creative"
                      ? `See ${skill.name} work in Creative Studio`
                      : hasProjects
                      ? `Click to filter ${matchingProjects.length} projects built with ${skill.name}`
                      : skill.desc
                  }
                >
                  {/* Top accent bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
                  />

                  {/* Top row: Icon + Project count or Arrow */}
                  <div className="w-full flex items-start justify-between gap-2 mb-4">
                    <div className="w-9 h-9 bg-foreground/[0.06] text-foreground/80 group-hover:bg-accent group-hover:text-ink flex items-center justify-center transition-colors duration-200">
                      <skill.Icon className="w-5 h-5" />
                    </div>
                    {hasProjects ? (
                      <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 bg-foreground/[0.06] text-foreground/60 group-hover:bg-accent group-hover:text-ink transition-colors flex items-center gap-0.5">
                        {matchingProjects.length}P
                        <ArrowUpRight className="w-2.5 h-2.5" />
                      </span>
                    ) : mode === "creative" ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-foreground/35 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    ) : null}
                  </div>

                  {/* Name & Desc */}
                  <div className="w-full">
                    <p className="font-heading font-bold text-base tracking-wide leading-tight text-foreground group-hover:text-accent transition-colors">
                      {skill.name}
                    </p>
                    <p className="text-[11px] text-foreground/55 group-hover:text-foreground/80 leading-snug mt-1 line-clamp-2 transition-colors">
                      {skill.desc}
                    </p>
                  </div>

                  {/* Proficiency bar */}
                  <div className="w-full flex items-center justify-between pt-3 mt-3 border-t border-border/50 group-hover:border-accent/30 transition-colors">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-foreground/45 group-hover:text-accent/90 transition-colors">
                      {skill.level}
                    </span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {[1, 2, 3].map((step) => (
                        <span
                          key={step}
                          className={`w-2.5 h-1 transition-colors ${
                            step <= filledBars
                              ? "bg-accent"
                              : "bg-foreground/15"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Marquee scrollers with Pause/Play control (WCAG 2.2.2) ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <div className="relative w-full flex flex-col gap-4 py-6 border border-border overflow-hidden bg-surface/50 zz-chamfer">
          <div className="flex items-center justify-between px-5 sm:px-6">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-foreground/45 font-bold">
              {mode === "code" ? "LIVE STACK FEED" : "LIVE CREATIVE TOOLS"}
            </span>
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-label={marqueePaused ? "Play skills marquee" : "Pause skills marquee"}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-border bg-background/80 hover:border-accent hover:text-accent text-[10px] font-mono uppercase tracking-wider text-foreground/60 transition-colors cursor-pointer"
            >
              {marqueePaused ? <Play className="w-3 h-3 fill-current" /> : <Pause className="w-3 h-3" />}
              <span>{marqueePaused ? "Play" : "Pause"}</span>
            </button>
          </div>

          <div className="relative">
            {/* Gradient fade edges */}
            <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            <div className="flex flex-col gap-4">
              {/* Row 1: left */}
              <div className="flex w-full overflow-hidden group">
                <div
                  className="flex w-max animate-marquee-left group-hover:[animation-play-state:paused] gap-4 px-4"
                  style={marqueePaused ? { animationPlayState: "paused" } : undefined}
                >
                  {marqueeTop.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 px-5 py-2.5 border border-border zz-chamfer-sm bg-background text-foreground shrink-0 hover:bg-accent hover:text-ink hover:border-accent transition-colors duration-200 cursor-default"
                    >
                      <skill.Icon className="w-4 h-4" />
                      <span className="text-sm font-heading font-bold tracking-wider whitespace-nowrap">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2: right */}
              <div className="flex w-full overflow-hidden group">
                <div
                  className="flex w-max animate-marquee-right group-hover:[animation-play-state:paused] gap-4 px-4"
                  style={marqueePaused ? { animationPlayState: "paused" } : undefined}
                >
                  {marqueeBottom.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 px-5 py-2.5 border border-border zz-chamfer-sm bg-background text-foreground shrink-0 hover:bg-accent hover:text-ink hover:border-accent transition-colors duration-200 cursor-default"
                    >
                      <skill.Icon className="w-4 h-4" />
                      <span className="text-sm font-heading font-bold tracking-wider whitespace-nowrap">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
