"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { ToastPayload } from "@/components/providers/ModeProvider";

interface ActiveToast extends ToastPayload {
  id: number;
}

export default function StudioToast() {
  const [toast, setToast] = useState<ActiveToast | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast(null);
  }, []);

  useEffect(() => {
    const handleToast = (e: Event) => {
      const detail = (e as CustomEvent<ToastPayload>).detail;
      if (!detail?.message) return;
      if (timerRef.current) clearTimeout(timerRef.current);
      const id = Date.now();
      setToast({ id, tag: detail.tag || "SYSTEM", message: detail.message });
      timerRef.current = setTimeout(() => {
        setToast((curr) => (curr?.id === id ? null : curr));
      }, 3200);
    };

    window.addEventListener("studio-toast", handleToast);
    return () => {
      window.removeEventListener("studio-toast", handleToast);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[260] pointer-events-none px-4 w-full max-w-md flex justify-center"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto relative overflow-hidden zz-chamfer-sm bg-surface/95 backdrop-blur-xl border border-foreground/20 shadow-[6px_6px_0_rgba(0,0,0,0.65)] pl-3.5 pr-2.5 py-2.5 flex items-center gap-3 max-w-full"
          >
            {/* Left accent bar */}
            <span className="w-1.5 h-6 bg-accent shrink-0" aria-hidden="true" />

            <div className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2.5">
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-accent shrink-0">
                {toast.tag}
              </span>
              <span className="text-xs sm:text-[13px] text-foreground/85 font-medium truncate">
                {toast.message}
              </span>
            </div>

            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss notification"
              className="p-1 text-foreground/40 hover:text-foreground transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Countdown progress underline */}
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 3.2, ease: "linear" }}
              style={{ transformOrigin: "left" }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent/80"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
