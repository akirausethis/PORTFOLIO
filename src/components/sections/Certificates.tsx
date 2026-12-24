"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  Download,
  Copy,
  Check,
  Hash,
  ShieldCheck,
  Maximize2,
  X,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import clsx from "clsx";
import { emitStudioToast } from "@/components/providers/ModeProvider";

interface Certificate {
  id: string;
  title: string;
  category: "All" | "Eterna" | "IBM" | "Kaggle";
  program: string;
  issuer: string;
  issuerShort: string;
  partnerInstitution?: string;
  credentialId: string;
  issueDate: string;
  role: string;
  description: string;
  image: string;
  pdfUrl?: string;
  verifyUrl: string;
  skills: string[];
}

const certificatesData: Certificate[] = [
  {
    id: "eterna-2026",
    title: "Certificate of Accomplishment",
    category: "Eterna",
    program: "Eterna Indonesia Internship Program 2026",
    issuer: "Eterna Indonesia (PT Daya Abadi Indonesia)",
    issuerShort: "Eterna Indonesia",
    partnerInstitution: "Ciputra University",
    credentialId: "02/ETERNA-UC/INT/X/2026",
    issueDate: "October 13, 2026",
    role: "Full Stack Developer Intern",
    description:
      "Awarded in recognition of successfully completing the internship program as a Full Stack Developer Intern at Eterna Indonesia, demonstrating technical growth and meaningful engineering contributions to real-world production systems.",
    image: "/certificates/eterna-internship-certificate.jpg",
    pdfUrl: "/certificates/eterna-internship-certificate.pdf",
    verifyUrl: "https://eternaindonesia.com",
    skills: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "CI/CD"],
  },
  {
    id: "ibm-python-101",
    title: "Python 101 for Data Science",
    category: "IBM",
    program: "IBM Developer Skills Network (PY0101EN)",
    issuer: "IBM SkillsBuild",
    issuerShort: "IBM",
    credentialId: "4e069175d1804dcdb6189693169d918b",
    issueDate: "May 16, 2025",
    role: "Course Graduate",
    description:
      "Certified by IBM SkillsBuild for successfully completing Python programming fundamentals, data structures, logic flow, and data science libraries.",
    image: "/certificates/ibm-python-101.jpg",
    verifyUrl:
      "https://courses.skillsbuild.skillsnetwork.site/certificates/4e069175d1804dcdb6189693169d918b",
    skills: ["Python", "Data Science", "Jupyter", "Algorithms"],
  },
  {
    id: "ibm-data-analysis",
    title: "Data Analysis with Python",
    category: "IBM",
    program: "IBM Developer Skills Network (DA0101EN)",
    issuer: "IBM SkillsBuild",
    issuerShort: "IBM",
    credentialId: "4d8b75fa085047168ca159a60cb2f34b",
    issueDate: "May 16, 2025",
    role: "Course Graduate",
    description:
      "Certified by IBM SkillsBuild for data wrangling, exploratory data analysis, statistical model development, and predictive evaluation using Python.",
    image: "/certificates/ibm-data-analysis.jpg",
    verifyUrl:
      "https://courses.skillsbuild.skillsnetwork.site/certificates/4d8b75fa085047168ca159a60cb2f34b",
    skills: ["Pandas", "NumPy", "Data Wrangling", "Scikit-Learn"],
  },
  {
    id: "ibm-data-visualization",
    title: "Data Visualization with Python",
    category: "IBM",
    program: "IBM Developer Skills Network (DV0101EN)",
    issuer: "IBM SkillsBuild",
    issuerShort: "IBM",
    credentialId: "02cd3781f8a34e9f9555280af5728170",
    issueDate: "May 16, 2025",
    role: "Course Graduate",
    description:
      "Certified by IBM SkillsBuild for creating visual data dashboards, statistical plots, interactive charts, and maps using Matplotlib, Seaborn, and Folium.",
    image: "/certificates/ibm-data-visualization.jpg",
    verifyUrl:
      "https://courses.skillsbuild.skillsnetwork.site/certificates/02cd3781f8a34e9f9555280af5728170",
    skills: ["Matplotlib", "Seaborn", "Folium", "Visual Analytics"],
  },
  {
    id: "kaggle-intro-programming",
    title: "Intro to Programming",
    category: "Kaggle",
    program: "Kaggle Learn Certification",
    issuer: "Kaggle (Alexis Cook, Head of Kaggle Learn)",
    issuerShort: "Kaggle",
    credentialId: "Kaggle Learn Verified",
    issueDate: "February 21, 2025",
    role: "Course Graduate",
    description:
      "Certificate of completion from Kaggle demonstrating mastery of core programmatic reasoning, arithmetic functions, conditional statements, and Python structures.",
    image: "/certificates/kaggle-intro-programming.jpg",
    verifyUrl: "https://www.kaggle.com/learn",
    skills: ["Python", "Control Flow", "Functions", "Data Types"],
  },
];

