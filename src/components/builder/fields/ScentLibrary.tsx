"use client";

import { motion } from "framer-motion";
import type { ScentOption } from "@/lib/builder/types";
import { cn } from "@/lib/utils";

interface Props {
  options: ScentOption[];
  value: string;
  onChange: (id: string) => void;
}

const FAMILY_LABELS: Record<ScentOption["family"], string> = {
  floral:   "Floral",
  woody:    "Woody",
  fresh:    "Fresh",
  warm:     "Warm",
  gourmand: "Gourmand",
  citrus:   "Citrus",
};

export function ScentLibrary({ options, value, onChange }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {options.map((s) => {
        const isSelected = value === s.id;
        return (
          <motion.button
            key={s.id}
            type="button"
            onClick={() => onChange(s.id)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            aria-pressed={isSelected}
            className={cn(
              "text-left p-4 border rounded-lg luxury-transition bg-white",
              isSelected
                ? "border-[var(--color-accent-emerald)] shadow-md ring-1 ring-[var(--color-accent-emerald)]/30"
                : "border-[var(--color-border-subtle)] hover:border-[var(--color-text-secondary)]/40",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="font-serif text-base text-[var(--color-text-primary)] leading-tight">{s.name}</p>
                <p className="text-[11px] text-[var(--color-text-tertiary)]">{s.notes}</p>
              </div>
              <span className="shrink-0 text-[9px] font-bold uppercase tracking-widest text-[var(--color-accent-emerald)] bg-[var(--color-bg-secondary)] px-2 py-1 rounded-sm">
                {FAMILY_LABELS[s.family]}
              </span>
            </div>
            {s.description && (
              <p className="text-[12px] text-[var(--color-text-secondary)] mt-2 italic leading-snug">{s.description}</p>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
