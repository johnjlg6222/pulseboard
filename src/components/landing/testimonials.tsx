"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";
import { Section } from "./section";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { testimonials } from "@/data/landing";

export function Testimonials() {
  return (
    <Section
      title="Ils nous font confiance"
      subtitle="Decouvrez ce que nos clients disent de PulseBoard."
    >
      <StaggerChildren className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <motion.div
            key={t.name}
            variants={staggerItem}
            whileHover={{ rotate: 0.5, scale: 1.02 }}
            className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-100 text-sm font-bold text-mint-700">
                {t.initials}
              </div>
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">
                  {t.role}, {t.company}
                </p>
              </div>
            </div>
            <div className="mt-3 flex gap-0.5">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 italic">
              &ldquo;{t.content}&rdquo;
            </p>
          </motion.div>
        ))}
      </StaggerChildren>
    </Section>
  );
}
