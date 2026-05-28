"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ColorOption } from "@/lib/builder/types";
import { cn } from "@/lib/utils";

interface Props {
  options: ColorOption[];
  value: string;
  onChange: (id: string) => void;
}

export function SwatchPicker({ options, value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((c) => {
        const isSelected = value === c.id;
        const isDark = isHexDark(c.hex);
        return (
          <motion.button
            key={c.id}
            type="button"
            onClick={() => !c.outOfStock && onChange(c.id)}
            disabled={c.outOfStock}
            whileTap={{ scale: 0.92 }}
            aria-label={c.name}
            aria-pressed={isSelected}
            className={cn(
              "relative flex flex-col items-center gap-2 group",
              c.outOfStock && "opacity-40 cursor-not-allowed",
            )}
          >
            <span
              className={cn(
                "w-12 h-12 rounded-full border luxury-transition shadow-inner",
                isSelected
                  ? "border-[var(--color-accent-emerald)] ring-2 ring-offset-2 ring-[var(--color-accent-emerald)]"
                  : "border-black/5 group-hover:scale-105",
              )}
              style={
                c.hex2
                  ? { background: `linear-gradient(135deg, ${c.hex} 50%, ${c.hex2} 50%)` }
                  : { backgroundColor: c.hex }
              }
            >
              {isSelected && (
                <Check
                  className={cn(
                    "absolute inset-0 m-auto w-4 h-4",
                    isDark ? "text-white" : "text-[var(--color-text-primary)]",
                  )}
                />
              )}
            </span>
            <span className="text-[11px] text-[var(--color-text-secondary)] tracking-wide max-w-[5rem] text-center leading-tight">
              {c.name}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

function isHexDark(hex: string): boolean {
  const v = hex.replace("#", "");
  if (v.length < 6) return false;
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  // perceived luminance
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}
