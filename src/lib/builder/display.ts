// Helpers that turn raw builder values into the human-readable text we show
// in the summary, the cart, and the Stripe line item.

import type { BuilderField, BuilderValues } from "./types";
import { getPaletteById, getRibbonById, getFoilById } from "./options/colors";
import { getScentById } from "./options/scents";
import { getOccasionById } from "./options/occasions";
import { getFontById, getDesignStyleById } from "./options/fonts";

export function displayValue(field: BuilderField, value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  const str = String(value);

  switch (field.type) {
    case "palette":      return getPaletteById(str)?.name      ?? str;
    case "swatch":       return getRibbonById(str)?.name ?? getFoilById(str)?.name ?? str;
    case "scent":        return getScentById(str)?.name        ?? str;
    case "occasion":     return getOccasionById(str)?.name     ?? str;
    case "design_style": return getDesignStyleById(str)?.name  ?? str;
    case "font":         return getFontById(str)?.name         ?? str;
    case "quantity":     return `${str} pieces`;
    case "photo":        return value ? "Photo uploaded" : "—";
    default:             return str;
  }
}

export interface SummaryLine {
  key: string;
  label: string;
  display: string;
  value: string;
  swatch?: string;
}

export function buildSummary(
  fields: BuilderField[],
  values: BuilderValues,
): SummaryLine[] {
  return fields.map((field) => {
    const raw = values[field.key];
    const display = displayValue(field, raw);
    let swatch: string | undefined;

    if (field.type === "palette" && typeof raw === "string") {
      swatch = getPaletteById(raw)?.ribbon.hex;
    } else if (field.type === "swatch" && typeof raw === "string") {
      swatch = getRibbonById(raw)?.hex ?? getFoilById(raw)?.hex;
    }

    return {
      key: field.key,
      label: field.label,
      display,
      value: raw == null ? "" : String(raw),
      swatch,
    };
  });
}
