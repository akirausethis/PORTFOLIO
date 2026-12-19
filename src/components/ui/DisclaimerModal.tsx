"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { useEffect } from "react";

interface DisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DisclaimerModal({ isOpen, onClose, onConfirm }: DisclaimerModalProps) {
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="disclaimer-title"
          className="fixed inset-0 z-[200] flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative w-full max-w-md bg-surface border border-foreground/20 zz-chamfer p-8 shadow-[10px_10px_0_rgba(0,0,0,0.85)] flex flex-col items-center text-center z-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close disclaimer"
              className="absolute top-4 right-4 p-1.5 border border-border text-foreground/50 hover:text-accent hover:border-accent transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-14 h-14 bg-accent text-ink zz-chamfer-sm flex items-center justify-center mb-5 shadow-[4px_4px_0_var(--accent-2)]">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent/70 mb-1.5">
              REPOSITORY NOTICE
            </span>

            <h3 id="disclaimer-title" className="text-3xl font-heading font-black tracking-tight mb-4 text-foreground">
              DO NOT STEAL!
            </h3>

            <p className="text-sm sm:text-base text-foreground/70 mb-8 leading-relaxed">
              This source code is provided for portfolio review purposes only.{" "}
              <strong className="text-foreground">GIVE CREDITS — ALL RIGHTS RESERVED.</strong> Please do not copy, redistribute, or claim this work as your own.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-6 zz-btn-ghost zz-chamfer-sm text-xs font-mono text-foreground cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                className="flex-1 py-3 px-6 zz-btn font-heading text-sm cursor-pointer"
              >
                <span>I Understand</span>
                <SiGithub className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
