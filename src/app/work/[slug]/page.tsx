import { getProjectBySlug, projectsData } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import SourceCodeButton from "@/components/ui/SourceCodeButton";

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Kelvin Marcello`,
      description: project.shortDescription,
      images: project.images?.[0] ? [{ url: project.images[0], width: 1200, height: 630 }] : [{ url: "/og-image.jpg" }],
    },
  };
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const prevProject = projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <article className="min-h-screen bg-background text-foreground pb-28 font-sans selection:bg-accent selection:text-ink">
      
      {/* Back Button */}
      <div className="w-full pt-32 lg:pt-40 pb-8">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <Link href="/#projects" className="group inline-flex items-center space-x-3 text-[15px] font-medium text-foreground/70 hover:text-foreground transition-colors duration-200">
            <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
            <span>Back to Index</span>
          </Link>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-8 lg:pt-12">
        
        {/* 01 Overview */}
        <header className="mb-24 lg:mb-32 relative">
          <p className="text-[11px] md:text-xs font-semibold tracking-[0.2em] text-foreground/50 uppercase mb-8">
            01 — Overview
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-[100px] font-heading font-bold tracking-tight mb-12 leading-[0.95]">
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 font-light leading-relaxed mb-16 max-w-3xl">
            {project.shortDescription}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-border">
            <div className="p-6 md:p-8 border-r border-b border-border flex flex-col justify-between min-h-[140px]">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-foreground/40 mb-4">Role</p>
              <p className="text-lg font-medium tracking-tight">{project.role}</p>
            </div>
            <div className="p-6 md:p-8 border-r border-b border-border flex flex-col justify-between min-h-[140px]">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-foreground/40 mb-4">Timeline</p>
              <p className="text-lg font-medium tracking-tight">{project.year}</p>
            </div>
            <div className="p-6 md:p-8 border-r border-b border-border flex flex-col justify-between min-h-[140px]">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-foreground/40 mb-4">Type</p>
              <p className="text-lg font-medium tracking-tight">{project.category}</p>
            </div>
            <div className="p-6 md:p-8 border-r border-b border-border flex flex-col justify-between min-h-[140px]">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-foreground/40 mb-4">Links</p>
              <div className="flex flex-wrap items-center gap-2">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-foreground text-background text-xs font-semibold hover:bg-foreground/85 transition-all shadow-sm"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.links.github ? (
                  <SourceCodeButton url={project.links.github} />
                ) : !project.links.demo && (
                  <span className="text-lg font-medium text-foreground/40 tracking-tight">N/A</span>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Project Visual */}
        <div className="mb-32 lg:mb-48 w-full flex justify-center bg-foreground/5 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.images[0]} alt={project.title} className="w-full h-auto object-contain" />
        </div>

        {/* 02 The Context */}
        <section className="mb-32 lg:mb-48 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-4">
            <h2 className="text-[11px] md:text-xs font-semibold tracking-[0.2em] text-foreground/50 uppercase sticky top-32">
              02 — The Context
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-16">
            <div>
              <h3 className="text-3xl md:text-4xl font-heading font-medium tracking-tight mb-6">The Problem</h3>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light">{project.problem}</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-heading font-medium tracking-tight mb-6">The Solution</h3>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light">{project.solution}</p>
            </div>
          </div>
        </section>

        {/* 03 Technical */}
        <section className="mb-32 lg:mb-48 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-4">
            <h2 className="text-[11px] md:text-xs font-semibold tracking-[0.2em] text-foreground/50 uppercase sticky top-32">
              03 — Technical
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-16">
            {project.architecture && (
              <div>
                <h3 className="text-3xl md:text-4xl font-heading font-medium tracking-tight mb-6">Architecture</h3>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light">{project.architecture}</p>
              </div>
            )}
            
            <div>
              <h3 className="text-3xl md:text-4xl font-heading font-medium tracking-tight mb-10">Technologies Used</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-l border-border">
                {Object.entries(project.technologies).map(([category, techs]) => {
                  if (!techs || techs.length === 0) return null;
                  return (
                    <div key={category} className="p-8 border-r border-b border-border flex flex-col justify-between">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-foreground/40 mb-8">{category}</h4>
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {techs.map((tech) => (
                          <span key={tech} className="text-xl font-heading font-medium tracking-tight">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 04 Execution */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-4">
            <h2 className="text-[11px] md:text-xs font-semibold tracking-[0.2em] text-foreground/50 uppercase sticky top-32">
              04 — Execution
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-16">
            <div>
              <h3 className="text-3xl md:text-4xl font-heading font-medium tracking-tight mb-6">Challenges</h3>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light">{project.challenges}</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-heading font-medium tracking-tight mb-6">Results & Impact</h3>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light">{project.results}</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-heading font-medium tracking-tight mb-6">Key Insights</h3>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light">{project.insights}</p>
            </div>
          </div>
        </section>

        {/* ── Next / Previous Case Study Navigation ── */}
        <nav
          aria-label="Case study pagination"
          className="mt-28 pt-12 border-t border-border grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <Link
            href={`/work/${prevProject.slug}`}
            data-cursor="PREV"
            className="group p-6 sm:p-8 zz-chamfer border border-border bg-surface/60 hover:border-accent hover:shadow-[6px_6px_0_var(--accent-2)] transition-all flex flex-col justify-between gap-4"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-foreground/45 group-hover:text-accent transition-colors">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Previous Case Study</span>
            </span>
            <div>
              <p className="font-heading text-2xl sm:text-3xl font-bold text-foreground group-hover:text-accent transition-colors">
                {prevProject.title}
              </p>
              <p className="text-xs font-mono text-foreground/45 mt-1 uppercase tracking-wider">
                {prevProject.category} · {prevProject.year}
              </p>
            </div>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            data-cursor="NEXT"
            className="group p-6 sm:p-8 zz-chamfer border border-border bg-surface/60 hover:border-accent hover:shadow-[6px_6px_0_var(--accent-2)] transition-all flex flex-col justify-between gap-4 md:items-end md:text-right"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-foreground/45 group-hover:text-accent transition-colors">
              <span>Next Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div>
              <p className="font-heading text-2xl sm:text-3xl font-bold text-foreground group-hover:text-accent transition-colors">
                {nextProject.title}
              </p>
              <p className="text-xs font-mono text-foreground/45 mt-1 uppercase tracking-wider">
                {nextProject.category} · {nextProject.year}
              </p>
            </div>
          </Link>
        </nav>

      </div>
    </article>
  );
}
