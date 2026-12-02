// Real Celebration Finds product catalogue.
//
// The photos below are the real product photos already uploaded to Sanity by
// the Drive image pipeline (see scripts/processed-images.json). We reference
// them by asset id so the site always shows real work, even when a Sanity query
// fails at build time and a page falls back to this file.
//
// Prices come from the builder presets (src/lib/builder/presets). They are
// "from" prices for the minimum order; the exact quote is confirmed with the
// design proof.

import { PRESETS } from "./builder/presets";
import type { ProductType } from "./builder/types";
import { PERFUME_QUOTE_FROM, PERFUME_TIERS, PERFUME_VINYL_ADDON, perfumeTierFor } from "./perfume-pricing";

const SANITY_PROJECT = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "vae4tg27";
const SANITY_DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export interface CatalogImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Turn a Sanity asset id ("image-<hash>-<w>x<h>-<ext>") into a CDN image. */
export function sanityAsset(assetId: string, alt: string): CatalogImage {
  const m = /^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/.exec(assetId);
  if (!m) throw new Error(`Bad Sanity asset id: ${assetId}`);
  const [, hash, w, h, ext] = m;
  return {
    src: `https://cdn.sanity.io/images/${SANITY_PROJECT}/${SANITY_DATASET}/${hash}-${w}x${h}.${ext}`,
    width: Number(w),
    height: Number(h),
    alt,
  };
}

/** The three favors customers can order from the quick-order page. */
export type FavorId = "perfume" | "chocolate" | "candle";

export interface Favor {
  id: FavorId;
  productType: ProductType;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  /** Per-favor price at the minimum quantity (CAD). */
  fromPrice: number;
  minQuantity: number;
  tiers: { minQty: number; discountPct: number }[];
  includes: string[];
  image: CatalogImage;
}

function fromPreset(t: ProductType) {
  const p = PRESETS[t];
  return { fromPrice: p.defaultBasePrice, minQuantity: p.defaultMinQuantity, tiers: p.pricingTiers };
}

export const FAVORS: Favor[] = [
  {
    id: "perfume",
    productType: "perfume_roller",
    name: "Personalized Perfume Favor",
    shortName: "Perfume favor",
    tagline: "Our bestseller. A keepsake perfume bottle on a custom printed card.",
    description:
      "A glass perfume bottle filled with your choice of fragrance, tied with ribbon and mounted on a card printed with your names and date. Guests keep it long after the party.",
    ...fromPreset("perfume_roller"),
    includes: ["Fragrance of your choice", "Custom printed card with names and date", "Ribbon in your colours", "Optional vinyl name on the bottle"],
    image: sanityAsset(
      "image-e6246a887148fa91f64be579f6f3b642315f5732-1200x1600-jpg",
      "Personalized perfume favor on a custom printed card with ribbon, handmade by Celebration Finds in the GTA",
    ),
  },
  {
    id: "chocolate",
    productType: "chocolate_card",
    name: "Personalized Chocolate Favor Card",
    shortName: "Chocolate favor",
    tagline: "A chocolate tied to a monogram card. Sweet, simple, elegant.",
    description:
      "A wrapped chocolate tied with a bow to a card printed with your monogram, names and date. A classic wedding and shower favor that fits every budget.",
    ...fromPreset("chocolate_card"),
    includes: ["Wrapped chocolate", "Monogram card with names and date", "Bow in your colours", "Gold foil style finish"],
    image: sanityAsset(
      "image-85f8259366a55a5928294e6a626ff461b33f25b5-1200x1600-jpg",
      "Personalized chocolate favor card with monogram and bow for a wedding, handmade by Celebration Finds in the GTA",
    ),
  },
  {
    id: "candle",
    productType: "candle",
    name: "Candle Favor",
    shortName: "Candle favor",
    tagline: "A hand-poured soy candle with a custom label.",
    description:
      "A hand-poured soy wax candle in a small vessel with a custom label for your event. A favorite for baby showers, bridal showers and holiday gifting.",
    ...fromPreset("candle"),
    includes: ["Hand-poured soy wax", "Scent of your choice", "Custom label with names and date", "Ribbon or flower topper"],
    image: sanityAsset(
      "image-501cfe19b984afbb9f0aebee1f0a5003a51af463-896x1195-png",
      "Hand-poured soy candle favor with a custom label for a baby shower, handmade by Celebration Finds in the GTA",
    ),
  },
];

