import type { ProductTypePreset } from "../types";
import { PALETTES } from "../options/colors";
import { SCENTS } from "../options/scents";
import { OCCASIONS } from "../options/occasions";
import { FONTS } from "../options/fonts";
import { PERFUME_PCT_TIERS, PERFUME_TIERS, PERFUME_VINYL_ADDON } from "../../perfume-pricing";

export const perfumeRollerPreset: ProductTypePreset = {
  productType: "perfume_roller",
  label: "Perfume Roller Favor",
  shortLabel: "Perfume Roller",
  tagline: "A keepsake bottle of fragrance, finished by hand.",
  // Owner-approved price list lives in src/lib/perfume-pricing.ts
  defaultBasePrice: PERFUME_TIERS[0].plain,
  defaultMinQuantity: PERFUME_TIERS[0].min,
  pricingTiers: PERFUME_PCT_TIERS,
  steps: [
    {
      id: "occasion",
      title: "What are we celebrating?",
      description: "We'll tailor the styling and copy to match.",
      fields: [
        {
          key: "occasion",
          label: "Occasion",
          type: "occasion",
          required: true,
          previewSlot: "occasion",
          options: OCCASIONS.filter((o) =>
            ["wedding", "bridal_shower", "baby_shower", "baby_girl", "baby_boy", "twin_baby", "birth_announcement", "engagement"].includes(o.id),
          ),
        },
      ],
    },
    {
      id: "scent",
      title: "Choose your signature scent",
      description: "Each bottle is filled with our hand-blended fragrance oil.",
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
      title: "Pick a palette",
      description: "Curated colour pairings designed to feel cohesive.",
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
      id: "card",
      title: "Personalise your card",
      description: "Each perfume comes with a printed backing card. Your text appears at the top and bottom of the card — often a name and a date.",
      fields: [
        {
          key: "label_top",
          label: "Top line",
          type: "text",
          required: true,
          placeholder: "e.g. Sarah & Mark",
          previewSlot: "card_top",
          validation: { maxLength: 28 },
        },
        {
          key: "label_bottom",
          label: "Bottom line",
          type: "text",
          required: false,
          placeholder: "e.g. June 14, 2026",
          previewSlot: "card_bottom",
          validation: { maxLength: 28 },
          helper: "Often the date — leave blank to skip.",
        },
        {
          key: "font",
          label: "Card font",
          type: "font",
          required: true,
          defaultValue: "serif_classic",
          previewSlot: "font",
          options: FONTS,
        },
      ],
    },
    {
      id: "vinyl",
      title: "Add vinyl writing to the bottle",
      description: "We apply your text directly to the glass using premium vinyl — no label, no paper. Looks stunning and lasts forever. Leave blank to skip.",
      fields: [
        {
          key: "vinyl_text",
          label: "Vinyl text",
          type: "text",
          required: false,
          placeholder: "e.g. Emma  ·  2026",
          previewSlot: "vinyl",
          priceAddon: PERFUME_VINYL_ADDON,
          priceAddonLabel: "Vinyl writing",
          validation: { maxLength: 20 },
          helper: `+$${PERFUME_VINYL_ADDON.toFixed(2)} per bottle · blank = no vinyl`,
        },
      ],
    },
    {
      id: "quantity",
      title: "How many do you need?",
      description: "The more you order, the better the price per piece.",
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
