"use client";

import { motion } from "motion/react";
import { Plug, BarChart3, Share2 } from "lucide-react";
import { Section } from "./section";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { howItWorksSteps } from "@/data/landing";

const iconMap: Record<string, React.ElementType> = { Plug, BarChart3, Share2 };

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      title="Comment ca marche"
      subtitle="Trois etapes simples pour transformer vos donnees en insights."
    >
      <StaggerChildren className="relative grid gap-8 md:grid-cols-3 md:gap-12">
        {/* Connecting line */}
        <div className="absolute top-12 right-12 left-12 hidden h-0.5 bg-gradient-to-r from-mint-200 via-mint-400 to-mint-200 md:block" />

        {howItWorksSteps.map((step) => {
          const Icon = iconMap[step.icon];
          return (
            <motion.div
              key={step.step}
              variants={staggerItem}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-mint-500 text-white shadow-lg shadow-mint-500/20">
                {Icon && <Icon className="h-7 w-7" />}
              </div>
              <span className="mt-1 text-xs font-semibold text-mint-600">
                Etape {step.step}
              </span>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 max-w-xs text-muted-foreground">
                {step.description}
              </p>
            </motion.div>
          );
        })}
      </StaggerChildren>
    </Section>
  );
}
