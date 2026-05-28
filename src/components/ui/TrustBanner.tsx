import React from "react";
import { cn } from "@/lib/utils";

const TRUST_STATS = [
  { value: "250+", label: "Orders Delivered" },
  { value: "★ 4.9", label: "Average Rating" },
  { value: "100%", label: "Handmade in Toronto" },
  { value: "25+", label: "Min. Order · Ships Across Canada" },
];

export const TrustBanner = ({ className }: { className?: string }) => {
  return (
    <div className={cn("w-full py-10 bg-[var(--color-bg-secondary)]/50 border-b border-[var(--color-border-subtle)]/50 overflow-hidden", className)}>
      <div className="container mx-auto px-6">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-text-tertiary)] mb-8">
          Trusted by Brides &amp; Event Planners Across Canada
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
          {TRUST_STATS.map((stat) => (
            <div key={stat.value} className="flex flex-col items-center gap-1">
              <span className="font-serif text-2xl font-bold text-[var(--color-accent-gold)]">
                {stat.value}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-tertiary)]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
