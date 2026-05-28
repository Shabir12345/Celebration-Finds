import type { AddonBreakdown, BuilderField, BuilderValues, PriceBreakdown, QuantityTier } from "./types";

export function computePrice(
  basePrice: number,
  quantity: number,
  tiers: QuantityTier[],
  addons: AddonBreakdown[] = [],
): PriceBreakdown {
  const safeBase = Number.isFinite(basePrice) ? basePrice : 0;
  const safeQty  = Math.max(1, Math.floor(Number.isFinite(quantity) ? quantity : 1));

  const sortedTiers = [...tiers].sort((a, b) => a.minQty - b.minQty);
  const activeTier   = [...sortedTiers].reverse().find((t) => safeQty >= t.minQty);
  const upcomingTier = sortedTiers.find((t) => t.minQty > safeQty);

  const discountPct    = activeTier?.discountPct ?? 0;
  const subtotal       = safeBase * safeQty;
  const discountAmount = subtotal * (discountPct / 100);
  const addonTotal     = addons.reduce((sum, a) => sum + a.total, 0);
  const total          = Math.max(0, subtotal - discountAmount + addonTotal);

  return {
    basePrice: safeBase,
    unitPrice: safeBase,
    quantity:  safeQty,
    subtotal,
    discountPct,
    discountAmount,
    addons,
    addonTotal,
    total,
    nextTier: upcomingTier,
  };
}

/** Collect per-unit add-ons from field definitions + current values */
export function resolveAddons(
  fields: BuilderField[],
  values: BuilderValues,
  quantity: number,
): AddonBreakdown[] {
  const result: AddonBreakdown[] = [];
  for (const field of fields) {
    if (!field.priceAddon) continue;
    const val = values[field.key];
    const hasValue = val !== null && val !== undefined && String(val).trim() !== "";
    if (hasValue) {
      result.push({
        label: field.priceAddonLabel ?? field.label,
        perUnit: field.priceAddon,
        total: field.priceAddon * quantity,
      });
    }
  }
  return result;
}
