import type { ColorOption, PaletteOption } from "../types";

export const RIBBON_COLORS: ColorOption[] = [
  { id: "ivory_silk",     name: "Ivory Silk",     hex: "#F5F0EB" },
  { id: "warm_cream",     name: "Warm Cream",     hex: "#EBE0CA" },
  { id: "blush_pink",     name: "Blush Pink",     hex: "#F2D8D5" },
  { id: "dusty_rose",     name: "Dusty Rose",     hex: "#D4A6A4" },
  { id: "deep_berry",     name: "Deep Berry",     hex: "#5D3754" },
  { id: "soft_blue",      name: "Soft Blue",      hex: "#BFD7E4" },
  { id: "navy_velvet",    name: "Navy Velvet",    hex: "#1C2A3A" },
  { id: "sage_green",     name: "Sage Green",     hex: "#A6BBA0" },
  { id: "forest_emerald", name: "Forest Emerald", hex: "#1A4338" },
  { id: "taupe",          name: "Soft Taupe",     hex: "#C9B8A3" },
  { id: "champagne_gold", name: "Champagne Gold", hex: "#D4AF37" },
  { id: "matte_black",    name: "Matte Black",    hex: "#1A1A1A" },
];

export const FOIL_COLORS: ColorOption[] = [
  { id: "gold",       name: "Gold Foil",       hex: "#D4AF37" },
  { id: "rose_gold",  name: "Rose Gold Foil",  hex: "#B76E79" },
  { id: "silver",     name: "Silver Foil",     hex: "#C0C0C0" },
  { id: "copper",     name: "Copper Foil",     hex: "#B87333" },
  { id: "matte_white",name: "Matte White Ink", hex: "#FFFFFF" },
  { id: "matte_black",name: "Matte Black Ink", hex: "#1A1A1A" },
];

// Curated palette presets — bundle ribbon + accent + background that "go together"
export const PALETTES: PaletteOption[] = [
  {
    id: "wedding_classic",
    name: "Wedding Classic",
    description: "Ivory, soft taupe, subtle gold accents.",
    ribbon: { id: "ivory_silk",     name: "Ivory Silk",     hex: "#F5F0EB" },
    accent: { id: "champagne_gold", name: "Champagne Gold", hex: "#D4AF37" },
    background: { id: "warm_cream", name: "Warm Cream",     hex: "#EBE0CA" },
  },
  {
    id: "wedding_romance",
    name: "Romantic Blush",
    description: "Blush pink and dusty rose with rose-gold accents.",
    ribbon: { id: "blush_pink",  name: "Blush Pink",  hex: "#F2D8D5" },
    accent: { id: "rose_gold",   name: "Rose Gold",   hex: "#B76E79" },
    background: { id: "warm_cream", name: "Warm Cream", hex: "#EBE0CA" },
  },
  {
    id: "baby_girl",
    name: "Baby Girl",
    description: "Soft pink with pearl accents — sweet and tender.",
    ribbon: { id: "blush_pink", name: "Blush Pink", hex: "#F2D8D5" },
    accent: { id: "pearl",      name: "Pearl",      hex: "#FFF8F1" },
    background: { id: "warm_cream", name: "Warm Cream", hex: "#EBE0CA" },
  },
  {
    id: "baby_boy",
    name: "Baby Boy",
    description: "Soft blue with cream accents — gentle and classic.",
    ribbon: { id: "soft_blue", name: "Soft Blue", hex: "#BFD7E4" },
    accent: { id: "navy_ink",  name: "Navy Ink",  hex: "#1C2A3A" },
    background: { id: "warm_cream", name: "Warm Cream", hex: "#EBE0CA" },
  },
  {
    id: "twin_baby",
    name: "Twin Babies",
    description: "Pink and blue together — for the perfect pair.",
    ribbon: { id: "pink_blue", name: "Pink & Blue", hex: "#F2D8D5", hex2: "#BFD7E4" },
    accent: { id: "champagne_gold", name: "Champagne Gold", hex: "#D4AF37" },
    background: { id: "warm_cream", name: "Warm Cream", hex: "#EBE0CA" },
  },
  {
    id: "botanical",
    name: "Botanical Garden",
    description: "Sage green and ivory — natural, earthy, fresh.",
    ribbon: { id: "sage_green", name: "Sage Green", hex: "#A6BBA0" },
    accent: { id: "gold",       name: "Gold Foil",  hex: "#D4AF37" },
    background: { id: "ivory_silk", name: "Ivory Silk", hex: "#F5F0EB" },
  },
  {
    id: "modern_noir",
    name: "Modern Noir",
    description: "Matte black with gold foil — bold, contemporary.",
    ribbon: { id: "matte_black", name: "Matte Black", hex: "#1A1A1A" },
    accent: { id: "gold",        name: "Gold Foil",   hex: "#D4AF37" },
    background: { id: "warm_cream", name: "Warm Cream", hex: "#EBE0CA" },
  },
  {
    id: "emerald_gala",
    name: "Emerald Gala",
    description: "Deep emerald with champagne accents — dramatic luxury.",
    ribbon: { id: "forest_emerald", name: "Forest Emerald", hex: "#1A4338" },
    accent: { id: "champagne_gold", name: "Champagne Gold", hex: "#D4AF37" },
    background: { id: "ivory_silk", name: "Ivory Silk",     hex: "#F5F0EB" },
  },
  {
    id: "deep_berry",
    name: "Deep Berry",
    description: "Rich plum with cream — moody, romantic.",
    ribbon: { id: "deep_berry", name: "Deep Berry", hex: "#5D3754" },
    accent: { id: "champagne_gold", name: "Champagne Gold", hex: "#D4AF37" },
    background: { id: "warm_cream", name: "Warm Cream", hex: "#EBE0CA" },
  },
];

export function getPaletteById(id: string): PaletteOption | undefined {
  return PALETTES.find((p) => p.id === id);
}

export function getRibbonById(id: string): ColorOption | undefined {
  return RIBBON_COLORS.find((c) => c.id === id);
}

export function getFoilById(id: string): ColorOption | undefined {
  return FOIL_COLORS.find((c) => c.id === id);
}
