import type { ProductTypePreset } from "../types";
import { PALETTES } from "../options/colors";
import { OCCASIONS } from "../options/occasions";
import { FONTS } from "../options/fonts";

export const ribbonTagPreset: ProductTypePreset = {
  productType: "ribbon_tag",
  label: "Ribbon-Tied Gift Tag",
  shortLabel: "Ribbon Tag",
  tagline: "Hand-tied tag with ribbon — perfect for tying on bottles and boxes.",
  defaultBasePrice: 2.5,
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
      id: "palette",
      title: "Tag and ribbon palette",
      fields: [
        { key: "palette", label: "Palette", type: "palette", required: true, previewSlot: "ribbon", options: PALETTES },
      ],
    },
    {
      id: "text",
      title: "Tag text",
      fields: [
        { key: "card_top",    label: "Top line",    type: "text", required: true, placeholder: "Thank you", previewSlot: "card_top",    validation: { maxLength: 24 } },
        { key: "card_bottom", label: "Bottom line", type: "text", required: false, placeholder: "Sarah & Mark", previewSlot: "card_bottom", validation: { maxLength: 24 } },
        { key: "font",        label: "Font",        type: "font", required: true, defaultValue: "italic_serif", previewSlot: "font", options: FONTS },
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
