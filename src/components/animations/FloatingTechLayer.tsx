"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  TechBrandIcon,
  TECH_BRAND_META,
  type TechBrandId,
} from "@/components/icons/TechBrandIcons";

export type FloatAnimation = "y" | "y-reverse" | "diag" | "orbit" | "tilt";

export interface FloatingTechItem {
  id: TechBrandId;
  /** Tailwind positioning classes (strictly outer margins/corners to avoid text overlap) */
  position: string;
  /** Visual size preset */
  size?: "sm" | "md" | "lg";
  /** Animation keyframe variant */
  animation?: FloatAnimation;
  /** Animation duration in seconds (keep slow: 11-22s for premium feel) */
  duration?: number;
  /** Delay in seconds */
  delay?: number;
  /** Responsive visibility classes (e.g. "hidden lg:flex") */
  visibility?: string;
  /** Subtle mouse parallax factor (desktop only) */
  parallax?: number;
  /** Base opacity (0.45 - 0.85) */
  opacity?: number;
}

interface FloatingTechLayerProps {
  items: FloatingTechItem[];
  enableParallax?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<FloatingTechItem["size"]>, { box: string; icon: string }> = {
  sm: { box: "w-10 h-10 rounded-xl", icon: "w-5 h-5" },
  md: { box: "w-12 h-12 rounded-2xl", icon: "w-6 h-6" },
  lg: { box: "w-14 h-14 rounded-2xl", icon: "w-7 h-7" },
};

const ANIM_CLASSES: Record<FloatAnimation, string> = {
  y: "animate-brayon-float-y",
  "y-reverse": "animate-brayon-float-y-reverse",
  diag: "animate-brayon-float-diag",
  orbit: "animate-brayon-float-orbit",
  tilt: "animate-brayon-float-tilt",
};

export function FloatingTechLayer({
  items,
  enableParallax = true,
}: FloatingTechLayerProps) {
  const shouldReduceMotion = useReducedMotion();
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enableParallax || shouldReduceMotion) return;
    if (typeof window === "undefined") return;
    // Skip mouse parallax on coarse touch devices (mobile/tablet)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const el = layerRef.current;
    if (!el) return;

    let rafId = 0;
    const handleMove = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--parallax-x", `${(nx * 24).toFixed(2)}px`);
        el.style.setProperty("--parallax-y", `${(ny * 20).toFixed(2)}px`);
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enableParallax, shouldReduceMotion]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      style={
        {
          "--parallax-x": "0px",
          "--parallax-y": "0px",
        } as React.CSSProperties
      }
    >
      {items.map((item, idx) => {
        const meta = TECH_BRAND_META[item.id];
        const sizeCls = SIZE_CLASSES[item.size || "md"];
        const animCls = shouldReduceMotion ? "" : ANIM_CLASSES[item.animation || "y"];
        const parallaxFactor = shouldReduceMotion ? 0 : item.parallax ?? 0.5;
        const opacity = item.opacity ?? 0.72;

        return (
          <div
            key={`${item.id}-${idx}`}
            className={`absolute ${item.position} ${item.visibility || "flex"} items-center justify-center will-change-transform`}
            style={{
              transform: parallaxFactor
                ? `translate3d(calc(var(--parallax-x) * ${parallaxFactor}), calc(var(--parallax-y) * ${parallaxFactor}), 0)`
                : undefined,
              transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity } : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity, scale: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.7,
                delay: Math.min((item.delay ?? idx * 0.08) * 0.35, 0.5),
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              <div
                title={meta.name}
                className={`${sizeCls.box} ${animCls} flex items-center justify-center bg-[#0a1224]/75 border border-white/[0.09] backdrop-blur-sm`}
                style={
                  {
                    "--float-duration": `${item.duration ?? 14}s`,
                    "--float-delay": `${item.delay ?? 0}s`,
                    boxShadow: `0 0 26px ${meta.glow}, inset 0 1px 0 rgba(255,255,255,0.06)`,
                  } as React.CSSProperties
                }
              >
                <TechBrandIcon id={item.id} className={sizeCls.icon} />
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

export default FloatingTechLayer;
