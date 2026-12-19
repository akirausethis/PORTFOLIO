"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Play, X, ExternalLink, ImageIcon, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import {
  creativeWorks,
  categoryLabels,
  type CreativeCategory,
  type CreativeWork,
} from "@/data/creative";
import clsx from "clsx";

type FilterTab = "all" | CreativeCategory;

const CATEGORIES: { id: FilterTab; label: string; dot: string; count: () => number }[] = [
  { id: "all",            label: "All Work",       dot: "bg-foreground",    count: () => creativeWorks.length },
  { id: "photography",    label: "Photography",    dot: "bg-neutral-300",       count: () => creativeWorks.filter(w => w.category === "photography").length },
  { id: "video-editing",  label: "Video Editing",  dot: "bg-neutral-300",     count: () => creativeWorks.filter(w => w.category === "video-editing").length },
  { id: "motion-editing", label: "Motion Editing", dot: "bg-neutral-300",   count: () => creativeWorks.filter(w => w.category === "motion-editing").length },
];

const SUB_FILTERS: Record<string, { id: string; label: string }[]> = {
  "video-editing": [
    { id: "all",   label: "All" },
    { id: "ads",   label: "ADS" },
    { id: "amv",   label: "AMV" },
    { id: "recap", label: "RECAP" },
  ],
  "motion-editing": [
    { id: "all",           label: "All" },
    { id: "gfx",           label: "GFX" },
    { id: "motion-design", label: "Motion Design" },
  ],
};

const CAT_DOT: Record<CreativeCategory, string> = {
  photography:      "bg-neutral-300",
  "video-editing":  "bg-neutral-300",
  "motion-editing": "bg-neutral-300",
};

const CAT_OVERLAY: Record<CreativeCategory, string> = {
  photography:      "from-neutral-600/30",
  "video-editing":  "from-neutral-600/30",
  "motion-editing": "from-neutral-600/30",
};

function getYoutubeId(link: string) {
  if (link.includes("youtube.com/shorts/")) {
    return link.split("youtube.com/shorts/")[1]?.split("?")[0] ?? "";
  }
  return link.split("youtu.be/")[1]?.split("?")[0] ?? "";
}

function GalleryCard({ work, index, onClick }: { work: CreativeWork; index: number; onClick: () => void }) {
  const isVideo = !!work.link;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.5), duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      data-cursor={isVideo ? "PLAY VIDEO" : "INSPECT"}
      className="group relative overflow-hidden zz-chamfer-sm bg-foreground/[0.04] border border-transparent hover:border-accent/50 w-full text-left transition-colors cursor-pointer"
    >
      {!isVideo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={work.image}
          alt={work.title}
          className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.04]"
          loading="lazy"
        />
      ) : (
        <div className={clsx("relative w-full overflow-hidden", work.aspect === "portrait" ? "aspect-[9/16]" : "aspect-video")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={work.image} alt={work.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-black/70">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
          </div>
        </div>
      )}

      {/* Hover overlay */}
      <div className={clsx(
        "zz-hover-reveal absolute inset-0 bg-gradient-to-t to-transparent pointer-events-none",
        `from-black/85 via-black/15 ${CAT_OVERLAY[work.category]}`
      )} />

      {/* Info */}
      <div className="zz-hover-reveal absolute bottom-0 left-0 right-0 p-3.5 pointer-events-none">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className={clsx("w-1.5 h-1.5 rounded-full shrink-0", CAT_DOT[work.category])} />
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/65">{categoryLabels[work.category]}</span>
        </div>
        <p className="font-semibold text-[14px] leading-snug text-white line-clamp-1">{work.title}</p>
        {work.tools && <p className="text-white/50 text-[11px] mt-0.5">{work.tools.join(" · ")}</p>}
      </div>

      {/* Year badge */}
      <div className="zz-hover-reveal absolute top-2.5 right-2.5 pointer-events-none">
        <span className="text-[10px] font-mono font-bold text-foreground bg-ink/85 border border-foreground/20 backdrop-blur-sm px-2 py-0.5">
          {work.year}
        </span>
      </div>
    </motion.button>
  );
}

