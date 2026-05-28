"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import type { PriceBreakdown } from "@/lib/builder/types";
import { cn } from "@/lib/utils";

interface Props {
  productName: string;
  price: PriceBreakdown;
  ctaLabel?: string;
  onCta?: () => void;
  isSubmitting?: boolean;
  compact?: boolean;
}

export function PriceCard({
  productName, price, ctaLabel = "Review & Add to Bag", onCta, isSubmitting, compact,
}: Props) {
  const { unitPrice, quantity, subtotal, discountPct, discountAmount, total, nextTier } = price;

  return (
    <div className={cn("flex flex-col gap-4 p-5 bg-white border border-[var(--color-border-subtle)] rounded-lg", compact && "p-4 gap-3")}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-serif text-base text-[var(--color-text-primary)] truncate">{productName}</p>
        <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-tertiary)]">live total</p>
      </div>

      <div className="space-y-1.5 text-[13px]">
        <Row label="Unit price" value={`$${unitPrice.toFixed(2)}`} />
        <Row label={`Quantity × ${quantity}`} value={`$${subtotal.toFixed(2)}`} muted />
        {price.addons.map((addon) => (
          <Row
            key={addon.label}
            label={`${addon.label} × ${quantity}`}
            value={`+ $${addon.total.toFixed(2)}`}
            addon
          />
        ))}
        {discountPct > 0 && (
          <Row
            label={`Bulk discount (${discountPct}%)`}
            value={`− $${discountAmount.toFixed(2)}`}
            accent
          />
        )}
      </div>

      <div className="border-t border-[var(--color-border-subtle)] pt-3 flex items-end justify-between">
        <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-tertiary)]">Total</p>
        <motion.p
          key={total.toFixed(2)}
          initial={{ scale: 1.05, color: "var(--color-accent-emerald)" }}
          animate={{ scale: 1, color: "var(--color-text-primary)" }}
          className="font-serif text-2xl"
        >
          ${total.toFixed(2)}
        </motion.p>
      </div>

      {nextTier && (
        <p className="text-[11px] text-[var(--color-text-tertiary)] italic">
          +{nextTier.minQty - quantity} more pieces unlocks {nextTier.discountPct}% off.
        </p>
      )}

      {onCta && (
        <button
          type="button"
          onClick={onCta}
          disabled={isSubmitting}
          className={cn(
            "mt-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-accent-emerald)] text-white text-[11px] font-bold uppercase tracking-widest rounded-md luxury-transition shadow-sm hover:brightness-110",
            isSubmitting && "opacity-60 pointer-events-none",
          )}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{ctaLabel}</span>
        </button>
      )}

      {/* Planning Details callout */}
      <div className="mt-3 p-3 bg-[#FDF8F0] border border-[var(--color-accent-gold)]/20 rounded-lg space-y-1.5 text-[10px] text-[var(--color-text-secondary)]">
        <p>✦ We recommend booking 6–8 weeks before your event date.</p>
        <p>✦ Current production time: 2–3 weeks.</p>
        <p>✦ Expedited slots available — <a href="mailto:hello@celebrationfinds.com" className="underline text-[var(--color-accent-gold)]">contact us</a> to check availability.</p>
      </div>

      {/* Trust badges */}
      <div className="mt-3 grid grid-cols-2 gap-2 text-[9px] font-bold uppercase tracking-widest text-[var(--color-text-tertiary)]">
        {["🔒 Secure Checkout", "📦 Insured Delivery", "✋ Made in Toronto", "🌱 Eco-Friendly"].map((b) => (
          <span key={b} className="flex items-center gap-1">{b}</span>
        ))}
      </div>
    </div>
  );
}

function Row({ label, value, muted, accent, addon }: { label: string; value: string; muted?: boolean; accent?: boolean; addon?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={cn("text-[var(--color-text-secondary)]", muted && "text-[var(--color-text-tertiary)]")}>{label}</span>
      <span
        className={cn(
          "tabular-nums",
          accent ? "text-[var(--color-accent-emerald)] font-semibold" : "text-[var(--color-text-primary)]",
          addon && "text-[var(--color-text-secondary)]",
        )}
      >
        {value}
      </span>
    </div>
  );
}
