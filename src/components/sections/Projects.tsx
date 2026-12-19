"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Filter, X } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { projectsData } from "@/data/projects";
import DisclaimerModal from "@/components/ui/DisclaimerModal";
import TiltCard from "@/components/ui/TiltCard";
import { emitStudioToast } from "@/components/providers/ModeProvider";

export default function Projects() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRepo, setSelectedRepo] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  // Listen to filter-tech event triggered from CommandPalette or Skills section
  useEffect(() => {
    const handleFilter = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setSelectedTech(customEvent.detail);
      }
    };
    window.addEventListener("filter-tech", handleFilter as EventListener);
    return () => window.removeEventListener("filter-tech", handleFilter as EventListener);
  }, []);

  const handleSourceCodeClick = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedRepo(url);
    setModalOpen(true);
  };

  const handleConfirmRedirect = () => {
    if (selectedRepo) window.open(selectedRepo, "_blank");
  };

  const toggleTech = (tech: string | null) => {
    setSelectedTech(tech);
    if (tech) {
      emitStudioToast({
        tag: "FILTER // PROJECTS",
        message: `Filtered projects built with ${tech}`,
      });
    }
  };

  const displayedProjects = useMemo(() => {
    if (!selectedTech) return projectsData;
    return projectsData.filter((p) => {
      const allTech = [
        ...(p.technologies.frontend ?? []),
        ...(p.technologies.backend ?? []),
        ...(p.technologies.database ?? []),
        ...(p.technologies.apis ?? []),
      ];
      return allTech.some((t) => t.toLowerCase() === selectedTech.toLowerCase());
    });
  }, [selectedTech]);

  const hero = displayedProjects[0] || projectsData[0];
  const rest = displayedProjects.slice(1);

  const featuredTechs = [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
    "Firebase",
  ];

  return (
    <section id="projects" className="py-28 md:py-32 w-full bg-background border-t border-border">
      <DisclaimerModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirmRedirect}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* ── Section header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="zz-tag mb-6">04 // Selected Work</span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading font-medium tracking-tight text-foreground leading-[1.05]">
              Featured<br />
              <span className="text-foreground/25">Projects</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-base text-foreground/55 font-light max-w-xs md:text-right"
          >
            {projectsData.length} shipped case studies — click any build to inspect architecture and outcomes.
          </motion.p>
        </div>

        {/* ── Technology Filter Bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-2 mb-12 p-3 sm:p-4 zz-chamfer-sm border border-border bg-surface/60"
        >
          <span className="text-[11px] font-mono uppercase tracking-widest text-foreground/45 mr-1.5 flex items-center gap-1.5 pl-1">
            <Filter className="w-3.5 h-3.5 text-accent" />
            <span>Filter Tech:</span>
          </span>

          <button
            type="button"
            onClick={() => toggleTech(null)}
            className={`px-3.5 py-1.5 zz-chamfer-sm text-xs font-mono uppercase tracking-wider transition-all cursor-pointer border ${
              selectedTech === null
                ? "bg-accent text-ink border-accent font-bold shadow-[3px_3px_0_var(--accent-2)]"
                : "border-border text-foreground/60 hover:text-foreground hover:border-foreground/40 bg-background"
            }`}
          >
            All ({projectsData.length})
          </button>

          {featuredTechs.map((tech) => {
            const count = projectsData.filter((p) => {
              const allTech = [
                ...(p.technologies.frontend ?? []),
                ...(p.technologies.backend ?? []),
                ...(p.technologies.database ?? []),
              ];
              return allTech.some((t) => t.toLowerCase() === tech.toLowerCase());
            }).length;

            if (count === 0) return null;
            const isSelected = selectedTech?.toLowerCase() === tech.toLowerCase();

            return (
              <button
                type="button"
                key={tech}
                onClick={() => toggleTech(isSelected ? null : tech)}
                className={`px-3 py-1.5 zz-chamfer-sm text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border ${
                  isSelected
                    ? "bg-accent text-ink border-accent font-bold shadow-[3px_3px_0_var(--accent-2)]"
                    : "border-border text-foreground/60 hover:text-foreground hover:border-foreground/40 bg-background"
                }`}
              >
                <span>{tech}</span>
                <span className={`text-[10px] ${isSelected ? "text-ink/70" : "text-foreground/35"}`}>
                  [{count}]
                </span>
              </button>
            );
          })}

          {selectedTech && (
            <button
              type="button"
              onClick={() => toggleTech(null)}
              className="ml-auto flex items-center gap-1 text-xs text-accent hover:underline font-mono uppercase tracking-wider px-2 py-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </motion.div>

        {/* ── Active Filter Feedback Notice ── */}
        <AnimatePresence>
          {selectedTech && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mb-8 flex items-center justify-between px-4 py-2.5 zz-chamfer-sm bg-accent/10 border border-accent/30 text-xs font-mono text-foreground/85"
            >
              <span>
                Showing <strong className="text-accent">{displayedProjects.length}</strong>{" "}
                {displayedProjects.length === 1 ? "project" : "projects"} built with{" "}
                <strong className="text-accent">{selectedTech}</strong>
              </span>
              <button
                type="button"
                onClick={() => toggleTech(null)}
                className="text-foreground/60 hover:text-accent underline uppercase tracking-wider cursor-pointer"
              >
                Show all
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── HERO card (first project, full-width) ── */}
        <motion.div
          key={hero.slug}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="group mb-14"
        >
          <div>
            <Link href={`/work/${hero.slug}`} className="block" data-cursor="CASE STUDY">
              <TiltCard>
                <div
                  className="relative w-full overflow-hidden zz-chamfer border border-foreground/15 bg-surface shadow-[8px_8px_0_rgba(0,0,0,0.45)] group-hover:border-accent/60 transition-colors duration-300"
                  style={{ aspectRatio: "16/8" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hero.images[0] || "/placeholder.jpg"}
                    alt={hero.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25' viewBox='0 0 800 400'%3E%3Crect fill='%23131315' width='800' height='400'/%3E%3C/svg%3E`;
                    }}
                  />
                  {/* Hover & focus overlay */}
                  <div className="zz-hover-reveal absolute inset-0 bg-ink/55 backdrop-blur-[2px] flex items-center justify-center">
                    <span className="zz-btn px-7 py-3 text-sm font-heading">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  {/* Top-left file stamp */}
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 z-10">
                    <span className="zz-tag">FILE // 01</span>
                    {hero.links.demo && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-ink/85 border border-foreground/20 text-[10px] font-mono uppercase tracking-wider text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent zz-blink" />
                        LIVE
                      </span>
                    )}
                  </div>
                </div>
              </TiltCard>
            </Link>

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mt-7">
              <Link href={`/work/${hero.slug}`} className="block flex-1">
                <p className="text-xs font-mono tracking-[0.18em] text-accent/70 uppercase mb-2">
                  {hero.category} · {hero.year} · {hero.role}
                </p>
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-foreground tracking-tight group-hover:text-accent transition-colors">
                  {hero.title}
                </h3>
                <p className="text-foreground/65 font-light text-base sm:text-lg mt-3 max-w-2xl leading-relaxed">
                  {hero.shortDescription}
                </p>
              </Link>
              <div className="flex items-center gap-2.5 md:pt-7 shrink-0">
                {hero.links.demo && (
                  <a
                    href={hero.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    data-cursor="LIVE DEMO"
                    className="zz-btn font-heading text-xs px-5 py-2.5 relative z-10"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {hero.links.github && (
                  <button
                    type="button"
                    onClick={(e) => handleSourceCodeClick(e, hero.links.github as string)}
                    data-cursor="SOURCE"
                    className="p-3 zz-chamfer-sm border border-foreground/20 bg-surface hover:bg-accent hover:text-ink hover:border-accent transition-colors relative z-10 cursor-pointer"
                    title="View Source Code"
                    aria-label={`View ${hero.title} source code`}
                  >
                    <SiGithub className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 mt-5 relative z-10">
              {[...(hero.technologies.frontend ?? []), ...(hero.technologies.backend ?? [])].map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleTech(selectedTech?.toLowerCase() === t.toLowerCase() ? null : t);
                  }}
                  className={`text-[11px] font-mono uppercase tracking-wider px-3 py-1 border transition-all cursor-pointer ${
                    selectedTech?.toLowerCase() === t.toLowerCase()
                      ? "bg-accent text-ink border-accent font-bold"
                      : "border-border text-foreground/60 hover:border-accent/60 hover:text-accent bg-surface/60"
                  }`}
                  title={`Filter projects by ${t}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Divider ── */}
        {rest.length > 0 && <div className="border-t border-border mb-14" />}

        {/* ── Grid: remaining projects ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {rest.map((project, i) => {
            const index = i + 1;
            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: (i % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col ${i % 2 !== 0 ? "md:mt-16" : ""}`}
              >
                <div>
                  <Link href={`/work/${project.slug}`} className="block" data-cursor="CASE STUDY">
                    <TiltCard>
                      <div
                        className="relative w-full overflow-hidden zz-chamfer border border-foreground/15 bg-surface mb-6 shadow-[6px_6px_0_rgba(0,0,0,0.4)] group-hover:border-accent/60 transition-colors duration-300"
                        style={{ aspectRatio: "4/3" }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.images[0] || "/placeholder.jpg"}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25' viewBox='0 0 800 600'%3E%3Crect fill='%23131315' width='800' height='600'/%3E%3C/svg%3E`;
                          }}
                        />
                        <div className="zz-hover-reveal absolute inset-0 bg-ink/55 backdrop-blur-[2px] flex items-center justify-center">
                          <span className="zz-btn px-5 py-2.5 text-xs font-heading">
                            <span>Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                          <span className="zz-tag">{String(index + 1).padStart(2, "0")}</span>
                          {project.links.demo && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-ink/85 border border-foreground/20 text-[9px] font-mono uppercase tracking-wider text-foreground">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent zz-blink" />
                              LIVE
                            </span>
                          )}
                        </div>
                      </div>
                    </TiltCard>
                  </Link>

                  {/* Meta row */}
                  <div className="flex items-start justify-between gap-4">
                    <Link href={`/work/${project.slug}`} className="block flex-1 min-w-0">
                      <p className="text-[11px] font-mono tracking-[0.18em] text-foreground/45 uppercase mb-1.5">
                        {project.category} · {project.year}
                      </p>
                      <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground tracking-tight group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-foreground/60 font-light text-sm mt-2 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </Link>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          data-cursor="LIVE DEMO"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 zz-chamfer-sm bg-accent text-ink text-xs font-mono font-bold uppercase hover:brightness-110 transition-all relative z-10"
                          title="View Live Demo"
                        >
                          <span>Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {project.links.github && (
                        <button
                          type="button"
                          onClick={(e) => handleSourceCodeClick(e, project.links.github as string)}
                          data-cursor="SOURCE"
                          className="p-2.5 zz-chamfer-sm border border-border hover:bg-accent hover:text-ink hover:border-accent transition-colors relative z-10 cursor-pointer"
                          title="View Source Code"
                          aria-label={`View ${project.title} source code`}
                        >
                          <SiGithub className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-border/60">
                    {[...(project.technologies.frontend ?? []), ...(project.technologies.backend ?? [])].map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleTech(selectedTech?.toLowerCase() === t.toLowerCase() ? null : t);
                        }}
                        className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 border transition-all cursor-pointer ${
                          selectedTech?.toLowerCase() === t.toLowerCase()
                            ? "bg-accent text-ink border-accent font-bold"
                            : "border-border text-foreground/55 hover:border-accent/60 hover:text-accent bg-surface/50"
                        }`}
                        title={`Filter projects by ${t}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
