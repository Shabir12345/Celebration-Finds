// Builder type system — adaptive customization for Celebration Finds.

export type ProductType =
  | "perfume_roller"
  | "chocolate_card"
  | "candle"
  | "gift_box"
  | "foil_card"
  | "ribbon_tag";

export type FieldType =
  | "palette"          // curated colour palette card
  | "swatch"           // simple colour swatch row
  | "scent"            // scent with notes
  | "occasion"         // occasion picker (drives copy/preview vibe)
  | "design_style"     // visual design style (botanical, classic, modern…)
  | "font"             // foil/script font picker
  | "monogram"         // 1–3 letter monogram input
  | "card_text"        // multi-line card text with live preview
  | "message"          // longer note (generic)
  | "text"             // simple short text
  | "photo"            // photo upload
  | "quantity"         // quantity stepper with tier discount badge
  | "select";          // generic dropdown / chip select

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  /** Optional secondary colour for two-tone ribbons / palettes */
  hex2?: string;
  outOfStock?: boolean;
}

export interface PaletteOption {
  id: string;
  name: string;
  description?: string;
  ribbon: ColorOption;
  accent: ColorOption;
  background: ColorOption;
}

export interface ScentOption {
  id: string;
  name: string;
  family: "floral" | "woody" | "fresh" | "warm" | "gourmand" | "citrus";
  notes: string;
  description?: string;
}

export interface OccasionOption {
  id: string;
  name: string;
  emoji: string;
  description?: string;
}

export interface DesignStyleOption {
  id: string;
  name: string;
  description?: string;
  /** thumbnail style hint — drives the preview overlay */
  vibe: "botanical" | "classic" | "modern" | "romantic" | "minimal" | "playful";
}

export interface FontOption {
  id: string;
  name: string;
  fontFamily: string;
  weight?: number;
  italic?: boolean;
  /** preview style hint */
  flourish?: "serif" | "script" | "modern" | "monogram";
}

export interface SelectOption {
  id: string;
  label: string;
  description?: string;
  priceModifier?: number;
}

export type FieldOption =
  | ColorOption
  | PaletteOption
  | ScentOption
  | OccasionOption
  | DesignStyleOption
  | FontOption
  | SelectOption;

export interface BuilderField {
  key: string;
  label: string;
  type: FieldType;
  description?: string;
  placeholder?: string;
  required?: boolean;
  defaultValue?: string;
  helper?: string;
  /** Rendered in the live preview as one of these slots */
  previewSlot?:
    | "ribbon"
    | "accent"
    | "background"
    | "scent"
    | "monogram"
    | "card_top"
    | "card_bottom"
    | "message"
    | "occasion"
    | "design_style"
    | "font"
    | "photo"
    | "vinyl";
  /** Flat per-unit price add-on (e.g. $1.00 for vinyl writing) */
  priceAddon?: number;
  /** Human-readable label for the add-on shown in the price breakdown */
  priceAddonLabel?: string;
  options?: FieldOption[];
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    patternMessage?: string;
    maxSizeMb?: number;
  };
  /** Show this field only when another field equals a given value */
  showWhen?: { key: string; equals: string };
}

export interface BuilderStep {
  id: string;
  title: string;
  description?: string;
  fields: BuilderField[];
}

export interface QuantityTier {
  minQty: number;
  discountPct: number;
}

export interface ProductTypePreset {
  productType: ProductType;
  label: string;          // human-readable e.g. "Perfume Roller Favor"
  shortLabel: string;     // for chips / tabs
  tagline: string;        // marketing tagline
  defaultBasePrice: number;
  defaultMinQuantity: number;
  steps: BuilderStep[];
  pricingTiers: QuantityTier[];
}

// ─── Builder runtime state ────────────────────────────────────────────────────

export type FieldValue = string | number | null;

export interface BuilderValues {
  [key: string]: FieldValue;
}

export interface ResolvedSchema {
  productType: ProductType;
  productId?: string;
  productName: string;
  basePrice: number;
  minQuantity: number;
  steps: BuilderStep[];
  pricingTiers: QuantityTier[];
}

export interface AddonBreakdown {
  label: string;
  perUnit: number;
  total: number;
}

export interface PriceBreakdown {
  basePrice: number;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  discountPct: number;
  discountAmount: number;
  addons: AddonBreakdown[];
  addonTotal: number;
  total: number;
  nextTier?: QuantityTier;
}
