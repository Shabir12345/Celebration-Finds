"use client";

import { motion } from "framer-motion";
import type { DesignStyleOption } from "@/lib/builder/types";
import { cn } from "@/lib/utils";

interface Props {
  options: DesignStyleOption[];
  value: string;
  onChange: (id: string) => void;
}

const VIBE_PATTERN: Record<DesignStyleOption["vibe"], string> = {
  botanical: "radial-gradient(ellipse at top left, #A6BBA0 0%, #F5F0EB 70%)",
  classic:   "linear-gradient(180deg, #F5F0EB 0%, #EBE0CA 100%)",
  modern:    "linear-gradient(180deg, #FFFFFF 0%, #EBE6DF 100%)",
  romantic:  "radial-gradient(ellipse at top right, #F2D8D5 0%, #FFF8F1 70%)",
  minimal:   "linear-gradient(180deg, #FDFBF7 0%, #F5F0EB 100%)",
  playful:   "linear-gradient(135deg, #F2D8D5 0%, #BFD7E4 50%, #EBE0CA 100%)",
};

export function DesignStylePicker({ options, value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {options.map((d) => {
        const isSelected = value === d.id;
        return (
          <motion.button
            key={d.id}
            type="button"
            onClick={() => onChange(d.id)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            aria-pressed={isSelected}
            className={cn(
              "text-left border rounded-lg luxury-transition overflow-hidden bg-white",
              isSelected
                ? "border-[var(--color-accent-emerald)] shadow-md ring-1 ring-[var(--color-accent-emerald)]/30"
                : "border-[var(--color-border-subtle)] hover:border-[var(--color-text-secondary)]/40",
            )}
          >
            <div className="aspect-[3/2] w-full" style={{ background: VIBE_PATTERN[d.vibe] }} />
            <div className="p-3 space-y-0.5">
              <p className="font-serif text-sm text-[var(--color-text-primary)] leading-tight">{d.name}</p>
              {d.description && (
                <p className="text-[11px] text-[var(--color-text-tertiary)] leading-snug">{d.description}</p>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
