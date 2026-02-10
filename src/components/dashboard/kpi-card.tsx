"use client";

import { motion } from "motion/react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useCountUp } from "@/hooks/use-count-up";
import { formatCurrency, formatPercent, formatNumber } from "@/lib/utils";
import type { KPICard as KPICardType } from "@/types/dashboard";

interface KPICardProps {
  kpi: KPICardType;
  index: number;
}

export function KPICard({ kpi, index }: KPICardProps) {
  const count = useCountUp(kpi.value);

  const formatValue = (v: number) => {
    switch (kpi.format) {
      case "currency":
        return formatCurrency(v);
      case "percent":
        return formatPercent(v);
      default:
        return formatNumber(Math.round(v));
    }
  };

  const trendPositive = kpi.id === "churn" ? kpi.trend < 0 : kpi.trend > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="rounded-xl border bg-white p-5 shadow-sm"
    >
      <p className="text-sm text-muted-foreground">{kpi.title}</p>
      <p className="mt-1 text-2xl font-bold">{formatValue(count)}</p>
      <div className="mt-2 flex items-center gap-1.5">
        {trendPositive ? (
          <TrendingUp className="h-3.5 w-3.5 text-mint-600" />
        ) : (
          <TrendingDown className="h-3.5 w-3.5 text-red-500" />
        )}
        <span
          className={`text-xs font-medium ${trendPositive ? "text-mint-600" : "text-red-500"}`}
        >
          {kpi.trend > 0 ? "+" : ""}
          {kpi.trend}%
        </span>
        <span className="text-xs text-muted-foreground">{kpi.trendLabel}</span>
      </div>

      {/* Sparkline */}
      <div className="mt-3 h-8">
        <svg className="h-full w-full" viewBox={`0 0 ${kpi.sparkline.length * 10} 30`} preserveAspectRatio="none">
          <defs>
            <linearGradient id={`spark-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00B894" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00B894" stopOpacity="0" />
            </linearGradient>
          </defs>
          {(() => {
            const min = Math.min(...kpi.sparkline);
            const max = Math.max(...kpi.sparkline);
            const range = max - min || 1;
            const points = kpi.sparkline
              .map((v, i) => `${i * 10},${30 - ((v - min) / range) * 26}`)
              .join(" ");
            const areaPoints = `0,30 ${points} ${(kpi.sparkline.length - 1) * 10},30`;
            return (
              <>
                <polygon points={areaPoints} fill={`url(#spark-${kpi.id})`} />
                <polyline points={points} fill="none" stroke="#00B894" strokeWidth="1.5" />
              </>
            );
          })()}
        </svg>
      </div>
    </motion.div>
  );
}
