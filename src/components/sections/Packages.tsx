"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, Sparkles, Code2, Film } from "lucide-react";
import clsx from "clsx";
import { emitStudioToast, useMode } from "@/components/providers/ModeProvider";

interface ServicePackage {
  tier: string;
  badge?: string;
  tagline: string;
  priceTitle: string;
  priceSubtitle: string;
  features: string[];
  featured?: boolean;
  ctaText: string;
}

const codePackages: ServicePackage[] = [
  {
    tier: "STARTER",
    tagline: "Simple needs, high-converting landing pages, and first projects.",
    priceTitle: "Pricing tailored to your needs",
    priceSubtitle: "Determined together once the project scope is clear.",
    features: [
      "Custom Landing Page or Company Profile (1–3 pages)",
      "Responsive UI/UX design & smooth scroll animations",
      "2 rounds of structured revisions",
      "Estimated 3–7 business days turnaround",
      "Consultation via chat & domain/hosting deployment",
    ],
    ctaText: "Choose Starter",
  },
  {
    tier: "PROFESSIONAL",
    badge: "Most Popular",
    tagline: "Full-stack web applications, e-commerce stores, and multi-page sites.",
    priceTitle: "Pricing tailored to your needs",
    priceSubtitle: "Fixed-price or milestone quote based on feature scope.",
    features: [
      "Full-Stack Web Application or E-Commerce Storefront",
      "Custom Backend API, Database (PostgreSQL) & Admin Dashboard",
      "4 rounds of revisions + SEO & performance optimization",
      "Estimated 2–4 weeks turnaround",
      "1-on-1 discovery call, progress demos & cloud setup",
    ],
    featured: true,
    ctaText: "Choose Professional",
  },
];

const creativePackages: ServicePackage[] = [
  {
    tier: "CREATOR CUT",
    tagline: "Short-form video edits, motion graphics, posters, and IG feed visuals.",
    priceTitle: "Flexible per-project or bundle rate",
    priceSubtitle: "Scoped cleanly by video length, motion depth, or GFX count.",
    features: [
      "Reels / TikTok / Ads Video Editing (Premiere, AE, CapCut)",
      "Kinetic typography, beat-synced pacing & custom SFX",
      "GFX Posters, Thumbnails, or Instagram Carousel Feeds",
      "2 rounds of timestamped revisions included",
      "Delivered in 9:16, 1:1, or 16:9 high-bitrate masters",
    ],
    ctaText: "Book Creator Cut",
  },
  {
    tier: "PRODUCTION SUITE",
    badge: "Best Value",
    tagline: "Full campaign creative bundles, event after-movies, or monthly editing retainers.",
    priceTitle: "Custom campaign or monthly quote",
    priceSubtitle: "Dedicated creative bandwidth for brands, events, and agencies.",
    features: [
      "Multi-video campaign pack or full Event After-Movie cut",
      "Custom After Effects motion package + full brand GFX kit",
      "Priority turnaround & unlimited minor polish tweaks",
      "Consistent visual identity across video & static posts",
      "Source files & reusable templates available on request",
    ],
    featured: true,
    ctaText: "Book Production Suite",
  },
];

export default function Packages() {
  const { mode, toggleMode } = useMode();
  const packages = mode === "code" ? codePackages : creativePackages;

  const handleSelectPackage = (tierName: string) => {
    window.dispatchEvent(
      new CustomEvent("select-package", {
        detail: `${tierName} Package Inquiry`,
      })
    );
    emitStudioToast({
      tag: "PACKAGE // SELECTED",
      message: `${tierName} pre-filled in the contact form below`,
    });
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement) => void } }).__lenis;
      if (lenis) lenis.scrollTo(contactEl);
      else contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="packages"
      className="py-24 md:py-32 w-full border-t border-border bg-background relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* ── Centered Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <span className="zz-tag mb-6">
            09 // {mode === "code" ? "Engineering Scopes" : "Creative Scopes"}
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold tracking-tight leading-[1.05] mb-5">
            <span className="text-foreground">Clear scope, </span>
            <span className="text-foreground/35">pricing discussed together</span>
          </h2>

          <p className="text-base sm:text-lg text-foreground/60 font-light leading-relaxed mb-6">
            {mode === "code"
              ? "Every web build has a unique scope. Pick the engineering package closest to your goals and we'll shape the right proposal together."
              : "Whether you need crisp short-form edits, motion graphics, or a complete event & poster kit, pick the creative scope that fits your timeline."}
          </p>

          {/* Quick switcher so clients can inspect both Dev & Creative scopes */}
          <button
            type="button"
            onClick={toggleMode}
            className="inline-flex items-center gap-2 px-4 py-2 zz-chamfer-sm border border-foreground/15 bg-surface hover:border-accent text-xs font-mono uppercase tracking-wider text-foreground/70 hover:text-accent transition-colors cursor-pointer"
          >
            {mode === "code" ? <Film className="w-3.5 h-3.5" /> : <Code2 className="w-3.5 h-3.5" />}
            <span>
              Looking for {mode === "code" ? "Video Editing & GFX" : "Web Development"} packages? Switch
            </span>
          </button>
        </motion.div>

        {/* ── Package Cards Grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch max-w-4xl mx-auto"
          >
            {packages.map((pkg) => (
              <div
                key={pkg.tier}
                className={clsx(
                  "relative zz-chamfer p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300",
                  pkg.featured
                    ? "bg-surface-elevated border-2 border-accent shadow-[8px_8px_0_var(--accent-2)] lg:-translate-y-2"
                    : "bg-surface border border-border hover:border-accent hover:shadow-[6px_6px_0_var(--accent-2)]"
                )}
              >
                {/* Subtle Corner Dot Matrix Pattern */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 w-44 h-44 opacity-[0.14]"
                  style={{
                    backgroundImage:
                      "radial-gradient(var(--accent) 1.25px, transparent 1.25px)",
                    backgroundSize: "12px 12px",
                    maskImage:
                      "radial-gradient(circle at top right, black 20%, transparent 75%)",
                    WebkitMaskImage:
                      "radial-gradient(circle at top right, black 20%, transparent 75%)",
                  }}
                />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-2 relative z-10">
                    <span className="font-heading text-xl sm:text-2xl font-black tracking-wide uppercase text-foreground">
                      {pkg.tier}
                    </span>
                    {pkg.badge && (
                      <span className="zz-tag">
                        <Sparkles className="w-3 h-3" />
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-[15px] text-foreground/65 leading-relaxed mb-6 relative z-10">
                    {pkg.tagline}
                  </p>

                  <div className="zz-chamfer-sm bg-foreground/[0.04] border border-border/60 p-4 sm:p-5 mb-6 relative z-10">
                    <p className="text-base sm:text-[17px] font-bold text-foreground mb-1">
                      {pkg.priceTitle}
                    </p>
                    <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed">
                      {pkg.priceSubtitle}
                    </p>
                  </div>

                  <div className="border-t border-border/80 my-6" />

                  <ul className="space-y-3.5 mb-8 relative z-10">
                    {pkg.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-foreground/80 leading-snug"
                      >
                        <Check className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-accent shrink-0 mt-0.5 stroke-[2.2]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.tier)}
                    data-cursor="SELECT"
                    className={clsx(
                      "w-full py-3.5 px-5 text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer group",
                      pkg.featured
                        ? "zz-btn font-heading text-base"
                        : "zz-btn-ghost zz-chamfer-sm text-foreground hover:bg-foreground/[0.04]"
                    )}
                  >
                    <span>{pkg.ctaText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
