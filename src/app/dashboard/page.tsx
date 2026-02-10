"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { KPICard } from "@/components/dashboard/kpi-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { CustomTooltip } from "@/components/dashboard/custom-tooltip";
import { kpis, revenueData, planDistribution, customerData } from "@/data/dashboard";

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((kpi, i) => (
          <KPICard key={kpi.id} kpi={kpi} index={i} />
        ))}
      </div>

      {/* Revenue Trend */}
      <ChartCard title="Evolution du MRR" subtitle="18 derniers mois">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="mrrGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00B894" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00B894" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="mrr"
                name="MRR"
                stroke="#00B894"
                strokeWidth={2}
                fill="url(#mrrGradient)"
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue by Plan */}
        <ChartCard title="Revenue par plan" subtitle="Distribution actuelle">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={planDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="plan" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" name="Revenue" radius={[6, 6, 0, 0]} animationDuration={800}>
                  {planDistribution.map((entry) => (
                    <rect key={entry.plan} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* Customer Growth */}
        <ChartCard title="Croissance clients" subtitle="Nouveaux vs churned">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={customerData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <Tooltip content={<CustomTooltip currency={false} />} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="newCustomers"
                  name="Nouveaux"
                  stroke="#00B894"
                  fill="#00B894"
                  fillOpacity={0.2}
                  animationDuration={800}
                />
                <Area
                  type="monotone"
                  dataKey="churnedCustomers"
                  name="Churned"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.1}
                  animationDuration={800}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
