"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  const Component = hover ? motion.div : "div";
  const hoverProps = hover
    ? {
        whileHover: { y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" },
        transition: { duration: 0.2 },
      }
    : {};

  return (
    <Component
      className={cn(
        "rounded-xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-md",
        className
      )}
      {...hoverProps}
    >
      {children}
    </Component>
  );
}
