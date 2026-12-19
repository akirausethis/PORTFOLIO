"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import { SiInstagram, SiGithub } from "@icons-pack/react-simple-icons";
import { emitStudioToast } from "@/components/providers/ModeProvider";

const EMAIL = "akirabusinessinq@gmail.com";

const QUICK_TOPICS = [
  "Web Development",
  "Video Editing & Reels",
  "Motion Graphics & GFX",
  "Full-Time / Internship",
  "Just Saying Hi",
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handlePackageSelect = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setFormData((prev) => ({ ...prev, subject: customEvent.detail }));
      }
    };
    window.addEventListener("select-package", handlePackageSelect);
    return () => window.removeEventListener("select-package", handlePackageSelect);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      emitStudioToast({
        tag: "COPIED // EMAIL",
        message: `${EMAIL} copied to clipboard`,
      });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to send message");
      }

      setSuccess(true);
      emitStudioToast({
        tag: "SENT // INQUIRY",
        message: "Message delivered! Kelvin will get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-28 md:py-32 w-full border-t border-border bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Side: Contact Form */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="zz-tag mb-6">10 // Start a Conversation</span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-medium tracking-tight text-foreground mb-5">
              Let&apos;s build something <span className="text-foreground/30">great together.</span>
            </h2>
            <p className="text-lg sm:text-xl text-foreground/65 font-light mb-10 max-w-2xl leading-relaxed">
              Have a web build, video edit, or creative collaboration in mind? Pick a quick topic or drop your brief below.
            </p>

            {/* Quick Inquiry Presets */}
            <div className="mb-8 max-w-2xl">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-foreground/45 mb-3">
                Quick Topic Preset
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_TOPICS.map((topic) => {
                  const isActive = formData.subject === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, subject: topic }))}
                      className={`px-3.5 py-1.5 zz-chamfer-sm text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                        isActive
                          ? "bg-accent text-ink border-accent font-bold shadow-[3px_3px_0_var(--accent-2)]"
                          : "bg-surface/60 border-border text-foreground/65 hover:border-accent/60 hover:text-foreground"
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7 max-w-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div className="group">
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-mono font-bold tracking-[0.16em] text-foreground/50 uppercase mb-2.5 group-focus-within:text-accent transition-colors"
                  >
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-transparent border-b-2 border-border py-3 px-0 focus:outline-none focus:border-accent transition-colors placeholder:text-foreground/25 text-base sm:text-lg"
                  />
                </div>
                <div className="group">
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-mono font-bold tracking-[0.16em] text-foreground/50 uppercase mb-2.5 group-focus-within:text-accent transition-colors"
                  >
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@domain.com"
                    className="w-full bg-transparent border-b-2 border-border py-3 px-0 focus:outline-none focus:border-accent transition-colors placeholder:text-foreground/25 text-base sm:text-lg"
                  />
                </div>
              </div>

              <div className="group">
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-mono font-bold tracking-[0.16em] text-foreground/50 uppercase mb-2.5 group-focus-within:text-accent transition-colors"
                >
                  Subject <span className="text-red-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry"
                  className="w-full bg-transparent border-b-2 border-border py-3 px-0 focus:outline-none focus:border-accent transition-colors placeholder:text-foreground/25 text-base sm:text-lg"
                />
              </div>

              <div className="group">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-mono font-bold tracking-[0.16em] text-foreground/50 uppercase mb-2.5 group-focus-within:text-accent transition-colors"
                >
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, goals, or timeline..."
                  rows={5}
                  className="w-full bg-transparent border-b-2 border-border py-3 px-0 focus:outline-none focus:border-accent transition-colors placeholder:text-foreground/25 text-base sm:text-lg resize-none"
                />
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center space-x-2.5 text-red-400 text-sm p-4 bg-red-500/10 border border-red-500/25 zz-chamfer-sm"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
                {success && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center space-x-2.5 text-accent text-sm p-4 bg-accent/10 border border-accent/35 zz-chamfer-sm font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Message sent successfully! I&apos;ll be in touch soon.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <span className="zz-btn-shadow w-full md:w-auto">
                <button
                  type="submit"
                  disabled={isSubmitting || !formData.name || !formData.email || !formData.message}
                  data-cursor="SEND"
                  className="zz-btn group px-9 py-4 w-full md:w-auto font-heading text-base disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </span>
            </form>
          </motion.div>
        </div>

        {/* Right Side: Direct Links */}
        <div className="lg:col-span-5 lg:pl-14 lg:border-l lg:border-border mt-8 lg:mt-0 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            <div>
              <h3 className="text-[11px] font-mono font-bold tracking-[0.2em] text-accent/80 uppercase mb-5">
                Direct Channels
              </h3>
              <div className="space-y-4">
                <div className="group flex items-center justify-between p-4 border border-border zz-chamfer-sm bg-surface/60 hover:border-accent hover:shadow-[5px_5px_0_var(--accent-2)] transition-all">
                  <a href={`mailto:${EMAIL}`} className="flex items-center space-x-4 flex-1 min-w-0">
                    <div className="p-3 bg-foreground/[0.06] group-hover:bg-accent group-hover:text-ink transition-colors text-foreground shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading font-bold text-base text-foreground tracking-wide">Email</p>
                      <p className="text-xs sm:text-sm font-mono text-foreground/60 truncate">{EMAIL}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    data-cursor="COPY"
                    className="ml-3 w-9 h-9 flex items-center justify-center border border-border text-foreground/50 hover:text-ink hover:bg-accent hover:border-accent transition-all shrink-0 cursor-pointer"
                    title={copied ? "Copied!" : "Copy email"}
                    aria-label="Copy email address"
                  >
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.span
                          key="check"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Check className="w-4 h-4" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Copy className="w-4 h-4" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                <a
                  href="https://wa.me/6282336007731"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="WHATSAPP"
                  className="group flex items-center justify-between p-4 border border-border zz-chamfer-sm bg-surface/60 hover:border-accent hover:shadow-[5px_5px_0_var(--accent-2)] transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-foreground/[0.06] group-hover:bg-accent group-hover:text-ink transition-colors text-foreground">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-base text-foreground tracking-wide">WhatsApp</p>
                      <p className="text-xs sm:text-sm font-mono text-foreground/60">+62 823-3600-7731</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-accent transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-[11px] font-mono font-bold tracking-[0.2em] text-accent/80 uppercase mb-5">
                Socials
              </h3>
              <div className="space-y-4">
                <a
                  href="https://instagram.com/vinworkspace"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="INSTAGRAM"
                  className="group flex items-center justify-between p-4 border border-border zz-chamfer-sm bg-surface/60 hover:border-accent hover:shadow-[5px_5px_0_var(--accent-2)] transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-foreground/[0.06] group-hover:bg-accent group-hover:text-ink transition-colors text-foreground">
                      <SiInstagram className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-base text-foreground tracking-wide">Instagram</p>
                      <p className="text-xs sm:text-sm font-mono text-foreground/60">@vinworkspace</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-accent transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <a
                  href="https://github.com/akirausethis"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="GITHUB"
                  className="group flex items-center justify-between p-4 border border-border zz-chamfer-sm bg-surface/60 hover:border-accent hover:shadow-[5px_5px_0_var(--accent-2)] transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-foreground/[0.06] group-hover:bg-accent group-hover:text-ink transition-colors text-foreground">
                      <SiGithub className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-base text-foreground tracking-wide">GitHub</p>
                      <p className="text-xs sm:text-sm font-mono text-foreground/60">@akirausethis</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-accent transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
