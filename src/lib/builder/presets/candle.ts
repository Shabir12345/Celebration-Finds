import type { ProductTypePreset } from "../types";
import { PALETTES } from "../options/colors";
import { SCENTS } from "../options/scents";
import { OCCASIONS } from "../options/occasions";
import { FONTS } from "../options/fonts";

export const candlePreset: ProductTypePreset = {
  productType: "candle",
  label: "Signature Candle Favor",
  shortLabel: "Candle",
  tagline: "Hand-poured soy candle in a custom-labelled vessel.",
  defaultBasePrice: 12,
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
      title: "Tell us about the event",
      fields: [
        {
          key: "occasion",
          label: "Occasion",
          type: "occasion",
          required: true,
          previewSlot: "occasion",
          options: OCCASIONS,
        },
      ],
    },
    {
      id: "scent",
      title: "Hand-blended scent",
      description: "All candles are pure soy with cotton wicks.",
      fields: [
        {
          key: "scent",
          label: "Fragrance",
          type: "scent",
          required: true,
          previewSlot: "scent",
          options: SCENTS,
        },
      ],
    },
    {
      id: "palette",
      title: "Vessel + ribbon palette",
      fields: [
        {
          key: "palette",
          label: "Palette",
          type: "palette",
          required: true,
          previewSlot: "ribbon",
          options: PALETTES,
        },
      ],
    },
    {
      id: "label",
      title: "Personalise the label",
      fields: [
        {
          key: "card_top",
          label: "Top line",
          type: "text",
          required: true,
          placeholder: "Sarah & Mark",
          previewSlot: "card_top",
          validation: { maxLength: 30 },
        },
        {
          key: "card_bottom",
          label: "Bottom line",
          type: "text",
          required: false,
          placeholder: "June 14, 2026",
          previewSlot: "card_bottom",
          validation: { maxLength: 30 },
        },
        {
          key: "font",
          label: "Label font",
          type: "font",
          required: true,
          defaultValue: "serif_classic",
          previewSlot: "font",
          options: FONTS,
        },
      ],
    },
    {
      id: "quantity",
      title: "Quantity",
      fields: [
        {
          key: "quantity",
          label: "Quantity",
          type: "quantity",
          required: true,
          defaultValue: "25",
        },
      ],
    },
  ],
};
