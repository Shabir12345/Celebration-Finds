"use client";

import { motion } from "framer-motion";
import type { FontOption } from "@/lib/builder/types";
import { cn } from "@/lib/utils";

interface Props {
  options: FontOption[];
  value: string;
  onChange: (id: string) => void;
  /** Sample text to render in the chosen font — defaults to a romantic placeholder */
  sample?: string;
}

export function FontPicker({ options, value, onChange, sample = "Sarah & Mark" }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((f) => {
        const isSelected = value === f.id;
        return (
          <motion.button
            key={f.id}
            type="button"
            onClick={() => onChange(f.id)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            aria-pressed={isSelected}
            className={cn(
              "flex items-center justify-between gap-4 p-4 border rounded-lg luxury-transition bg-white text-left",
              isSelected
                ? "border-[var(--color-accent-emerald)] shadow-md ring-1 ring-[var(--color-accent-emerald)]/30"
                : "border-[var(--color-border-subtle)] hover:border-[var(--color-text-secondary)]/40",
            )}
          >
            <span
              className="text-xl text-[var(--color-text-primary)] truncate"
              style={{ fontFamily: f.fontFamily, fontStyle: f.italic ? "italic" : "normal", fontWeight: f.weight ?? 400 }}
            >
              {sample}
            </span>
            <span className="shrink-0 text-[10px] uppercase tracking-widest text-[var(--color-text-tertiary)]">
              {f.name}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