export function getFavor(id: string | undefined | null): Favor | undefined {
  return FAVORS.find((f) => f.id === id);
}

/** A ready-made design customers can start from. Every photo is a real past order. */
export interface Design {
  id: string;
  favor: FavorId;
  collection: string;
  occasion: string;
  image: CatalogImage;
}

function design(id: string, favor: FavorId, collection: string, occasion: string, assetId: string): Design {
  return {
    id,
    favor,
    collection,
    occasion,
    image: sanityAsset(assetId, `${collection} by Celebration Finds: a real custom ${occasion.toLowerCase()} favor order, handmade in the GTA`),
  };
}

export const DESIGNS: Design[] = [
  design("perfume-1", "perfume", "Personalized Perfume Favor", "Wedding", "image-e6246a887148fa91f64be579f6f3b642315f5732-1200x1600-jpg"),
  design("perfume-2", "perfume", "Personalized Perfume Favor", "Baby shower", "image-1e84867ea01e5eb70e37048a2666e5b4cb361e30-1199x1615-jpg"),
  design("perfume-3", "perfume", "Personalized Perfume Favor", "Wedding", "image-94b7baa4fa403e67a558ab5048e2e9005d95972e-1170x1547-jpg"),
  design("perfume-4", "perfume", "Personalized Perfume Favor", "Baby shower", "image-ef6bcf3c33675292ff1b5c8f0bec24897e3f7003-901x1409-jpg"),
  design("perfume-5", "perfume", "Personalized Perfume Favor", "Celebration", "image-399bfe7d9392e9526c8c0cfdc155d75f032bf303-945x909-jpg"),
  design("bridal-1", "perfume", "Blush Bridal Shower Favors", "Bridal shower", "image-a608182a721f51c7df285483fb913abf05fea335-1200x1200-jpg"),
  design("bridal-2", "perfume", "Blush Bridal Shower Favors", "Bridal shower", "image-aecfed66f6a3edb062be3db01d070b69e4bfadea-1080x1919-jpg"),
  design("bridal-3", "perfume", "Blush Bridal Shower Favors", "Bridal shower", "image-8f29e622a14dd46cb119d525e140d7a21251d607-735x732-jpg"),
  design("bachelorette-1", "perfume", "Bride Tribe Bachelorette Favors", "Bachelorette", "image-9b42f97e7d4c9432b3e8fd84fb25cbea6cdd9934-1091x1441-jpg"),
  design("bachelorette-2", "perfume", "Bride Tribe Bachelorette Favors", "Bachelorette", "image-62f7b88b4bbf932e26a790d137c245a7819510ee-3024x4032-jpg"),
  design("engagement-1", "perfume", "Forever Engagement Favors", "Engagement", "image-684d6243d958e94d12c33b68f3a8350294552434-720x719-jpg"),
  design("engagement-2", "perfume", "Forever Engagement Favors", "Engagement", "image-4b2a2559115cbb27a13e92be9234ff62b24e285b-1200x1600-webp"),
  design("chocolate-1", "chocolate", "Personalized Chocolate Favor Card", "Wedding", "image-85f8259366a55a5928294e6a626ff461b33f25b5-1200x1600-jpg"),
  design("chocolate-2", "chocolate", "Personalized Chocolate Favor Card", "Wedding", "image-bd351831067c0d928344087a0c0b02b82177d3c3-640x640-jpg"),
  design("chocolate-3", "chocolate", "Personalized Chocolate Favor Card", "Shower", "image-bfd5ac6dcd8bf714e7657ffa377c2c34d8004db4-736x736-jpg"),
  design("chocolate-4", "chocolate", "Personalized Chocolate Favor Card", "Wedding", "image-4288ec6c9d8138e5109ab2374c0cefbec57cb3be-736x981-jpg"),
  design("monogram-1", "chocolate", "Monogram Chocolate Favor", "Wedding", "image-006962cf8360676589a1074fbc623fe3aadf6aab-895x1114-jpg"),
  design("monogram-2", "chocolate", "Monogram Chocolate Favor", "Wedding", "image-6ee5c579e3d58f9d1414774607934a199180401e-896x1195-png"),
  design("monogram-3", "chocolate", "Monogram Chocolate Favor", "Wedding", "image-0833d74184f972ce659ec87958e552c7cc007006-1195x896-png"),
  design("candle-1", "candle", "Baby Shower Bloom Candle Favor", "Baby shower", "image-501cfe19b984afbb9f0aebee1f0a5003a51af463-896x1195-png"),
  design("candle-2", "candle", "Baby Shower Bloom Candle Favor", "Baby shower", "image-67c2cf64e12aaa3165fe1358f037571ce37d9f9e-896x1195-png"),
];

