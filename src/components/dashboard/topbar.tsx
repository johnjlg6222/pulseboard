"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const breadcrumbMap: Record<string, string> = {
  "/dashboard": "Vue d'ensemble",
  "/dashboard/metrics": "Metriques",
  "/dashboard/cohorts": "Cohortes",
};

export function Topbar() {
  const pathname = usePathname();
  const title = breadcrumbMap[pathname] || "Dashboard";

  return (
    <header className="flex h-14 items-center justify-between border-b bg-white px-4 lg:px-6">
      <div className="flex items-center gap-3 pl-10 lg:pl-0">
        <h1 className="text-lg font-semibold">{title}</h1>
        <Badge variant="secondary" className="text-xs">
          Mode Demo
        </Badge>
      </div>

      <Link
        href="/"
        className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Retour au site
      </Link>
    </header>
  );
}
