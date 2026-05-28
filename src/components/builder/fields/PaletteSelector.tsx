"use client";

import { motion } from "framer-motion";
import type { PaletteOption } from "@/lib/builder/types";
import { cn } from "@/lib/utils";

interface Props {
  options: PaletteOption[];
  value: string;
  onChange: (id: string) => void;
}

export function PaletteSelector({ options, value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {options.map((p) => {
        const isSelected = value === p.id;
        return (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            aria-pressed={isSelected}
            className={cn(
              "group relative text-left p-4 border rounded-lg luxury-transition bg-white",
              isSelected
                ? "border-[var(--color-accent-emerald)] shadow-md ring-1 ring-[var(--color-accent-emerald)]/30"
                : "border-[var(--color-border-subtle)] hover:border-[var(--color-text-secondary)]/40",
            )}
          >
            <div className="flex items-center gap-2 mb-3">
              <span
                className="w-7 h-7 rounded-full border border-black/5 shadow-inner"
                style={
                  p.ribbon.hex2
                    ? { background: `linear-gradient(135deg, ${p.ribbon.hex} 50%, ${p.ribbon.hex2} 50%)` }
                    : { backgroundColor: p.ribbon.hex }
                }
              />
              <span
                className="w-5 h-5 rounded-full border border-black/5 shadow-inner"
                style={{ backgroundColor: p.accent.hex }}
              />
              <span
                className="w-4 h-4 rounded-full border border-black/5 shadow-inner"
                style={{ backgroundColor: p.background.hex }}
              />
            </div>
            <p className="font-serif text-sm text-[var(--color-text-primary)] leading-tight">{p.name}</p>
            {p.description && (
              <p className="text-[11px] text-[var(--color-text-tertiary)] mt-1 leading-snug line-clamp-2">
                {p.description}
              </p>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