export function getDesign(id: string | undefined | null): Design | undefined {
  return DESIGNS.find((d) => d.id === id);
}

/** Colour choices kept short on purpose: fewer choices, faster orders. */
export const ORDER_COLOURS = [
  { id: "ivory_gold", name: "Ivory & gold", hex: "#EBE0CA", hex2: "#D4AF37" },
  { id: "blush", name: "Blush pink", hex: "#F2D8D5", hex2: "#B76E79" },
  { id: "sage", name: "Sage green", hex: "#A6BBA0", hex2: "#F5F0EB" },
  { id: "baby_blue", name: "Baby blue", hex: "#BFD7E4", hex2: "#F5F0EB" },
  { id: "navy_gold", name: "Navy & gold", hex: "#1C2A3A", hex2: "#D4AF37" },
  { id: "match", name: "Match my theme", hex: "#FFFFFF", hex2: "#8C8681" },
] as const;

export const ORDER_OCCASIONS = [
  "Wedding",
  "Engagement",
  "Bridal shower",
  "Bachelorette",
  "Baby shower",
  "Birthday",
  "Eid, Nikah or religious event",
  "Corporate or holiday",
  "Other",
] as const;

/** Price estimate for a favor at a quantity, using the volume tiers. */
export function estimate(favor: Favor, quantity: number, vinyl = false) {
  const qty = Math.max(favor.minQuantity, Math.floor(quantity || 0));
  const tier = [...favor.tiers].sort((a, b) => b.minQty - a.minQty).find((t) => qty >= t.minQty);
  const discountPct = tier?.discountPct ?? 0;
  const vinylAddon = vinyl && favor.id === "perfume" ? PERFUME_VINYL_ADDON : 0;
  let unit = favor.fromPrice * (1 - discountPct / 100) + vinylAddon; // same maths as the builder/checkout
  let perk: string | undefined;
  if (favor.id === "perfume") {
    const t = perfumeTierFor(qty);
    unit = vinyl ? t.vinyl : t.plain;
    perk = t.perk;
  }
  const quote = favor.id === "perfume" && qty >= PERFUME_QUOTE_FROM;
  unit = Math.round(unit * 100) / 100;
  const total = Math.round(unit * qty * 100) / 100;
  const next = [...favor.tiers].sort((a, b) => a.minQty - b.minQty).find((t) => t.minQty > qty);
  const nextUnit =
    favor.id === "perfume" && next
      ? (vinyl ? perfumeTierFor(next.minQty).vinyl : perfumeTierFor(next.minQty).plain)
      : undefined;
  return { qty, unit, total, discountPct, deposit: Math.round(total * 50) / 100, next, nextUnit, perk, quote };
}

/**
 * Fixed perfume favor packs. Used on /perfume-favors and in the Google Merchant
 * Center feed (/merchant-feed.xml), so the feed price always matches the page.
 */
export interface Pack {
  id: string; // e.g. "plain-50"
  vinyl: boolean;
  qty: number;
  total: number;
  unit: number;
  title: string;
}

export const PERFUME_PACK_SIZES = [25, 50, 100] as const;

export const PERFUME_PACKS: Pack[] = (["plain", "vinyl"] as const).flatMap((finish) =>
  PERFUME_PACK_SIZES.map((qty) => {
    const vinyl = finish === "vinyl";
    const e = estimate(FAVORS[0], qty, vinyl);
    return {
      id: `${finish}-${qty}`,
      vinyl,
      qty,
      total: e.total,
      unit: e.unit,
      title: `Personalized Perfume Favors${vinyl ? " with Name on Bottle" : ""}, ${qty} Pack`,
    };
  }),
);
