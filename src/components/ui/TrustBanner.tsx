import React from "react";
import { cn } from "@/lib/utils";

const TRUST_POINTS = [
  { value: "24 hours", label: "Free design proof" },
  { value: "Approve first", label: "We start after your OK" },
  { value: "25+", label: "Favor minimum" },
  { value: "Canada-wide", label: "Shipping · GTA pick-up" },
];

export const TrustBanner = ({ className }: { className?: string }) => {
  return (
    <div className={cn("w-full py-8 bg-white border-y border-[var(--color-border-subtle)]", className)}>
      <ul className="max-w-[1280px] mx-auto px-4 md:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {TRUST_POINTS.map((p) => (
          <li key={p.label} className="flex flex-col gap-1">
            <span className="font-serif text-2xl text-[var(--color-accent-emerald)]">{p.value}</span>
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-secondary)]">{p.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
