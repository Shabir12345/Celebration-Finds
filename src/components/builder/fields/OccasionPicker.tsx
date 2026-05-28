"use client";

import { motion } from "framer-motion";
import type { OccasionOption } from "@/lib/builder/types";
import { cn } from "@/lib/utils";

interface Props {
  options: OccasionOption[];
  value: string;
  onChange: (id: string) => void;
}

export function OccasionPicker({ options, value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {options.map((o) => {
        const isSelected = value === o.id;
        return (
          <motion.button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            aria-pressed={isSelected}
            className={cn(
              "flex flex-col items-center gap-2 p-4 border rounded-lg luxury-transition bg-white text-center",
              isSelected
                ? "border-[var(--color-accent-emerald)] shadow-md ring-1 ring-[var(--color-accent-emerald)]/30"
                : "border-[var(--color-border-subtle)] hover:border-[var(--color-text-secondary)]/40",
            )}
          >
            <span className="text-2xl" aria-hidden>{o.emoji}</span>
            <span className="font-serif text-sm text-[var(--color-text-primary)] leading-tight">{o.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