export default function CreativePage() {
  const [activeTab, setActiveTab]       = useState<FilterTab>("all");
  const [activeSub, setActiveSub]       = useState("all");
  const [selectedWork, setSelectedWork] = useState<CreativeWork | null>(null);
  const [mobileOpen, setMobileOpen]     = useState(false);


  const filtered = useMemo(
    () =>
      creativeWorks.filter((w) => {
        if (activeTab !== "all" && w.category !== activeTab) return false;
        if (activeSub !== "all" && w.subcategory !== activeSub) return false;
        return true;
      }),
    [activeTab, activeSub]
  );

  const hasSubs  = activeTab !== "all" && !!SUB_FILTERS[activeTab];
  const subItems = hasSubs ? SUB_FILTERS[activeTab] : [];

  const selectedIndex = selectedWork ? filtered.findIndex((w) => w.id === selectedWork.id) : -1;

  const stepLightbox = useCallback(
    (delta: number) => {
      setSelectedWork((curr) => {
        if (!curr || filtered.length <= 1) return curr;
        const idx = filtered.findIndex((w) => w.id === curr.id);
        if (idx < 0) return curr;
        const next = (idx + delta + filtered.length) % filtered.length;
        return filtered[next];
      });
    },
    [filtered]
  );

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (selectedWork || mobileOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [selectedWork, mobileOpen]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSelectedWork(null); setMobileOpen(false); }
      if (selectedWork && e.key === "ArrowRight") stepLightbox(1);
      if (selectedWork && e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [selectedWork, stepLightbox]);

  // ── Filter Panel (shared between sidebar and mobile drawer) ─────────────────
  // A JSX element rather than a component defined in render, so React does not remount it.
  const filterPanel = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-foreground/8 border border-border/60 flex items-center justify-center">
            <SlidersHorizontal className="w-3.5 h-3.5 text-foreground/60" />
          </div>
          <span className="font-semibold text-[15px] tracking-tight">Filters</span>
        </div>
        {(activeTab !== "all" || activeSub !== "all") && (
          <button
            onClick={() => { setActiveTab("all"); setActiveSub("all"); }}
            className="text-[12px] text-foreground/40 hover:text-foreground transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-border/60 mb-5" />

      {/* Category section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-neutral-300 shrink-0" />
          <span className="text-[13px] font-semibold">Category</span>
        </div>
        <div className="space-y-0.5 ml-4">
          {CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => { setActiveTab(cat.id); setActiveSub("all"); }}
                className={clsx(
                  "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 text-left",
                  isActive
                    ? "bg-foreground text-background"
                    : "text-foreground/60 hover:bg-foreground/6 hover:text-foreground"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span className={clsx("w-1.5 h-1.5 rounded-full shrink-0 transition-opacity", cat.dot, isActive ? "opacity-0" : "opacity-80")} />
                  {cat.label}
                </div>
                <span className={clsx("text-[11px] font-mono tabular-nums", isActive ? "text-background/60" : "text-foreground/25")}>
                  {cat.count()}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-category section — animate in */}
      <AnimatePresence>
        {hasSubs && (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden mb-6"
          >
            <div className="h-px bg-border/60 mb-5" />
            <div className="flex items-center gap-2 mb-3">
              <span className={clsx("w-2 h-2 rounded-full shrink-0",
                activeTab === "video-editing" ? "bg-neutral-300" : "bg-neutral-300"
              )} />
              <span className="text-[13px] font-semibold">
                {activeTab === "video-editing" ? "Format" : "Style"}
              </span>
            </div>
            <div className="space-y-0.5 ml-4">
              {subItems.map((sub) => {
                const isActive = activeSub === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setActiveSub(sub.id)}
                    className={clsx(
                      "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 text-left",
                      isActive
                        ? "bg-foreground/10 text-foreground border border-border"
                        : "text-foreground/50 hover:bg-foreground/6 hover:text-foreground"
                    )}
                  >
                    <span className={clsx("w-1.5 h-1.5 rounded-full shrink-0 transition-opacity",
                      activeTab === "video-editing" ? "bg-neutral-300" : "bg-neutral-300",
                      isActive ? "opacity-100" : "opacity-0"
                    )} />
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer pushes button to bottom */}
      <div className="flex-1" />
      <div className="h-px bg-border/60 mb-4" />

      {/* Result count */}
      <div className="flex items-center justify-between px-1 mb-3">
        <span className="text-[12px] text-foreground/40">Showing</span>
        <span className="text-[12px] font-semibold tabular-nums">{filtered.length} pieces</span>
      </div>

      {/* Apply (close mobile drawer) */}
      <button
        onClick={() => setMobileOpen(false)}
        className="w-full flex items-center justify-center gap-2 bg-foreground text-background rounded-xl py-3.5 text-[14px] font-semibold transition-opacity hover:opacity-85 lg:hidden"
      >
        <SlidersHorizontal className="w-4 h-4" />
        Apply Filter
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── Header ── */}
      <div className="pt-32 lg:pt-40 pb-12 border-b border-border/40">
        <div className="max-w-[1480px] mx-auto px-6 md:px-12">
          <Link href="/" className="group inline-flex items-center gap-2.5 text-[13px] font-medium text-foreground/40 hover:text-foreground transition-colors mb-10">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-end">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-foreground/35 mb-5">Visual World</p>
              <h1 className="text-6xl md:text-8xl lg:text-[88px] font-heading font-bold tracking-tight leading-[0.9]">Creative<br />Works.</h1>
            </div>
            <div className="lg:col-span-7">
              <div className="border-l-2 border-border pl-8 space-y-4">
                <p className="text-[16px] text-foreground/60 font-light leading-relaxed">
                  Beyond engineering — years of documenting events, crafting visual identities, and telling stories through the lens as{" "}
                  <span className="text-foreground font-medium">Coordinator of PDD</span>.
                </p>
                <div className="flex items-center gap-8">
                  {[
                    { n: creativeWorks.filter(w => w.category === "video-editing").length,  label: "Videos"  },
                    { n: creativeWorks.filter(w => w.category === "motion-editing").length, label: "Motion"  },
                    { n: creativeWorks.filter(w => w.category === "photography").length,    label: "Photos"  },
                  ].map(({ n, label }) => (
                    <div key={label}>
                      <p className="text-3xl font-heading font-bold tracking-tight">{n}</p>
                      <p className="text-[11px] text-foreground/35 uppercase tracking-widest mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Photoshop", "After Effects", "Alight Motion", "CapCut", "Canva", "Pixellab", "Lightroom"].map((t) => (
                    <span key={t} className="text-[11px] font-mono bg-foreground/5 border border-border/60 rounded-full px-3 py-1 text-foreground/40">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Layout: Sidebar + Grid ── */}
      <div className="max-w-[1480px] mx-auto px-6 md:px-12">
        <div className="flex gap-8 lg:gap-12 items-start">

          {/* ── Sidebar (desktop) ── */}
          <aside data-lenis-prevent className="hidden lg:flex flex-col w-64 xl:w-72 shrink-0 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto [scrollbar-width:none] py-8">
            <div className="rounded-2xl border border-border/60 bg-background/60 backdrop-blur-sm p-5">
              {filterPanel}
            </div>
          </aside>

          {/* ── Gallery ── */}
          <main className="flex-1 min-w-0 py-8">

            {/* Mobile filter button */}
            <div className="lg:hidden mb-6 flex items-center justify-between">
              <button
                onClick={() => setMobileOpen(true)}
                className="inline-flex items-center gap-2 border border-border rounded-xl px-4 py-2.5 text-[13px] font-semibold text-foreground/60 hover:text-foreground hover:border-foreground/25 transition-all"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {(activeTab !== "all" || activeSub !== "all") && (
                  <span className="w-2 h-2 rounded-full bg-foreground ml-0.5" />
                )}
              </button>
              <span className="text-[12px] font-mono text-foreground/30">{filtered.length} pieces</span>
            </div>

            <AnimatePresence mode="popLayout">
              <motion.div
                key={`${activeTab}-${activeSub}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="columns-1 sm:columns-2 xl:columns-3 gap-4"
              >
                {filtered.map((work, i) => (
                  <div key={work.id} className="break-inside-avoid mb-4 inline-block w-full">
                    <GalleryCard work={work} index={i} onClick={() => setSelectedWork(work)} />
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-40 text-foreground/20">
                <ImageIcon className="w-10 h-10 mb-4" strokeWidth={1} />
                <p className="text-sm">Nothing here yet.</p>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="border-t border-border">
        <div className="max-w-[1480px] mx-auto px-6 md:px-12 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-foreground/35 text-sm font-light">More work available on request — let&apos;s talk.</p>
          <Link href="/#contact" className="group inline-flex items-center gap-2.5 text-[13px] font-semibold bg-foreground text-background rounded-full px-6 py-3 hover:opacity-80 transition-opacity">
            Get in touch <ArrowLeft className="w-3.5 h-3.5 rotate-180 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* ── Mobile Filter Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[150] bg-background/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              data-lenis-prevent
              className="fixed inset-y-0 left-0 z-[160] w-80 bg-background border-r border-border p-6 overflow-y-auto overscroll-contain lg:hidden"
            >
              <button onClick={() => setMobileOpen(false)} className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full border border-border text-foreground/50 hover:text-foreground transition-all">
                <X className="w-4 h-4" />
              </button>
              <div className="mt-2 h-full">
                {filterPanel}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Lightbox with Prev / Next Keyboard & Click Controls ── */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedWork.title}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 backdrop-blur-2xl"
            onClick={() => setSelectedWork(null)}
          >
            {/* Top controls: counter + close */}
            <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between pointer-events-none">
              <span className="pointer-events-auto zz-tag">
                {String(selectedIndex + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Close lightbox"
                className="pointer-events-auto w-10 h-10 flex items-center justify-center zz-chamfer-sm border border-foreground/20 bg-surface text-foreground/70 hover:bg-accent hover:text-ink hover:border-accent transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Prev / Next arrows on desktop */}
            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); stepLightbox(-1); }}
                  aria-label="Previous piece"
                  title="Previous (Left Arrow)"
                  className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center zz-chamfer-sm border border-foreground/20 bg-surface/95 text-foreground hover:bg-accent hover:text-ink hover:border-accent transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 pointer-events-none" />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); stepLightbox(1); }}
                  aria-label="Next piece"
                  title="Next (Right Arrow)"
                  className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center zz-chamfer-sm border border-foreground/20 bg-surface/95 text-foreground hover:bg-accent hover:text-ink hover:border-accent transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 pointer-events-none" />
                </button>
              </>
            )}

            <motion.div
              key={selectedWork.id}
              initial={{ scale: 0.97, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97, y: 12 }}
              transition={{ type: "spring", damping: 28, stiffness: 340 }}
              data-lenis-prevent
              className="w-full max-w-5xl mx-4 md:mx-20 max-h-[86vh] overflow-auto overscroll-contain [scrollbar-width:none]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="zz-chamfer-sm overflow-hidden bg-surface border border-foreground/15">
                {selectedWork.link ? (
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${getYoutubeId(selectedWork.link)}?autoplay=1&rel=0&modestbranding=1`}
                      title={selectedWork.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center p-4 min-h-[20vh]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={selectedWork.image} alt={selectedWork.title} className="max-w-full max-h-[68vh] w-auto h-auto object-contain" />
                  </div>
                )}
              </div>

              <div className="mt-4 px-1 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={clsx("w-1.5 h-1.5 rounded-full", CAT_DOT[selectedWork.category])} />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-accent/80">
                      {categoryLabels[selectedWork.category]} · {selectedWork.year}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold tracking-tight">{selectedWork.title}</h3>
                  {selectedWork.tools && <p className="text-foreground/45 font-mono text-xs mt-1.5">{selectedWork.tools.join(" · ")}</p>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {filtered.length > 1 && (
                    <div className="flex md:hidden items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => stepLightbox(-1)}
                        aria-label="Previous piece"
                        className="px-3 py-2 zz-chamfer-sm border border-border bg-surface text-foreground/80 text-xs font-mono cursor-pointer"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => stepLightbox(1)}
                        aria-label="Next piece"
                        className="px-3 py-2 zz-chamfer-sm border border-border bg-surface text-foreground/80 text-xs font-mono cursor-pointer"
                      >
                        Next
                      </button>
                    </div>
                  )}
                  {selectedWork.link && (
                    <a
                      href={selectedWork.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold zz-chamfer-sm border border-foreground/20 px-4 py-2 text-foreground/80 hover:bg-accent hover:text-ink hover:border-accent transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      YouTube
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
