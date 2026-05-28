import type { ProductTypePreset } from "../types";
import { PALETTES } from "../options/colors";
import { OCCASIONS } from "../options/occasions";
import { FONTS } from "../options/fonts";

export const giftBoxPreset: ProductTypePreset = {
  productType: "gift_box",
  label: "Curated Gift Box",
  shortLabel: "Gift Box",
  tagline: "A keepsake box of hand-picked treats and tokens.",
  defaultBasePrice: 22,
  defaultMinQuantity: 10,
  pricingTiers: [
    { minQty: 10, discountPct: 0 },
    { minQty: 25, discountPct: 5 },
    { minQty: 50, discountPct: 10 },
    { minQty: 100, discountPct: 15 },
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
      id: "contents",
      title: "Choose what's inside",
      description: "Bundles can be customised further once we connect about your order.",
      fields: [
        {
          key: "bundle",
          label: "Curation",
          type: "select",
          required: true,
          options: [
            { id: "wedding_essentials", label: "Wedding Essentials",     description: "Candle, chocolates, ribbon-tied note." },
            { id: "spa_day",            label: "Spa Day",                description: "Bath salts, candle, eye mask, balm." },
            { id: "celebration_treats", label: "Celebration Treats",     description: "Chocolates, candied nuts, sparkling drink." },
            { id: "new_baby",           label: "New Baby Welcome",       description: "Soft toy, candle, hand cream for parents." },
            { id: "corporate_gift",     label: "Corporate Statement",    description: "Branded notebook, candle, gourmet treats." },
          ],
        },
      ],
    },
    {
      id: "palette",
      title: "Box and ribbon palette",
      fields: [
        { key: "palette", label: "Palette", type: "palette", required: true, previewSlot: "ribbon", options: PALETTES },
      ],
    },
    {
      id: "message",
      title: "A note for your guest",
      description: "We tuck a printed card inside each box.",
      fields: [
        { key: "message", label: "Message", type: "message", required: true, placeholder: "Thank you for sharing in our joy…", previewSlot: "message", validation: { maxLength: 240 } },
        { key: "font", label: "Card font", type: "font", required: true, defaultValue: "italic_serif", previewSlot: "font", options: FONTS },
      ],
    },
    {
      id: "quantity",
      title: "Quantity",
      fields: [
        { key: "quantity", label: "Quantity", type: "quantity", required: true, defaultValue: "10" },
      ],
    },
  ],
};
