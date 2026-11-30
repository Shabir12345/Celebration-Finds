import type { ProductType, QuantityTier, ResolvedSchema } from "./types";
import { getPreset } from "./presets";

export interface ProductInput {
  productId?: string;
  productName?: string;
  productType?: ProductType;
  basePrice?: number;
  minQuantity?: number;
  /** If provided (from Sanity), overrides the preset's default pricing tiers */
  pricingTiers?: QuantityTier[];
}

/**
 * Build a runtime schema from a product. The product type's preset is the
 * default; product-level fields (price, name, tiers) override the preset.
 */
// Product types whose prices are set in code (owner-approved price list), so a
// stale price in the CMS can't undercut them on the product page or at checkout.
const CODE_PRICED_TYPES: ProductType[] = ["perfume_roller"];

export function resolveSchema(rawInput: ProductInput): ResolvedSchema {
  const productType: ProductType = rawInput.productType ?? "perfume_roller";
  const preset = getPreset(productType);
  const input: ProductInput = CODE_PRICED_TYPES.includes(productType)
    ? { ...rawInput, basePrice: undefined, minQuantity: undefined, pricingTiers: undefined }
    : rawInput;

  const minQuantity = input.minQuantity ?? preset.defaultMinQuantity;

  // Use CMS tiers if provided and non-empty; otherwise fall back to preset defaults.
  // Always ensure the minimum quantity is represented as the first tier (0% discount).
  let pricingTiers = input.pricingTiers?.length
    ? input.pricingTiers
    : preset.pricingTiers;

  // Guarantee there's at least one tier at or below minQuantity so the stepper
  // always shows the starting threshold correctly.
  const hasBaselineTier = pricingTiers.some((t) => t.minQty <= minQuantity);
  if (!hasBaselineTier) {
    pricingTiers = [{ minQty: minQuantity, discountPct: 0 }, ...pricingTiers];
  }

  return {
    productType,
    productId: input.productId,
    productName: input.productName ?? preset.label,
    basePrice:    input.basePrice    ?? preset.defaultBasePrice,
    minQuantity,
    steps:        preset.steps,
    pricingTiers,
  };
}
