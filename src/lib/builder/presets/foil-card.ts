import type { ProductTypePreset } from "../types";
import { PALETTES, FOIL_COLORS } from "../options/colors";
import { OCCASIONS } from "../options/occasions";
import { FONTS, DESIGN_STYLES } from "../options/fonts";

export const foilCardPreset: ProductTypePreset = {
  productType: "foil_card",
  label: "Foil-Pressed Keepsake Card",
  shortLabel: "Foil Card",
  tagline: "Heavy textured cardstock with real metallic foil.",
  defaultBasePrice: 4,
  defaultMinQuantity: 25,
  pricingTiers: [
    { minQty: 25,  discountPct: 0 },
    { minQty: 50,  discountPct: 5 },
    { minQty: 100, discountPct: 10 },
    { minQty: 200, discountPct: 15 },
  ],
  steps: [
    {
      id: "occasion",
      title: "Occasion",
      fields: [
        { key: "occasion", label: "Occasion", type: "occasion", required: true, previewSlot: "occasion", options: OCCASIONS },
      ],
    },
    {
      id: "design",
      title: "Design style",
      fields: [
        { key: "design_style", label: "Design", type: "design_style", required: true, previewSlot: "design_style", options: DESIGN_STYLES },
      ],
    },
    {
      id: "palette_foil",
      title: "Cardstock + foil",
      description: "Pick the paper palette and the foil colour to press into it.",
      fields: [
        { key: "palette",    label: "Cardstock palette", type: "palette", required: true, previewSlot: "background", options: PALETTES },
        { key: "foil_color", label: "Foil colour",       type: "swatch",  required: true, defaultValue: "gold", previewSlot: "accent", options: FOIL_COLORS },
      ],
    },
    {
      id: "message",
      title: "Foil text",
      fields: [
        { key: "card_top",    label: "Top line",    type: "text", required: true, placeholder: "Thank you", previewSlot: "card_top",    validation: { maxLength: 30 } },
        { key: "card_bottom", label: "Bottom line", type: "text", required: false, placeholder: "Sarah & Mark · 2026", previewSlot: "card_bottom", validation: { maxLength: 40 } },
        { key: "font",        label: "Foil font",   type: "font", required: true, defaultValue: "serif_classic", previewSlot: "font", options: FONTS },
      ],
    },
    {
      id: "quantity",
      title: "Quantity",
      fields: [
        { key: "quantity", label: "Quantity", type: "quantity", required: true, defaultValue: "25" },
      ],
    },
  ],
};
