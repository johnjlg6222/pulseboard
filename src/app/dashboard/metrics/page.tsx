"use client";

import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChartCard } from "@/components/dashboard/chart-card";
import { CustomTooltip } from "@/components/dashboard/custom-tooltip";
import { monthlyMetrics } from "@/data/dashboard";
import { formatCurrency, formatNumber } from "@/lib/utils";

const waterfallData = monthlyMetrics.slice(-12).map((m) => ({
  month: m.month,
  "Nouveau MRR": m.newMrr,
  Expansion: m.expansionMrr,
  Churn: m.churnedMrr,
}));

export default function MetricsPage() {
  return (
    <div className="space-y-6">
      {/* MRR Movements Waterfall */}
      <ChartCard title="Mouvements MRR" subtitle="Nouveau, Expansion et Churn par mois">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={waterfallData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="Nouveau MRR" stackId="a" radius={[4, 4, 0, 0]} animationDuration={800}>
                {waterfallData.map((_, i) => (
                  <Cell key={i} fill="#00B894" />
                ))}
              </Bar>
              <Bar dataKey="Expansion" stackId="a" animationDuration={800}>
                {waterfallData.map((_, i) => (
                  <Cell key={i} fill="#60a5fa" />
                ))}
              </Bar>
              <Bar dataKey="Churn" stackId="a" radius={[0, 0, 4, 4]} animationDuration={800}>
                {waterfallData.map((_, i) => (
                  <Cell key={i} fill="#ef4444" />
                ))}
              </Bar>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      {/* Monthly Metrics Table */}
      <div className="rounded-xl border bg-white shadow-sm">
        <div className="p-5">
          <h3 className="font-semibold">Metriques mensuelles detaillees</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Toutes les metriques SaaS cles, mois par mois
          </p>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="sticky left-0 z-10 bg-white">Mois</TableHead>
                <TableHead className="text-right">MRR</TableHead>
                <TableHead className="text-right">Nouveau</TableHead>
                <TableHead className="text-right">Expansion</TableHead>
                <TableHead className="text-right">Churn</TableHead>
                <TableHead className="text-right">Net New</TableHead>
                <TableHead className="text-right">Clients</TableHead>
                <TableHead className="text-right">Nouveaux</TableHead>
                <TableHead className="text-right">Churned</TableHead>
                <TableHead className="text-right">ARPU</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {monthlyMetrics.map((m) => (
                <TableRow key={m.month}>
                  <TableCell className="sticky left-0 z-10 bg-white font-medium whitespace-nowrap">
                    {m.month}
                  </TableCell>
                  <TableCell className="text-right">{formatCurrency(m.mrr)}</TableCell>
                  <TableCell className="text-right text-mint-600">
                    +{formatCurrency(m.newMrr)}
                  </TableCell>
                  <TableCell className="text-right text-blue-600">
                    +{formatCurrency(m.expansionMrr)}
                  </TableCell>
                  <TableCell className="text-right text-red-500">
                    {formatCurrency(m.churnedMrr)}
                  </TableCell>
                  <TableCell
                    className={`text-right font-medium ${m.netNewMrr >= 0 ? "text-mint-600" : "text-red-500"}`}
                  >
                    {m.netNewMrr >= 0 ? "+" : ""}
                    {formatCurrency(m.netNewMrr)}
                  </TableCell>
                  <TableCell className="text-right">{formatNumber(m.customers)}</TableCell>
                  <TableCell className="text-right text-mint-600">
                    +{m.newCustomers}
                  </TableCell>
                  <TableCell className="text-right text-red-500">
                    -{m.churnedCustomers}
                  </TableCell>
                  <TableCell className="text-right">{formatCurrency(m.arpu)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
