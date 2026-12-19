"use client";

import { useRef, useCallback, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function TiltCard({ children, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useSpring(0, { stiffness: 380, damping: 28 });
  const y = useSpring(0, { stiffness: 380, damping: 28 });

  const rotateX = useTransform(y, [-0.5, 0.5], ["4.5deg", "-4.5deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-4.5deg", "4.5deg"]);

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      x.set(mouseX / rect.width - 0.5);
      y.set(mouseY / rect.height - 0.5);

      el.style.setProperty("--sheen-x", `${(mouseX / rect.width) * 100}%`);
      el.style.setProperty("--sheen-y", `${(mouseY / rect.height) * 100}%`);
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        perspective: 1100,
        transformStyle: "preserve-3d",
      }}
      className={`relative group/tilt ${className ?? ""}`}
    >
      {children}
      {/* Subtle pointer-tracked studio specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background:
            "radial-gradient(360px circle at var(--sheen-x, 50%) var(--sheen-y, 50%), rgba(var(--accent-rgb, 244, 244, 239), 0.14), transparent 65%)",
        }}
      />
    </motion.div>
  );
}
