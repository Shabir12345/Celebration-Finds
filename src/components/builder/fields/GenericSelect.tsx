"use client";

import { motion } from "framer-motion";
import type { SelectOption } from "@/lib/builder/types";
import { cn } from "@/lib/utils";

interface Props {
  options: SelectOption[];
  value: string;
  onChange: (id: string) => void;
}

export function GenericSelect({ options, value, onChange }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {options.map((o) => {
        const isSelected = value === o.id;
        return (
          <motion.button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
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
                <p className="font-serif text-sm text-[var(--color-text-primary)] leading-tight">{o.label}</p>
                {o.description && (
                  <p className="text-[12px] text-[var(--color-text-tertiary)] leading-snug">{o.description}</p>
                )}
              </div>
              {o.priceModifier ? (
                <span className="shrink-0 text-[11px] tracking-wider text-[var(--color-accent-emerald)]">
                  +${o.priceModifier.toFixed(2)}
                </span>
              ) : null}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
