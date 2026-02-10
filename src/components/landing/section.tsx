import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  title?: string;
  subtitle?: string;
  dark?: boolean;
}

export function Section({ children, className, id, title, subtitle, dark }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "px-4 py-20 md:py-28",
        dark && "bg-dark-900 text-white",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        {(title || subtitle) && (
          <div className="mb-12 text-center md:mb-16">
            {title && (
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={cn(
                  "mx-auto mt-4 max-w-2xl text-lg",
                  dark ? "text-gray-400" : "text-muted-foreground"
                )}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
