"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Search,
  FileText,
  Briefcase,
  User,
  Cpu,
  Sparkles,
  MessageSquare,
  Copy,
  Check,
  GraduationCap,
  CornerDownLeft,
  X,
  Workflow,
  Mail,
  Layers,
  Award,
  Film,
  Palette,
  Repeat,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { projectsData } from "@/data/projects";
import {
  ACCENT_PRESETS,
  type AccentSignal,
  emitStudioToast,
  useMode,
} from "@/components/providers/ModeProvider";

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

type CommandItem = {
  id: string;
  title: string;
  subtitle?: string;
  category: "Navigation" | "Projects" | "Quick Actions" | "Studio Controls" | "Technologies";
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  keywords?: string[];
  badge?: string;
};

const EMAIL = "akirabusinessinq@gmail.com";

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { mode, toggleMode, accent, setAccent, theme, resolvedTheme, systemTheme, setTheme, toggleTheme } = useMode();

  // Reset search whenever the palette opens (adjust-state-during-render pattern).
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
    }
  }

  // Listen for Cmd+K / Ctrl+K and custom trigger event
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, []);

  // Focus input on open + lock background page scroll
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "unset";
      lenis?.start();
    }
  }, [isOpen]);

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    emitStudioToast({
      tag: "COPIED // EMAIL",
      message: `${EMAIL} copied to clipboard`,
    });
    setTimeout(() => {
      setCopied(false);
      setIsOpen(false);
    }, 900);
  }, []);

  const navigateTo = useCallback((url: string) => {
    setIsOpen(false);
    if (url.startsWith("/#") || url.startsWith("#")) {
      const id = url.replace("/#", "").replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement) => void } }).__lenis;
        if (lenis) lenis.scrollTo(el);
        else el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    router.push(url);
  }, [router]);

  const filterTech = useCallback((tech: string) => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent("filter-tech", { detail: tech }));
    emitStudioToast({
      tag: "FILTER // TECH",
      message: `Highlighting projects built with ${tech}`,
    });
    const el = document.getElementById("projects");
    if (el) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement) => void } }).__lenis;
      if (lenis) lenis.scrollTo(el);
      else el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const allItems: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-work",
        title: "Featured Work",
        subtitle: "View shipped client & personal projects",
        category: "Navigation",
        icon: Briefcase,
        action: () => navigateTo("/#projects"),
        keywords: ["projects", "portfolio", "case studies", "apps"],
      },
      {
        id: "nav-about",
        title: "About Me",
        subtitle: "Background, mindset, values & philosophy",
        category: "Navigation",
        icon: User,
        action: () => navigateTo("/#about"),
        keywords: ["bio", "info", "experience", "who am i"],
      },
      {
        id: "nav-how-i-work",
        title: "How do I work?",
        subtitle: "5-stage engineering & design methodology",
        category: "Navigation",
        icon: Workflow,
        action: () => navigateTo("/#how-i-work"),
        keywords: ["process", "methodology", "workflow", "steps", "planning", "execution"],
      },
      {
        id: "nav-experience",
        title: "Professional Record",
        subtitle: "Internships, career & university journey",
        category: "Navigation",
        icon: GraduationCap,
        action: () => navigateTo("/#experience"),
        keywords: ["jobs", "career", "eterna", "ciputra", "work"],
      },
      {
        id: "nav-certificates",
        title: "Certificates & Accomplishments",
        subtitle: "Verified credentials from Eterna Indonesia, IBM & Kaggle",
        category: "Navigation",
        icon: Award,
        action: () => navigateTo("/#certificates"),
        keywords: [
          "certificates",
          "credentials",
          "eterna",
          "ibm",
          "kaggle",
          "python",
          "data science",
          "data analysis",
          "visualization",
          "accomplishment",
          "internship",
          "diploma",
          "award",
        ],
      },
      {
        id: "nav-skills",
        title: "Technical Arsenal",
        subtitle: "Frontend, backend, databases & tools",
        category: "Navigation",
        icon: Cpu,
        action: () => navigateTo("/#skills"),
        keywords: ["technologies", "stack", "react", "next.js", "typescript"],
      },
      {
        id: "nav-creative",
        title: "Creative Studio",
        subtitle: "Photography, motion design, video editing & graphics",
        category: "Navigation",
        icon: Sparkles,
        action: () => navigateTo("/creative"),
        keywords: ["photography", "design", "motion", "video", "photos", "reels"],
        badge: "Studio",
      },
      {
        id: "nav-promo",
        title: "30s Promo Motion Reel",
        subtitle: "Dynamic portrait motion graphics showcase & storyboard",
        category: "Navigation",
        icon: Film,
        action: () => navigateTo("/promo"),
        keywords: ["promo", "motion graphics", "video", "reel", "commercial", "tiktok", "reels"],
        badge: "New",
      },
      {
        id: "nav-comments",
        title: "Guestbook",
        subtitle: "Leave a public comment or note",
        category: "Navigation",
        icon: MessageSquare,
        action: () => navigateTo("/#comments"),
        keywords: ["guestbook", "feedback", "review", "messages"],
      },
      {
        id: "nav-packages",
        title: "Service Packages",
        subtitle: "Starter & Professional web development scopes",
        category: "Navigation",
        icon: FileText,
        action: () => navigateTo("/#packages"),
        keywords: ["packages", "pricing", "services", "starter", "professional", "plans", "rates"],
      },
      {
        id: "nav-faq",
        title: "Frequently Asked Questions",
        subtitle: "Services, pricing, timeline, revisions & hosting",
        category: "Navigation",
        icon: Layers,
        action: () => navigateTo("/#faq"),
        keywords: ["faq", "questions", "pricing", "services", "timeline", "revisions", "domain", "hosting"],
      },
      {
        id: "nav-contact",
        title: "Contact & Inquiries",
        subtitle: "Let's build something together",
        category: "Navigation",
        icon: Mail,
        action: () => navigateTo("/#contact"),
        keywords: ["hire", "email", "message", "collaborate", "talk"],
      },
    ];

    const projectItems: CommandItem[] = projectsData.map((project) => ({
      id: `project-${project.slug}`,
      title: project.title,
      subtitle: `${project.category} · ${project.year}`,
      category: "Projects",
      icon: Briefcase,
      action: () => navigateTo(`/work/${project.slug}`),
      keywords: [
        project.title.toLowerCase(),
        project.category.toLowerCase(),
        ...(project.technologies.frontend || []),
        ...(project.technologies.backend || []),
      ],
      badge: project.links.demo ? "Live Demo" : "Case Study",
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-email",
        title: copied ? "Email Copied to Clipboard!" : "Copy Email Address",
        subtitle: EMAIL,
        category: "Quick Actions",
        icon: copied ? Check : Copy,
        action: copyEmail,
        keywords: ["email", "contact", "copy", "hire", "gmail"],
      },
      {
        id: "action-download-cv-dev",
        title: "Download Developer CV",
        subtitle: "Full-Stack Web & Mobile Developer · PDF",
        category: "Quick Actions",
        icon: FileText,
        action: () => {
          setIsOpen(false);
          emitStudioToast({ tag: "CV // DEV", message: "Downloading Full-Stack Developer CV (PDF)" });
          const link = document.createElement("a");
          link.href = "/CV-Developer.pdf";
          link.download = "Kelvin_Marcello_Developer_CV.pdf";
          link.target = "_blank";
          link.click();
        },
        keywords: ["cv", "resume", "developer", "software engineer", "full stack", "pdf"],
        badge: "Developer",
      },
      {
        id: "action-download-cv-editor",
        title: "Download Video Editor CV",
        subtitle: "Creative Video Editor & Motion Graphics · PDF",
        category: "Quick Actions",
        icon: Film,
        action: () => {
          setIsOpen(false);
          emitStudioToast({ tag: "CV // EDITOR", message: "Downloading Video Editor & GFX CV (PDF)" });
          const link = document.createElement("a");
          link.href = "/CV-Video-Editor.pdf";
          link.download = "Kelvin_Marcello_Editor_CV.pdf";
          link.target = "_blank";
          link.click();
        },
        keywords: ["cv", "resume", "editor", "video", "motion graphics", "gfx", "pdf"],
        badge: "Editor",
      },
      {
        id: "action-github",
        title: "Visit GitHub Profile",
        subtitle: "github.com/akirausethis",
        category: "Quick Actions",
        icon: SiGithub,
        action: () => {
          setIsOpen(false);
          window.open("https://github.com/akirausethis", "_blank", "noreferrer");
        },
        keywords: ["github", "source code", "repositories", "git"],
      },
      {
        id: "action-linkedin",
        title: "Visit LinkedIn Profile",
        subtitle: "linkedin.com/in/kelvinmarcello",
        category: "Quick Actions",
        icon: LinkedInIcon,
        action: () => {
          setIsOpen(false);
          window.open("https://linkedin.com/in/kelvinmarcello", "_blank", "noreferrer");
        },
        keywords: ["linkedin", "profile", "connect", "social"],
      },
    ];

    const techItems: CommandItem[] = [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Node.js",
      "Firebase",
    ].map((tech) => ({
      id: `tech-${tech.toLowerCase()}`,
      title: `Filter Projects: ${tech}`,
      subtitle: `Highlight all projects built with ${tech}`,
      category: "Technologies",
      icon: Layers,
      action: () => filterTech(tech),
      keywords: ["tech", "filter", "skills", tech.toLowerCase()],
      badge: "Filter",
    }));

    const studioItems: CommandItem[] = [
      {
        id: "studio-toggle-theme",
        title:
          resolvedTheme === "dark"
            ? "Switch to Editorial Paper Light Mode"
            : "Switch to Obsidian Studio Dark Mode",
        subtitle: `Currently ${resolvedTheme === "light" ? "Light" : "Dark"}${theme === "system" ? " (System Auto)" : ""}`,
        category: "Studio Controls",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        action: () => {
          toggleTheme();
          setIsOpen(false);
        },
        keywords: ["theme", "light", "dark", "mode", "appearance", "day", "night", "switch"],
        badge: resolvedTheme === "dark" ? "→ Light" : "→ Dark",
      },
      {
        id: "studio-theme-light",
        title: "Theme: Light Mode",
        subtitle: "Warm archival paper & deep carbon ink",
        category: "Studio Controls",
        icon: Sun,
        action: () => {
          setTheme("light");
          setIsOpen(false);
        },
        keywords: ["theme", "light", "bright", "paper", "day"],
        badge: theme === "light" ? "Pinned" : undefined,
      },
      {
        id: "studio-theme-dark",
        title: "Theme: Dark Mode",
        subtitle: "Obsidian matte & archival paper white",
        category: "Studio Controls",
        icon: Moon,
        action: () => {
          setTheme("dark");
          setIsOpen(false);
        },
        keywords: ["theme", "dark", "night", "obsidian", "black"],
        badge: theme === "dark" ? "Pinned" : undefined,
      },
      {
        id: "studio-theme-system",
        title: "Theme: System Default",
        subtitle: `Follows OS color scheme (currently ${systemTheme})`,
        category: "Studio Controls",
        icon: Monitor,
        action: () => {
          setTheme("system");
          setIsOpen(false);
        },
        keywords: ["theme", "system", "auto", "os", "default", "reset"],
        badge: theme === "system" ? "Active" : "Auto",
      },
      {
        id: "studio-toggle-mode",
        title:
          mode === "code"
            ? "Switch to Video Editor & GFX Mode"
            : "Switch to Software Engineer Mode",
        subtitle: `Currently active: ${mode === "code" ? "Software Engineer" : "Video Editor & GFX"}`,
        category: "Studio Controls",
        icon: Repeat,
        action: () => {
          toggleMode();
          setIsOpen(false);
        },
        keywords: ["mode", "switch", "editor", "developer", "code", "creative", "persona"],
        badge: mode === "code" ? "→ Editor" : "→ Dev",
      },
      ...(["mono", "volt", "crimson", "cyan"] as AccentSignal[]).map((key) => ({
        id: `studio-accent-${key}`,
        title: `Signal Accent: ${ACCENT_PRESETS[key].name}`,
        subtitle: ACCENT_PRESETS[key].desc,
        category: "Studio Controls" as const,
        icon: Palette,
        action: () => {
          setAccent(key);
          setIsOpen(false);
        },
        keywords: ["theme", "color", "accent", "signal", key, ACCENT_PRESETS[key].name.toLowerCase()],
        badge: accent === key ? "Active" : ACCENT_PRESETS[key].tag,
      })),
    ];

    return [...studioItems, ...navItems, ...projectItems, ...actionItems, ...techItems];
  }, [copied, copyEmail, navigateTo, filterTech, mode, toggleMode, accent, setAccent, theme, resolvedTheme, systemTheme, setTheme, toggleTheme]);

  // Filter items based on user query
  const filteredItems = useMemo(() => {
    if (!query.trim()) return allItems;
    const q = query.toLowerCase().trim();
    return allItems.filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSub = item.subtitle?.toLowerCase().includes(q) ?? false;
      const matchKey = item.keywords?.some((k) => k.toLowerCase().includes(q)) ?? false;
      return matchTitle || matchSub || matchKey;
    });
  }, [allItems, query]);


  // Scroll selected keyboard item cleanly into view
  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeBtn = listRef.current.querySelector<HTMLElement>("[data-selected='true']");
    activeBtn?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex, isOpen]);

  // Handle keyboard navigation inside the palette
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filteredItems.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    }
  };

  // Group items by category
  const groupedItems = useMemo(() => {
    const groups: { [cat: string]: CommandItem[] } = {};
    filteredItems.forEach((item) => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredItems]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[12vh] sm:pt-[15vh] px-4 sm:px-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-surface border border-foreground/20 zz-chamfer zz-shadow-modal overflow-hidden flex flex-col max-h-[75vh] z-10"
            onKeyDown={handleKeyDown}
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-surface-elevated/40">
              <Search className="w-5 h-5 text-foreground/40 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search projects, skills, pages..."
                className="w-full bg-transparent text-foreground placeholder:text-foreground/35 text-base outline-none font-sans"
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery("");
                    setSelectedIndex(0);
                  }}
                  className="p-1 rounded-md text-foreground/40 hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-1 rounded bg-foreground/5 text-foreground/40 border border-border">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div
              ref={listRef}
              data-lenis-prevent
              className="overflow-y-auto overscroll-contain p-2 divide-y divide-border/30 max-h-[50vh] scrollbar-thin"
            >
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-foreground/40">
                  <Search className="w-8 h-8 mx-auto mb-3 opacity-30" />
                  <p className="text-sm font-medium">No results found for &ldquo;{query}&rdquo;</p>
                  <p className="text-xs text-foreground/30 mt-1">
                    Try searching for &quot;Aurora&quot;, &quot;Next.js&quot;, &quot;CV&quot;, or &quot;Creative&quot;
                  </p>
                </div>
              ) : (
                Object.entries(groupedItems).map(([category, items]) => (
                  <div key={category} className="py-2 first:pt-1 last:pb-1">
                    <p className="px-3 py-1.5 text-[10px] font-mono font-bold tracking-widest uppercase text-foreground/35">
                      {category}
                    </p>
                    <div className="space-y-0.5">
                      {items.map((item) => {
                        const globalIndex = filteredItems.findIndex((fi) => fi.id === item.id);
                        const isSelected = globalIndex === selectedIndex;
                        const Icon = item.icon;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            data-selected={isSelected ? "true" : undefined}
                            onClick={item.action}
                            onMouseEnter={() => setSelectedIndex(globalIndex)}
                            className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 zz-chamfer-sm text-left transition-all duration-150 cursor-pointer ${
                              isSelected
                                ? "bg-accent text-ink shadow-sm"
                                : "text-foreground hover:bg-foreground/5"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-8 h-8 flex items-center justify-center shrink-0 border transition-colors ${
                                  isSelected
                                    ? "bg-ink text-accent border-transparent"
                                    : "bg-foreground/5 text-foreground/50 border-border"
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <p
                                  className={`text-sm font-semibold truncate ${
                                    isSelected ? "text-ink" : "text-foreground"
                                  }`}
                                >
                                  {item.title}
                                </p>
                                {item.subtitle && (
                                  <p
                                    className={`text-xs truncate ${
                                      isSelected ? "text-ink/75" : "text-foreground/45"
                                    }`}
                                  >
                                    {item.subtitle}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {item.badge && (
                                <span
                                  className={`text-[10px] font-mono px-2 py-0.5 uppercase font-bold ${
                                    isSelected
                                      ? "bg-ink/20 text-ink"
                                      : "bg-foreground/5 text-foreground/50 border border-border"
                                  }`}
                                >
                                  {item.badge}
                                </span>
                              )}
                              {isSelected && (
                                <CornerDownLeft className="w-3.5 h-3.5 text-ink/70" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Toolbar */}
            <div className="px-5 py-3 border-t border-border bg-surface-elevated/40 flex items-center justify-between text-[11px] font-mono text-foreground/40">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded bg-foreground/5 border border-border">↑</kbd>
                  <kbd className="px-1.5 py-0.5 rounded bg-foreground/5 border border-border">↓</kbd>
                  <span>navigate</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded bg-foreground/5 border border-border">↵</kbd>
                  <span>select</span>
                </span>
              </div>
              <span className="text-[10px] text-foreground/30">
                vinworkspace command palette
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