const categories = ["All", "Eterna", "IBM", "Kaggle"] as const;

export default function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalCert, setActiveModalCert] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCerts = useMemo(() => {
    if (selectedCategory === "All") return certificatesData;
    return certificatesData.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const activeModalIndex = activeModalCert
    ? filteredCerts.findIndex((c) => c.id === activeModalCert.id)
    : -1;

  const stepModal = useCallback(
    (delta: number) => {
      setActiveModalCert((curr) => {
        if (!curr || filteredCerts.length <= 1) return curr;
        const idx = filteredCerts.findIndex((c) => c.id === curr.id);
        if (idx < 0) return curr;
        const nextIndex = (idx + delta + filteredCerts.length) % filteredCerts.length;
        return filteredCerts[nextIndex];
      });
    },
    [filteredCerts]
  );

  const copyCredential = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    emitStudioToast({
      tag: "COPIED // CREDENTIAL",
      message: `ID ${text} copied to clipboard`,
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Keyboard navigation + Lenis scroll lock when lightbox is open
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModalCert(null);
      if (e.key === "ArrowRight") stepModal(1);
      if (e.key === "ArrowLeft") stepModal(-1);
    };

    if (activeModalCert) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [activeModalCert, stepModal]);

  return (
    <section
      id="certificates"
      className="py-20 md:py-24 w-full border-t border-border bg-background relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* ── Compact Header & Category Filter Bar ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-border/60">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="zz-tag">
                <Award className="w-3 h-3" />
                06 // Verified Credentials ({certificatesData.length})
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground tracking-tight">
              Certificates &amp; <span className="text-foreground/35">Accomplishments</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? certificatesData.length
                  : certificatesData.filter((c) => c.category === cat).length;
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={clsx(
                    "px-3.5 py-1.5 zz-chamfer-sm text-xs font-mono uppercase tracking-wider transition-all duration-200 shrink-0 cursor-pointer border",
                    isSelected
                      ? "bg-accent text-ink border-accent font-bold shadow-[3px_3px_0_var(--accent-2)]"
                      : "bg-surface/60 text-foreground/60 border-border hover:text-foreground hover:border-foreground/40"
                  )}
                >
                  <span>{cat}</span>
                  <span className="ml-1.5 text-[10px] opacity-65">[{count}]</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Compact Cards Grid ── */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => (
              <motion.button
                type="button"
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveModalCert(cert)}
                data-cursor="INSPECT"
                className="group relative text-left zz-chamfer-sm border border-border bg-surface p-4 flex flex-col justify-between hover:shadow-[6px_6px_0_var(--accent-2)] hover:border-accent hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <div className="w-full">
                  {/* Thumbnail Preview */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-foreground/5 border border-border/60 mb-3.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* High-Contrast Verified Badge Overlay (always crisp on light/white certificates) */}
                    <div className="absolute top-2.5 left-2.5 z-10">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0A0A0B]/90 backdrop-blur-md border border-[#F4F4EF]/25 text-[10px] font-mono uppercase tracking-wider font-bold text-[#F4F4EF] shadow-md">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{cert.issuerShort}</span>
                      </span>
                    </div>

                    {/* Hover & Focus Zoom Icon */}
                    <div className="zz-hover-reveal absolute inset-0 bg-black/55 flex items-center justify-center">
                      <span className="p-2.5 bg-accent text-ink shadow-md zz-chamfer-sm flex items-center gap-1.5 text-[10px] font-mono font-extrabold uppercase tracking-wider">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </span>
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <div className="mb-2.5">
                    <p className="text-[10px] font-mono font-medium text-foreground/45 uppercase tracking-wider mb-1 line-clamp-1">
                      {cert.program}
                    </p>
                    <h3 className="text-lg font-heading font-bold text-foreground leading-snug group-hover:text-accent transition-colors line-clamp-1">
                      {cert.title}
                    </h3>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1 mb-3.5">
                    {cert.skills.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="text-[10px] font-mono px-2 py-0.5 bg-foreground/[0.04] text-foreground/65 border border-border/60"
                      >
                        {s}
                      </span>
                    ))}
                    {cert.skills.length > 3 && (
                      <span className="text-[10px] px-1.5 py-0.5 text-foreground/40 font-mono">
                        +{cert.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="w-full pt-2.5 border-t border-border/50 flex items-center justify-between text-xs text-foreground/50">
                  <span className="text-[11px] font-mono">{cert.issueDate}</span>
                  <span className="inline-flex items-center gap-1 font-mono uppercase tracking-wider font-bold text-foreground text-[10px] group-hover:text-accent group-hover:translate-x-0.5 transition-all">
                    <span>Credential</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── High-Res Lightbox Modal with Prev/Next Navigation ── */}
      <AnimatePresence>
        {activeModalCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeModalCert.title}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 md:p-8"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalCert(null)}
              className="absolute inset-0 bg-[var(--scrim)] backdrop-blur-md cursor-pointer"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              data-lenis-prevent
              className="relative w-full max-w-4xl bg-surface text-foreground zz-chamfer overflow-hidden zz-shadow-modal border border-foreground/20 z-10 flex flex-col max-h-[92vh]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-border bg-surface-elevated">
                <div className="flex items-center gap-3 min-w-0 pr-4">
                  <div className="w-9 h-9 bg-accent text-ink flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base sm:text-lg font-heading font-bold text-foreground leading-tight truncate">
                        {activeModalCert.title}
                      </h4>
                      <span className="hidden sm:inline font-mono text-[10px] text-accent/80 shrink-0">
                        {String(activeModalIndex + 1).padStart(2, "0")}/{String(filteredCerts.length).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-foreground/50 truncate">
                      {activeModalCert.issuer} · {activeModalCert.issueDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  {filteredCerts.length > 1 && (
                    <div className="flex items-center gap-1 mr-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepModal(-1);
                        }}
                        aria-label="Previous certificate"
                        title="Previous (Left Arrow)"
                        className="w-8 h-8 flex items-center justify-center border border-border hover:border-accent hover:text-accent text-foreground/75 transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4 pointer-events-none" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepModal(1);
                        }}
                        aria-label="Next certificate"
                        title="Next (Right Arrow)"
                        className="w-8 h-8 flex items-center justify-center border border-border hover:border-accent hover:text-accent text-foreground/75 transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4 pointer-events-none" />
                      </button>
                    </div>
                  )}

                  {activeModalCert.pdfUrl && (
                    <a
                      href={activeModalCert.pdfUrl}
                      download="Kelvin-Marcello-Eterna-Certificate.pdf"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border hover:border-accent hover:text-accent text-xs font-mono uppercase font-semibold text-foreground transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">PDF</span>
                    </a>
                  )}

                  <a
                    href={activeModalCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent text-ink text-xs font-mono uppercase font-bold hover:brightness-110 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Verify</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveModalCert(null)}
                    className="p-1.5 border border-border hover:border-accent hover:text-accent text-foreground/80 transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Image Viewport */}
              <div
                data-lenis-prevent
                className="overflow-auto overscroll-contain p-4 sm:p-6 flex items-center justify-center bg-foreground/[0.06]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeModalCert.image}
                  alt={activeModalCert.title}
                  className="max-w-full max-h-[62vh] w-auto h-auto shadow-2xl object-contain border border-foreground/15 select-none"
                />
              </div>

              {/* Modal Bottom Metadata Row */}
              <div className="px-4 sm:px-6 py-3.5 border-t border-border bg-surface-elevated flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Hash className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span className="font-mono text-[11px] truncate text-foreground/70">
                    ID: {activeModalCert.credentialId}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      copyCredential(activeModalCert.id, activeModalCert.credentialId)
                    }
                    className="p-1.5 border border-border hover:border-accent text-foreground/60 hover:text-accent transition-colors cursor-pointer"
                    title="Copy Credential ID"
                    aria-label="Copy Credential ID"
                  >
                    {copiedId === activeModalCert.id ? (
                      <Check className="w-3.5 h-3.5 text-accent" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {activeModalCert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 text-[10px] font-mono uppercase bg-foreground/[0.06] border border-border text-foreground/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
