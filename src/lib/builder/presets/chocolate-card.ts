import type { ProductTypePreset } from "../types";
import { PALETTES, FOIL_COLORS } from "../options/colors";
import { OCCASIONS } from "../options/occasions";
import { FONTS, DESIGN_STYLES } from "../options/fonts";

export const chocolateCardPreset: ProductTypePreset = {
  productType: "chocolate_card",
  label: "Chocolate Favor Card",
  shortLabel: "Chocolate Card",
  tagline: "A foil-printed keepsake card with a hand-tied chocolate.",
  defaultBasePrice: 6.5,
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
      title: "What's the celebration?",
      description: "We use this to match the design language.",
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
      id: "design",
      title: "Pick your design style",
      description: "The overall mood of the printed card.",
      fields: [
        {
          key: "design_style",
          label: "Design",
          type: "design_style",
          required: true,
          previewSlot: "design_style",
          options: DESIGN_STYLES,
        },
      ],
    },
    {
      id: "palette",
      title: "Choose a palette",
      description: "Sets the card stock, ribbon, and accent.",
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
      id: "foil",
      title: "Foil finish",
      description: "Real metallic foil pressed into heavy textured cardstock.",
      fields: [
        {
          key: "foil_color",
          label: "Foil colour",
          type: "swatch",
          required: true,
          defaultValue: "gold",
          previewSlot: "accent",
          options: FOIL_COLORS,
        },
      ],
    },
    {
      id: "monogram",
      title: "Your message in foil",
      description: "Keep it short — foil letters are best when generous.",
      fields: [
        {
          key: "monogram",
          label: "Monogram",
          type: "monogram",
          required: false,
          placeholder: "S&M",
          previewSlot: "monogram",
          validation: { maxLength: 4 },
          helper: "1–4 characters. Leave blank to use names below instead.",
        },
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
          label: "Foil font",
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
      title: "How many?",
      description: "Tiered pricing kicks in at 50, 100, and 200 pieces.",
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
