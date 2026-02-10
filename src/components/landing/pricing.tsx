"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section } from "./section";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { pricingPlans } from "@/data/landing";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <Section
      id="pricing"
      title="Tarifs simples et transparents"
      subtitle="Commencez gratuitement, evoluez quand vous en avez besoin."
    >
      {/* Toggle */}
      <div className="mb-10 flex items-center justify-center gap-3">
        <span className={cn("text-sm font-medium", !annual && "text-foreground", annual && "text-muted-foreground")}>
          Mensuel
        </span>
        <button
          onClick={() => setAnnual(!annual)}
          className={cn(
            "relative h-6 w-11 rounded-full transition-colors",
            annual ? "bg-mint-500" : "bg-gray-300"
          )}
        >
          <motion.div
            className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm"
            animate={{ x: annual ? 20 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        </button>
        <span className={cn("text-sm font-medium", annual && "text-foreground", !annual && "text-muted-foreground")}>
          Annuel{" "}
          <Badge variant="secondary" className="ml-1 bg-mint-50 text-mint-700">
            -20%
          </Badge>
        </span>
      </div>

      <StaggerChildren className="grid gap-6 md:grid-cols-3">
        {pricingPlans.map((plan) => {
          const price = annual ? plan.priceAnnual : plan.price;
          return (
            <motion.div
              key={plan.name}
              variants={staggerItem}
              className={cn(
                "relative rounded-xl border bg-white p-6 shadow-sm",
                plan.popular && "scale-[1.02] border-mint-500 shadow-lg shadow-mint-500/10 md:scale-105"
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-mint-500 text-white">
                  Populaire
                </Badge>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{price}</span>
                <span className="text-muted-foreground">EUR</span>
                {price > 0 && <span className="text-sm text-muted-foreground">/mois</span>}
              </div>
              <Button
                asChild
                className={cn(
                  "mt-6 w-full",
                  plan.popular
                    ? "bg-mint-500 text-white hover:bg-mint-600"
                    : "bg-dark-900 text-white hover:bg-dark-800"
                )}
              >
                <Link href="/dashboard">{plan.cta}</Link>
              </Button>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </StaggerChildren>
    </Section>
  );
}
