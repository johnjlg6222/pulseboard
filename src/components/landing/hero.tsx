"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroContent } from "@/data/landing";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-dark-900 px-4 pt-32 pb-20 md:pt-40 md:pb-32">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-mint-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-mint-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl"
          >
            {heroContent.headline}{" "}
            <span className="text-mint-500">{heroContent.headlineAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 md:text-xl"
          >
            {heroContent.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-mint-500 px-8 text-white hover:bg-mint-600"
            >
              <Link href="/dashboard">
                {heroContent.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-white/5 hover:text-white"
            >
              <Link href="/dashboard">
                <Play className="mr-2 h-4 w-4" />
                {heroContent.ctaSecondary}
              </Link>
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-col items-center gap-3"
          >
            <div className="flex -space-x-2">
              {["bg-mint-500", "bg-blue-500", "bg-purple-500", "bg-orange-500", "bg-pink-500"].map(
                (bg, i) => (
                  <div
                    key={i}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-dark-900 text-xs font-semibold text-white ${bg}`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                )
              )}
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-gray-500">{heroContent.socialProof}</p>
          </motion.div>
        </div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 md:mt-20"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-sm"
            style={{ perspective: "1000px" }}
          >
            <div className="border-b border-white/10 p-3">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                <div className="h-3 w-3 rounded-full bg-green-500/60" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 p-4 md:gap-4 md:p-6">
              {[
                { label: "MRR", value: "42 350 EUR", trend: "+8.2%" },
                { label: "Clients", value: "176", trend: "+5.4%" },
                { label: "Churn", value: "3.2%", trend: "-0.5%" },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border border-white/10 bg-white/5 p-3 md:p-4"
                >
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="mt-1 text-lg font-bold text-white md:text-xl">{kpi.value}</p>
                  <p className={`mt-1 text-xs ${kpi.trend.startsWith("-") ? "text-mint-400" : "text-mint-400"}`}>
                    {kpi.trend}
                  </p>
                </div>
              ))}
            </div>
            <div className="px-4 pb-4 md:px-6 md:pb-6">
              <div className="h-32 rounded-lg border border-white/10 bg-white/5 md:h-48">
                <svg className="h-full w-full" viewBox="0 0 400 150" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="heroGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00B894" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#00B894" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,120 C50,110 80,90 120,85 C160,80 200,70 240,55 C280,40 320,30 360,20 L400,15 L400,150 L0,150 Z"
                    fill="url(#heroGradient)"
                  />
                  <path
                    d="M0,120 C50,110 80,90 120,85 C160,80 200,70 240,55 C280,40 320,30 360,20 L400,15"
                    fill="none"
                    stroke="#00B894"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
