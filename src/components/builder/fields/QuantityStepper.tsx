"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { QuantityTier } from "@/lib/builder/types";
import { cn } from "@/lib/utils";

interface Props {
  value: number;
  onChange: (v: number) => void;
  minQuantity: number;
  tiers: QuantityTier[];
}

export function QuantityStepper({ value, onChange, minQuantity, tiers }: Props) {
  const [inputDraft, setInputDraft] = useState<string | null>(null);

  const safeValue   = Number.isFinite(value) && value >= minQuantity ? value : minQuantity;
  const sortedTiers = [...tiers].sort((a, b) => a.minQty - b.minQty);
  const activeTier  = [...sortedTiers].reverse().find((t) => safeValue >= t.minQty);
  const nextTier    = sortedTiers.find((t) => t.minQty > safeValue);

  const commit = (raw: number) => {
    const clamped = Math.max(minQuantity, Math.floor(Number.isFinite(raw) ? raw : minQuantity));
    onChange(clamped);
  };

  const displayValue = inputDraft ?? String(safeValue);

  // Quick-pick chips: show all tier thresholds that are ≥ minQuantity
  const chips = Array.from(new Set([minQuantity, ...sortedTiers.map((t) => t.minQty)])).filter(
    (q) => q >= minQuantity,
  );

  return (
    <div className="space-y-5">
      {/* Number input row */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setInputDraft(null);
            commit(safeValue - 1);
          }}
          disabled={safeValue <= minQuantity}
          aria-label="Decrease quantity"
          className="w-10 h-10 flex items-center justify-center border border-[var(--color-border-subtle)] rounded-md text-[var(--color-text-secondary)] hover:border-[var(--color-text-primary)] luxury-transition disabled:opacity-30 disabled:pointer-events-none"
        >
          <Minus className="w-4 h-4" />
        </button>

        <input
          type="number"
          inputMode="numeric"
          value={displayValue}
          min={minQuantity}
          onChange={(e) => setInputDraft(e.target.value)}
          onBlur={() => {
            const parsed = parseInt(displayValue, 10);
            commit(Number.isFinite(parsed) ? parsed : minQuantity);
            setInputDraft(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const parsed = parseInt(displayValue, 10);
              commit(Number.isFinite(parsed) ? parsed : minQuantity);
              setInputDraft(null);
              e.currentTarget.blur();
            }
          }}
          className="w-24 h-10 text-center border border-[var(--color-border-subtle)] rounded-md font-serif text-lg text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent-emerald)] luxury-transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />

        <button
          type="button"
          onClick={() => {
            setInputDraft(null);
            commit(safeValue + 1);
          }}
          aria-label="Increase quantity"
          className="w-10 h-10 flex items-center justify-center border border-[var(--color-border-subtle)] rounded-md text-[var(--color-text-secondary)] hover:border-[var(--color-text-primary)] luxury-transition"
        >
          <Plus className="w-4 h-4" />
        </button>

        <p className="text-[11px] uppercase tracking-widest text-[var(--color-text-tertiary)]">
          pieces · min {minQuantity}
        </p>
      </div>

      {/* Discount milestone chips */}
      {chips.length > 0 && (
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-tertiary)]">
            Quick select
          </p>
          <div className="flex flex-wrap gap-2">
            {chips.map((q) => {
              const tier = sortedTiers.find((t) => t.minQty === q);
              const isActive = safeValue === q;
              const isUnlocked = safeValue >= q;
              return (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setInputDraft(null);
                    commit(q);
                  }}
                  className={cn(
                    "flex flex-col items-center px-3.5 py-2 rounded-lg border text-left luxury-transition",
                    isActive
                      ? "border-[var(--color-accent-emerald)] bg-[var(--color-accent-emerald)] text-white"
                      : isUnlocked && tier?.discountPct
                        ? "border-[var(--color-accent-emerald)]/40 bg-[var(--color-accent-emerald)]/5 text-[var(--color-text-primary)] hover:border-[var(--color-accent-emerald)]"
                        : "border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-primary)]",
                  )}
                >
                  <span className="text-sm font-semibold tabular-nums">{q}</span>
                  {tier?.discountPct ? (
                    <span className={cn("text-[9px] font-bold uppercase tracking-wider mt-0.5", isActive ? "text-white/80" : "text-[var(--color-accent-emerald)]")}>
                      {tier.discountPct}% off
                    </span>
                  ) : (
                    <span className={cn("text-[9px] uppercase tracking-wider mt-0.5", isActive ? "text-white/70" : "text-[var(--color-text-tertiary)]")}>
                      min order
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Live discount status */}
      <div className="text-[11px] uppercase tracking-widest space-y-1">
        {activeTier && activeTier.discountPct > 0 && (
          <p className="text-[var(--color-accent-emerald)] font-bold">
            ✨ {activeTier.discountPct}% bulk discount active
          </p>
        )}
        {nextTier && (
          <p className="text-[var(--color-text-tertiary)]">
            Add {nextTier.minQty - safeValue} more to unlock {nextTier.discountPct}% off
          </p>
        )}
      </div>
    </div>
  );
}
