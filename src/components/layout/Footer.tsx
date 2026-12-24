"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { SiGithub, SiInstagram } from "@icons-pack/react-simple-icons";
import { motion } from "framer-motion";
import {
  ACCENT_PRESETS,
  type AccentSignal,
  useMode,
} from "@/components/providers/ModeProvider";
import ThemeSwitch from "@/components/ui/ThemeSwitch";

const links = [
  { label: "Work", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Process", href: "/#how-i-work" },
  { label: "Experience", href: "/#experience" },
  { label: "Certificates", href: "/#certificates" },
  { label: "Creative", href: "/creative" },
  { label: "Contact", href: "/#contact" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/akirausethis", Icon: SiGithub },
  { label: "Instagram", href: "https://instagram.com/vinworkspace", Icon: SiInstagram },
];

const ACCENT_ORDER: AccentSignal[] = ["mono", "volt", "crimson", "cyan"];

export default function Footer() {
  const pathname = usePathname();
  const { accent, setAccent, resolvedTheme } = useMode();
  const year = new Date().getFullYear();

  if (pathname === "/promo") {
    return null;
  }

  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border bg-background overflow-hidden">
      {/* Big background watermark */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[clamp(72px,15vw,180px)] font-heading font-black italic uppercase text-foreground/[0.03] leading-none tracking-tighter translate-y-4">
          vinworkspace
        </span>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pt-20 pb-28">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 mb-16">
          {/* Left: name + tagline */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4 leading-tight">
                Kelvin<br />
                Marcello<span className="text-accent">.</span>
              </h2>
              <p className="text-foreground/55 text-[15px] font-light leading-relaxed max-w-sm">
                Full-Stack Software Engineer, Video Editor &amp; GFX Designer. Crafting web systems and visual stories from Surabaya, Indonesia.
              </p>
              <div className="inline-flex items-center gap-2 mt-6 px-3 py-1.5 border border-foreground/15 bg-surface zz-chamfer-sm">
                <span className="w-2 h-2 bg-accent zz-blink" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-foreground/75">
                  Open for Full-time · Internship · Freelance
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right: nav links */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-accent/70 mb-5">
                Navigate
              </p>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-1.5 text-[14px] text-foreground/60 hover:text-accent transition-colors font-medium"
                    >
                      {l.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-px group-hover:translate-x-px group-hover:-translate-y-0.5 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-accent/70 mb-5">
                Connect
              </p>
              <ul className="space-y-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 text-[14px] text-foreground/60 hover:text-accent transition-colors font-medium"
                    >
                      <s.Icon className="w-3.5 h-3.5" />
                      {s.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="https://linkedin.com/in/kelvinmarcello"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[14px] text-foreground/60 hover:text-accent transition-colors font-medium"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:akirabusinessinq@gmail.com"
                    className="group inline-flex items-center gap-1.5 text-[14px] text-foreground/60 hover:text-accent transition-colors font-medium"
                  >
                    Email
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-accent/70 mb-5">
                Built With
              </p>
              <ul className="space-y-2">
                {["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Prisma"].map((t) => (
                  <li key={t} className="text-[12px] text-foreground/45 font-mono">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar with Studio Signal Theme Switcher */}
        <div className="border-t border-border/60 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[12px] text-foreground/40 font-mono">
            © {year} Kelvin Marcello · Handcrafted with Next.js 16
          </p>

          {/* Theme & Studio Signal Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 pr-2 sm:border-r sm:border-border/70">
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-foreground/45">
                Theme:
              </span>
              <ThemeSwitch variant="track" />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-foreground/45 mr-1">
                Signal:
              </span>
              {ACCENT_ORDER.map((key) => {
                const preset = ACCENT_PRESETS[key];
                const isSelected = accent === key;
                const swatchColor = resolvedTheme === "light" ? preset.swatchLight : preset.swatchDark;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setAccent(key)}
                    aria-pressed={isSelected}
                    title={`${preset.name} — ${preset.desc}`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 zz-chamfer-sm text-[10px] font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-accent text-ink border-accent font-bold"
                        : "bg-surface border-border text-foreground/60 hover:border-foreground/40 hover:text-foreground"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 border border-foreground/30"
                      style={{ backgroundColor: swatchColor }}
                    />
                    <span>{preset.tag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[12px] font-mono uppercase tracking-wider text-foreground/45 hover:text-accent transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
