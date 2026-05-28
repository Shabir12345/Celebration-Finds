// Cart-side helpers — turn a saved customizations object back into the
// human-readable lines we show in the cart drawer and in Stripe descriptions.

import type { ProductType } from "./types";
import { getPreset } from "./presets";
import { buildSummary, type SummaryLine } from "./display";

export function describeCartItem(
  customizations: Record<string, unknown>,
): SummaryLine[] {
  const productType = (customizations?.productType as ProductType | undefined) ?? "perfume_roller";
  const preset = getPreset(productType);
  const fields = preset.steps.flatMap((s) => s.fields);

  // Coerce the values to the type buildSummary expects
  const values: Record<string, string | number | null> = {};
  for (const f of fields) {
    const v = customizations[f.key];
    if (typeof v === "string" || typeof v === "number") values[f.key] = v;
    else if (v == null) values[f.key] = null;
    else values[f.key] = String(v);
  }
  return buildSummary(fields, values).filter((line) => line.display !== "—");
}

export function describeForStripe(customizations: Record<string, unknown>): string {
  return describeCartItem(customizations)
    .map((l) => `${l.label}: ${l.display}`)
    .join(" · ");
}
