export interface KPICard {
  id: string;
  title: string;
  value: number;
  format: "currency" | "percent" | "number";
  trend: number;
  trendLabel: string;
  sparkline: number[];
}

export interface RevenueDataPoint {
  month: string;
  mrr: number;
  arr: number;
}

export interface CustomerDataPoint {
  month: string;
  newCustomers: number;
  churnedCustomers: number;
  totalCustomers: number;
}

export interface PlanDistribution {
  plan: string;
  revenue: number;
  customers: number;
  color: string;
}

export interface MonthlyMetric {
  month: string;
  mrr: number;
  newMrr: number;
  expansionMrr: number;
  churnedMrr: number;
  netNewMrr: number;
  customers: number;
  newCustomers: number;
  churnedCustomers: number;
  arpu: number;
}

export interface CohortRow {
  cohort: string;
  size: number;
  values: (number | null)[];
}

export interface CohortData {
  type: "retention" | "revenue";
  rows: CohortRow[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  initials: string;
}

export interface PricingPlan {
  name: string;
  price: number;
  priceAnnual: number;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}
