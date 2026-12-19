"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Code2,
  GraduationCap,
  Users,
  ChevronRight,
  MapPin,
  Calendar,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";

type ExperienceData = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: "Work" | "Community" | "Education";
  focusMode?: "code" | "creative";
  tags: string[];
  description: React.ReactNode;
  icon: LucideIcon;
  isCurrent?: boolean;
};

const experiences: ExperienceData[] = [
  {
    id: "csymedia",
    role: "Video Editor & Creative Specialist",
    company: "CSYMedia",
    period: "May 2025 – Present",
    location: "Indonesia",
    type: "Work",
    focusMode: "creative",
    isCurrent: true,
    tags: ["Video Editing", "Motion Graphics", "Meta & TikTok Ads", "After Effects", "Premiere Pro", "CapCut"],
    icon: Video,
    description: (
      <div className="space-y-6">
        <p className="text-base text-foreground/75 leading-relaxed font-light">
          Producing retention-focused short-form promotional videos, motion graphics, and commercial ads for Facebook Ads and TikTok. Combining crisp editorial pacing, visual effects, and modern AI-assisted ideation to match client briefs and drive measurable engagement.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              title: "Short-Form Ads & Reels Editing",
              detail: "Editing dynamic, hook-first promotional videos optimized for TikTok, Instagram Reels, and Meta placements.",
            },
            {
              title: "Motion Graphics & Visual Polish",
              detail: "Crafting kinetic typography, custom transitions, and frame-accurate audio/SFX sync in After Effects & Premiere.",
            },
            {
              title: "Client Briefs & Rapid Revisions",
              detail: "Adapting tone, visual hierarchy, and aspect ratios directly with clients across fast turnaround cycles.",
            },
            {
              title: "AI-Augmented Ideation & Workflow",
              detail: "Blending traditional editing craft with generative tools when needed for scripts, hooks, and fresh visual variations.",
            },
          ].map((item, j) => (
            <div
              key={j}
              className="flex gap-3 p-4 zz-chamfer-sm bg-foreground/[0.03] border border-border/60 hover:border-foreground/25 transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-accent/60 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground/95 mb-1">{item.title}</p>
                <p className="text-sm text-foreground/55 font-light leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "eterna",
    role: "Software Engineer Intern",
    company: "Eterna Indonesia",
    period: "June 2026 – Oct 2026",
    location: "Jakarta, Indonesia",
    type: "Work",
    focusMode: "code",
    isCurrent: false,
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Discord API", "CI/CD"],
    icon: Code2,
    description: (
      <div className="space-y-8">
        {[
          {
            category: "Applicant Tracking System & Recruitment Pipeline",
            items: [
              { title: "Candidate Review Pipeline", detail: "Expanded the recruitment funnel by building complex state-machine logic for candidate stages (Reviewed, CSM Test, Third Interview) and manual timeline-advancement controls." },
              { title: "Secure Video Proxy System", detail: "Developed a proxy video player to seamlessly stream Google Drive candidate introduction videos inside the portal without exposing raw URLs." },
              { title: "Candidate Detail UI Revamp", detail: "Collaborated with design team to rebuild the sticky action bar, implementing draft-saving, stage-advancement flows, and data-loss prevention modals." },
              { title: "ML Fallback Integration", detail: "Built resilience into the UI ensuring candidate profiles render flawlessly even when the external ML-scoring API times out or fails." },
            ],
          },
          {
            category: "Internal Ticketing System & Operations",
            items: [
              { title: "Admin Routing Dashboard", detail: "Built a full-scale admin panel (/admin/routing) for HR to dynamically manage escalation groups and assign internal managers." },
              { title: "Discord Webhook Notifications", detail: "Connected the portal to Discord webhooks for real-time ticket escalation with strict Snowflake ID validation and a fallback mechanism for unreachable users." },
              { title: "Ticket Satisfaction & File Uploads", detail: "Engineered the post-resolution feedback survey system and implemented secure file attachments for ticket chat threads." },
              { title: "Automated SLA Tracking", detail: "Updated background cron jobs (sweep ticks) that automatically track ticket SLAs and deadlines." },
            ],
          },
          {
            category: "Engineering Excellence & CI/CD",
            items: [
              { title: "Strict CI/CD Enforcement", detail: "Integrated strict TypeScript checking (tsc) into the CI pipeline, making type errors a hard blocking requirement for production deployments." },
              { title: "Performance & Stability Fixes", detail: "Diagnosed and resolved OOM deployment errors, React hydration bugs, and critical rules-of-hooks violations in data visualization charts." },
            ],
          },
        ].map((section, i) => (
          <div key={i}>
            <p className="text-[11px] font-mono tracking-[0.18em] uppercase font-bold text-accent/70 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-accent inline-block" />
              {section.category}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {section.items.map((item, j) => (
                <div
                  key={j}
                  className="flex gap-3 p-4 zz-chamfer-sm bg-foreground/[0.03] border border-border/60 hover:border-foreground/25 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 text-accent/60 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-foreground/95 mb-1">{item.title}</p>
                    <p className="text-sm text-foreground/55 font-light leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "gdg",
    role: "Publication, Design & Documentation Lead",
    company: "Google Developer Groups",
    period: "Nov 2024 – May 2025",
    location: "Surabaya, Indonesia",
    type: "Community",
    tags: ["Design", "Documentation", "Events", "Leadership"],
    icon: Users,
    description: (
      <p className="text-base text-foreground/70 leading-relaxed font-light">
        Led the Publication, Design, and Documentation (PDD) division, coordinating visual content, event photography, and promotional graphics for developer community programs and technical workshops. Participated in hands-on learning sessions covering Java, Kotlin, HTML, and modern software architecture.
      </p>
    ),
  },
  {
    id: "su",
    role: "Publication, Design & Documentation Lead & Staff",
    company: "Student Union Informatics (SU IMT)",
    period: "June 2024 – Aug 2025",
    location: "Surabaya, Indonesia",
    type: "Community",
    tags: ["GFX & Posters", "Video Recaps", "Visual Communication", "Team Leadership"],
    icon: Briefcase,
    description: (
      <p className="text-base text-foreground/70 leading-relaxed font-light">
        Captured event footage, edited after-movie documentation videos, and produced visual publication materials for Student Union work programs. Frequently served as division lead across major campus events (Hackfest, NPLC, Academic Odyssey), coordinating creative teams from brief to delivery.
      </p>
    ),
  },
  {
    id: "uc",
    role: "Informatics Multimedia & Technology",
    company: "Universitas Ciputra",
    period: "Aug 2023 – Expected 2027",
    location: "Surabaya, Indonesia",
    type: "Education",
    tags: ["Software Engineering", "Web Dev", "Mobile Dev", "Multimedia & Design"],
    icon: GraduationCap,
    description: (
      <p className="text-base text-foreground/70 leading-relaxed font-light">
        Pursuing a Bachelor of Informatics majoring in Informatics Multimedia &amp; Technology (IMT). Combining full-stack software engineering with hands-on visual production, motion design, and multimedia storytelling.
      </p>
    ),
  },
];

const typeColors: Record<ExperienceData["type"], string> = {
  Work: "bg-accent text-ink",
  Community: "bg-foreground/10 text-foreground/80 border border-foreground/15",
  Education: "bg-foreground/10 text-foreground/80 border border-foreground/15",
};

export default function Experience() {
  const { mode } = useMode();
  const [activeIndex, setActiveIndex] = useState<number>(mode === "code" ? 1 : 0);

  // Automatically highlight the most relevant role when switching between Developer and Editor modes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveIndex(mode === "code" ? 1 : 0);
  }, [mode]);

  const active = experiences[activeIndex];

  return (
    <section id="experience" className="relative py-28 md:py-32 w-full border-t border-border overflow-hidden bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-20">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="zz-tag">05 // Professional Record</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-medium tracking-tight text-foreground leading-[1.05]"
            >
              Where I&apos;ve<br />
              <span className="text-foreground/25">been &amp; built.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex items-end"
          >
            <p className="text-lg text-foreground/55 font-light leading-relaxed max-w-xl">
              {mode === "code"
                ? "A track record spanning production software engineering, creative agency delivery, and technical community leadership."
                : "From commercial short-form editing at CSYMedia to leading PDD creative teams across campus-wide tech festivals."}
            </p>
          </motion.div>
        </div>

        {/* Main Content: Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Selector List */}
          <div role="tablist" aria-label="Experience timeline" className="lg:col-span-4 flex flex-col gap-2.5">
            {experiences.map((exp, index) => {
              const isActive = activeIndex === index;
              const Icon = exp.icon;
              return (
                <motion.button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveIndex(index)}
                  data-cursor="INSPECT"
                  className={`group relative w-full text-left p-4 sm:p-5 zz-chamfer-sm border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-accent text-ink border-accent shadow-[5px_5px_0_var(--accent-2)] -translate-x-0.5 -translate-y-0.5"
                      : "bg-surface/60 text-foreground border-border hover:border-foreground/30 hover:bg-surface"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-10 h-10 zz-chamfer-sm flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive ? "bg-ink text-accent" : "bg-foreground/[0.06] border border-border text-foreground/60"
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className={`font-heading font-bold text-lg tracking-wide truncate ${isActive ? "text-ink" : "text-foreground"}`}>
                          {exp.company}
                        </p>
                        {exp.isCurrent && (
                          <span
                            className={`inline-flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 font-extrabold tracking-widest uppercase shrink-0 ${
                              isActive ? "bg-ink text-accent" : "bg-accent text-ink"
                            }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current zz-blink" />
                            NOW
                          </span>
                        )}
                      </div>
                      <p className={`text-xs sm:text-sm truncate font-medium ${isActive ? "text-ink/80" : "text-foreground/60"}`}>
                        {exp.role}
                      </p>
                      <p className={`text-[11px] mt-1 font-mono ${isActive ? "text-ink/65" : "text-foreground/35"}`}>
                        {exp.period}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Detail Panel */}
          <div className="lg:col-span-8 lg:pl-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="zz-chamfer border border-foreground/15 bg-surface/75 p-6 sm:p-8 lg:p-10 shadow-[8px_8px_0_rgba(0,0,0,0.45)]"
              >
                {/* Panel Header */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-7 pb-7 border-b border-border">
                  <div className="flex items-start gap-4">
                    {(() => {
                      const Icon = active.icon;
                      return (
                        <div className="w-14 h-14 zz-chamfer-sm bg-accent text-ink flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6" strokeWidth={1.8} />
                        </div>
                      );
                    })()}
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 font-extrabold tracking-widest ${typeColors[active.type]}`}>
                          {active.type}
                        </span>
                        {active.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 border border-accent/40 text-accent font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent zz-blink inline-block" />
                            Active Role
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground tracking-tight">
                        {active.company}
                      </h3>
                      <p className="text-foreground/65 font-medium mt-0.5">{active.role}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-xs font-mono text-foreground/55 shrink-0">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      {active.period}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      {active.location}
                    </span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {active.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 border border-foreground/15 bg-foreground/[0.03] text-foreground/70 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <div>{active.description}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
