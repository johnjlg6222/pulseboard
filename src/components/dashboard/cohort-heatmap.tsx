"use client";

import { cn } from "@/lib/utils";
import type { CohortRow } from "@/types/dashboard";

interface CohortHeatmapProps {
  data: CohortRow[];
  type: "retention" | "revenue";
}

function getCellColor(value: number | null): string {
  if (value === null) return "bg-gray-50";
  if (value >= 90) return "bg-mint-500 text-white";
  if (value >= 80) return "bg-mint-400 text-white";
  if (value >= 70) return "bg-mint-300 text-dark-900";
  if (value >= 60) return "bg-mint-200 text-dark-900";
  if (value >= 50) return "bg-mint-100 text-dark-900";
  return "bg-mint-50 text-dark-900";
}

export function CohortHeatmap({ data, type }: CohortHeatmapProps) {
  const months = ["M0", "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11"];

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-white px-3 py-2 text-left font-medium text-muted-foreground">
              Cohorte
            </th>
            <th className="px-3 py-2 text-center font-medium text-muted-foreground">
              Taille
            </th>
            {months.map((m) => (
              <th key={m} className="px-2 py-2 text-center font-medium text-muted-foreground">
                {m}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.cohort} className="border-t">
              <td className="sticky left-0 z-10 bg-white px-3 py-2 font-medium whitespace-nowrap">
                {row.cohort}
              </td>
              <td className="px-3 py-2 text-center text-muted-foreground">
                {row.size}
              </td>
              {row.values.map((value, i) => (
                <td key={i} className="px-1 py-1">
                  <div
                    className={cn(
                      "flex h-8 items-center justify-center rounded text-xs font-medium transition-colors",
                      getCellColor(value)
                    )}
                  >
                    {value !== null ? `${value}%` : ""}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
