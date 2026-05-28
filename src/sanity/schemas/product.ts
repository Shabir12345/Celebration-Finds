import { defineType, defineField } from "sanity";

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  groups: [
    { name: "info",    title: "Product Info",   default: true },
    { name: "pricing", title: "Pricing & Qty"   },
    { name: "media",   title: "Images"          },
    { name: "settings",title: "Settings"        },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "info",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "info",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      group: "info",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      group: "info",
      to: [{ type: "category" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "productType",
      title: "Product Type",
      type: "string",
      group: "info",
      description: "Drives which builder preset and live preview the customer sees.",
      options: {
        list: [
          { title: "Perfume Roller Favor",        value: "perfume_roller" },
          { title: "Chocolate Favor Card",        value: "chocolate_card" },
          { title: "Signature Candle Favor",      value: "candle"         },
          { title: "Curated Gift Box",            value: "gift_box"       },
          { title: "Foil-Pressed Keepsake Card",  value: "foil_card"      },
          { title: "Ribbon-Tied Gift Tag",        value: "ribbon_tag"     },
        ],
        layout: "radio",
      },
      initialValue: "perfume_roller",
      validation: (Rule) => Rule.required(),
    }),

    // ── Pricing & Quantity ─────────────────────────────────────────────────
    defineField({
      name: "priceBase",
      title: "Base Price (per piece, CAD)",
      type: "number",
      group: "pricing",
      description: "The per-unit price before any bulk discounts are applied.",
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: "minQuantity",
      title: "Minimum Order Quantity",
      type: "number",
      group: "pricing",
      description:
        "The smallest number of pieces a customer can order. Customers can type any number above this — there is no forced step size. Common values: 10, 25, 50.",
      initialValue: 25,
      validation: (Rule) => Rule.required().min(1).integer(),
    }),
    defineField({
      name: "pricingTiers",
      title: "Bulk Discount Tiers",
      type: "array",
      group: "pricing",
      description:
        "Optional — leave empty to use the default tiers for this product type. Add entries to override: set a minimum quantity and the % discount that kicks in at that threshold. Example: 50 pieces → 5% off.",
      of: [
        {
          type: "object",
          name: "pricingTier",
          title: "Tier",
          fields: [
            defineField({
              name: "minQty",
              title: "Minimum Quantity",
              type: "number",
              description: "Discount activates when the order reaches this many pieces.",
              validation: (Rule) => Rule.required().min(1).integer(),
            }),
            defineField({
              name: "discountPct",
              title: "Discount %",
              type: "number",
              description: "Percentage off the base price. E.g. 10 = 10% off.",
              validation: (Rule) => Rule.required().min(0).max(100),
            }),
          ],
          preview: {
            select: { minQty: "minQty", discountPct: "discountPct" },
            prepare: (v: Record<string, number>) => ({
              title: `${v.minQty}+ pieces → ${v.discountPct}% off`,
            }),
          },
        },
      ],
    }),

    // ── Images ─────────────────────────────────────────────────────────────
    defineField({
      name: "images",
      title: "Product Images",
      type: "array",
      group: "media",
      description: "First image is shown in the builder's 'Product Photo' tab and on the shop page.",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (Rule) => Rule.required().min(1),
    }),

    // ── Settings ───────────────────────────────────────────────────────────
    defineField({
      name: "customizationSchema",
      title: "Customization Schema",
      type: "reference",
      group: "settings",
      to: [{ type: "customizationSchema" }],
    }),
    defineField({
      name: "isFeatured",
      title: "Featured Product",
      type: "boolean",
      group: "settings",
      initialValue: false,
    }),
    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      group: "settings",
      description: "Inactive products are hidden from the shop.",
      initialValue: true,
    }),

    // SEO
    defineField({
      name: "metaTitle",
      title: "SEO Title",
      type: "string",
      group: "settings",
      description: "50–60 characters. Leave blank to auto-generate from name.",
      validation: (Rule) => Rule.max(70),
    }),
    defineField({
      name: "metaDescription",
      title: "SEO Description",
      type: "text",
      group: "settings",
      description: "120–155 characters. Include a benefit, a keyword, and a CTA.",
      validation: (Rule) => Rule.max(160),
    }),
  ],
});
