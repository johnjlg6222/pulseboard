"use client";

import { motion } from "motion/react";
import { Activity, Users, FileText, UserPlus, Bell } from "lucide-react";
import { Section } from "./section";
import { GlassCard } from "@/components/ui/glass-card";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { features } from "@/data/landing";

const iconMap: Record<string, React.ElementType> = {
  Activity,
  Users,
  FileText,
  UserPlus,
  Bell,
};

export function Features() {
  return (
    <Section
      id="features"
      title="Tout ce dont vous avez besoin"
      subtitle="Des outils puissants pour piloter votre SaaS avec precision."
      className="bg-surface-50"
    >
      <StaggerChildren className="grid gap-6 md:grid-cols-3">
        {features.map((feature, i) => {
          const Icon = iconMap[feature.icon];
          return (
            <motion.div
              key={feature.title}
              variants={staggerItem}
              className={i >= 3 ? "md:col-span-1 md:mx-auto md:max-w-sm lg:col-span-1" : ""}
            >
              <GlassCard className="h-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint-50 text-mint-600">
                  {Icon && <Icon className="h-5 w-5" />}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
      </StaggerChildren>
    </Section>
  );
}
