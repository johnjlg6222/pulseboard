"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartCard } from "@/components/dashboard/chart-card";
import { CohortHeatmap } from "@/components/dashboard/cohort-heatmap";
import { cohortRetention, cohortRevenue } from "@/data/dashboard";

export default function CohortsPage() {
  const [type, setType] = useState<"retention" | "revenue">("retention");

  return (
    <div className="space-y-6">
      <ChartCard
        title="Analyse de cohortes"
        subtitle="Retention et revenue par cohorte mensuelle"
      >
        <Tabs
          value={type}
          onValueChange={(v) => setType(v as "retention" | "revenue")}
          className="mb-4"
        >
          <TabsList>
            <TabsTrigger value="retention">Retention Clients</TabsTrigger>
            <TabsTrigger value="revenue">Retention Revenue</TabsTrigger>
          </TabsList>
        </Tabs>

        <CohortHeatmap
          data={type === "retention" ? cohortRetention : cohortRevenue}
          type={type}
        />
      </ChartCard>
    </div>
  );
}
