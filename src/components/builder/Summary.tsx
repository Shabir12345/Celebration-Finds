"use client";

import { motion } from "framer-motion";
import { Edit3, Check } from "lucide-react";
import type { ResolvedSchema, BuilderValues } from "@/lib/builder/types";
import { buildSummary } from "@/lib/builder/display";

interface Props {
  schema: ResolvedSchema;
  values: BuilderValues;
  onEditField: (stepIndex: number) => void;
  isSuccess?: boolean;
}

export function Summary({ schema, values, onEditField, isSuccess }: Props) {
  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-16 space-y-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 12, stiffness: 220 }}
          className="w-20 h-20 rounded-full bg-[var(--color-accent-emerald)] flex items-center justify-center"
        >
          <Check className="w-10 h-10 text-white stroke-[2.5]" />
        </motion.div>
        <div className="space-y-2">
          <h2 className="font-serif text-3xl text-[var(--color-text-primary)]">Added to your bag!</h2>
          <p className="text-sm text-[var(--color-text-tertiary)]">Opening your cart now…</p>
        </div>
      </div>
    );
  }

  const summary = buildSummary(
    schema.steps.flatMap((s) => s.fields),
    values,
  );

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-accent-emerald)]">
          Review &amp; Confirm
        </p>
        <h2 className="font-serif text-3xl text-[var(--color-text-primary)] tracking-tight">
          Your customisations
        </h2>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Take one last look. Any line can be edited before you add it to your bag.
        </p>
      </div>

      <div className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
        {summary.map((line) => {
          const stepIndex = schema.steps.findIndex((s) => s.fields.some((f) => f.key === line.key));
          if (stepIndex < 0) return null;

          return (
            <div key={line.key} className="flex items-start justify-between gap-4 py-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-tertiary)]">
                  {line.label}
                </p>
                <div className="flex items-center gap-3">
                  {line.swatch && (
                    <span
                      className="w-4 h-4 rounded-full border border-black/5 shadow-inner shrink-0"
                      style={{ backgroundColor: line.swatch }}
                    />
                  )}
                  <p className="font-serif text-base text-[var(--color-text-primary)]">{line.display}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onEditField(stepIndex)}
                className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-tertiary)] hover:text-[var(--color-accent-emerald)] luxury-transition"
              >
                <Edit3 className="w-3 h-3" />
                Edit
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
