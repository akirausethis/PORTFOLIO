"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import clsx from "clsx";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What services do you offer?",
    answer:
      "I work across two disciplines: Full-Stack Web & Mobile Development (Landing Pages, Company Profiles, E-Commerce, Next.js/React/TypeScript/PostgreSQL apps) and Creative Production (Short-form Video Editing, Motion Graphics, Posters, Instagram Feeds, Event After-Movies, and Photography).",
  },
  {
    question: "What editing & design tools do you work with?",
    answer:
      "For video and motion graphics I use Adobe Premiere Pro, After Effects, CapCut, and Alight Motion. For GFX, posters, and social feeds I use Adobe Photoshop, Canva, Pixellab, and Lightroom — choosing the sharpest tool for each brief and turnaround speed.",
  },
  {
    question: "How do we start a project together?",
    answer:
      "Simply reach out via WhatsApp or the contact form below with a brief overview of your idea, goals, and timeline. We will align on scope, references, and deliverables before kicking off production or development.",
  },
  {
    question: "How does your pricing work?",
    answer:
      "Pricing is tailored to your project's scope, complexity, and timeline. After our initial discovery chat, I provide a clear, transparent fixed-price quote or milestone breakdown so you know the exact investment upfront with zero hidden fees.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Short-form video edits and GFX sets typically take 1–3 days. A custom landing page or company profile takes 3–7 business days, while full-stack web applications or multi-page storefronts generally take 2–4 weeks depending on feature depth.",
  },
  {
    question: "Do you offer revisions?",
    answer:
      "Yes! Every web and creative project includes dedicated revision rounds during design/rough-cut review and final delivery to make sure the finished product matches your vision down to the finest detail.",
  },
  {
    question: "Are domain and hosting included for web builds?",
    answer:
      "I handle complete deployment, cloud hosting setup (Vercel or VPS), SSL security, and domain routing at no extra setup charge. Domain registration and any paid hosting tiers can be set up directly under your own account for 100% ownership.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="py-24 md:py-32 w-full border-t border-border bg-background relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* ── Left Column: Sticky Header & WhatsApp CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            <span className="zz-tag mb-6">FAQ // Intel</span>

            <h2 className="text-4xl sm:text-5xl font-heading font-bold tracking-tight leading-[1.05] mb-5">
              <span className="text-foreground">Frequently </span>
              <span className="text-foreground/35">asked questions</span>
            </h2>

            <p className="text-base sm:text-lg text-foreground/60 font-light leading-relaxed mb-8 max-w-md">
              Haven&apos;t found the answer you&apos;re looking for? Ask me directly via WhatsApp, and I&apos;ll get back to you as soon as possible.
            </p>

            <a
              href="https://wa.me/6282336007731"
              target="_blank"
              rel="noreferrer"
              data-cursor="WHATSAPP"
              className="zz-btn-ghost zz-chamfer-sm inline-flex items-center gap-2.5 px-5 py-3 text-xs font-mono text-foreground group"
            >
              <span>Ask via WhatsApp</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* ── Right Column: ZONE Chamfered Accordion ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="zz-chamfer border border-foreground/15 bg-surface/80 backdrop-blur-sm divide-y divide-border overflow-hidden shadow-[6px_6px_0_rgba(0,0,0,0.45)]">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div
                    key={idx}
                    className={clsx(
                      "transition-colors duration-200",
                      isOpen ? "bg-foreground/[0.025]" : "hover:bg-foreground/[0.015]"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 sm:py-6 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-3.5 pr-2">
                        <span
                          className={clsx(
                            "font-mono text-[11px] font-bold tabular-nums transition-colors",
                            isOpen ? "text-accent" : "text-foreground/30 group-hover:text-foreground/60"
                          )}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base sm:text-[17px] font-semibold text-foreground leading-snug">
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={clsx(
                          "w-8 h-8 sm:w-9 sm:h-9 zz-chamfer-sm flex items-center justify-center shrink-0 transition-all duration-300",
                          isOpen
                            ? "bg-accent text-ink"
                            : "bg-foreground/[0.06] text-foreground/80 group-hover:bg-foreground/[0.12]"
                        )}
                      >
                        <Plus
                          className={clsx(
                            "w-4 h-4 transition-transform duration-300 ease-out",
                            isOpen && "rotate-45"
                          )}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
                            opacity: { duration: 0.2 },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-7 pb-6 pl-12 sm:pl-16 pt-0 text-sm sm:text-base text-foreground/65 leading-relaxed font-light">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
