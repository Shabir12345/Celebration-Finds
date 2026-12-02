// Perfume favor price list, approved by the owner (Nov 30, 2026).
// Single source of truth: the builder preset, checkout, order form, landing page
// and Merchant Center feed all read from here. Prices are per piece, in CAD.

export interface PerfumeTier {
  min: number;
  max: number | null; // null = no upper bound
  plain: number; // printed card only
  vinyl: number; // card + name on the bottle (vinyl lettering)
  badge?: string;
  perk?: string;
}

export const PERFUME_TIERS: PerfumeTier[] = [
  { min: 25, max: 49, plain: 6.5, vinyl: 7.5 },
  { min: 50, max: 99, plain: 5.75, vinyl: 6.75 },
  { min: 100, max: 149, plain: 5.25, vinyl: 6.25, badge: "Most popular", perk: "Free shipping" },
  { min: 150, max: 199, plain: 4.95, vinyl: 5.95, perk: "Free shipping + a free welcome sign" },
  { min: 200, max: 299, plain: 4.75, vinyl: 5.75, perk: "Free shipping + a full-size bottle for the couple" },
];

/** Lowest and highest per-piece prices on the list, for "from" copy. */
export const PERFUME_LOW = PERFUME_TIERS[PERFUME_TIERS.length - 1].plain;
export const PERFUME_HIGH = PERFUME_TIERS[0].vinyl;
export const PERFUME_RANGE = `$${PERFUME_LOW.toFixed(2)}–$${PERFUME_HIGH.toFixed(2)}`;

/** One-sentence price summary used in FAQs. */
export const PERFUME_PRICE_SUMMARY = `Perfume favors start at $${PERFUME_TIERS[0].plain.toFixed(2)} each (or $${PERFUME_TIERS[0].vinyl.toFixed(2)} with the name on the bottle) for 25 to 49 pieces, and drop to $${PERFUME_LOW.toFixed(2)} (or $${PERFUME_TIERS[PERFUME_TIERS.length - 1].vinyl.toFixed(2)}) at 200 or more. 300+ favors get a custom quote.`;

/** 300 or more favors: priced by quote. */
export const PERFUME_QUOTE_FROM = 300;

/** Price of vinyl lettering on top of the plain price (the same at every tier). */
export const PERFUME_VINYL_ADDON = 1;

export function perfumeTierFor(qty: number): PerfumeTier {
  return [...PERFUME_TIERS].reverse().find((t) => qty >= t.min) ?? PERFUME_TIERS[0];
}

/**
 * The same list as percentage tiers off the 25-piece plain price, so the
 * existing builder/checkout maths (base × (1 − pct) + vinyl add-on) produces
 * exactly the prices above.
 */
export const PERFUME_PCT_TIERS = PERFUME_TIERS.map((t) => ({
  minQty: t.min,
  discountPct: (1 - t.plain / PERFUME_TIERS[0].plain) * 100,
}));
