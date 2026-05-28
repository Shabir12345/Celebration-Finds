import type { ScentOption } from "../types";

export const SCENTS: ScentOption[] = [
  { id: "warm_vanilla", name: "Warm Vanilla",  family: "warm",     notes: "Madagascan vanilla, soft amber.",        description: "Cosy and comforting — perfect for evening events." },
  { id: "fresh_peony",  name: "Fresh Peony",   family: "floral",   notes: "Pink peony, garden rose.",               description: "Romantic and feminine — a classic wedding favourite." },
  { id: "jasmine_bloom",name: "Jasmine Bloom", family: "floral",   notes: "Night-blooming jasmine, white musk.",     description: "Lush and exotic — refined and unforgettable." },
  { id: "rose_water",   name: "Rose Water",    family: "floral",   notes: "Damask rose, water lily.",                description: "Light and powdery — soft, romantic, timeless." },
  { id: "sea_salt_sage",name: "Sea Salt & Sage",family: "fresh",   notes: "Ocean breeze, sage leaf.",                description: "Crisp and airy — fresh, modern, unexpected." },
  { id: "eucalyptus",   name: "Eucalyptus Mint",family: "fresh",   notes: "Eucalyptus, garden mint.",                description: "Spa-fresh and invigorating — clean and grounding." },
  { id: "cedar_wood",   name: "Cedar Wood",    family: "woody",    notes: "Cedar, sandalwood, dry musk.",            description: "Earthy and grounding — perfect for autumn." },
  { id: "amber_oud",    name: "Amber & Oud",   family: "warm",     notes: "Amber resin, oud wood, smoke.",           description: "Rich and intoxicating — for the boldest moments." },
  { id: "honey_almond", name: "Honey Almond",  family: "gourmand", notes: "Wild honey, sweet almond, vanilla milk.", description: "Sweet and edible — a true treat." },
  { id: "bergamot_neroli",name: "Bergamot & Neroli",family: "citrus",notes: "Italian bergamot, orange blossom.",     description: "Bright and uplifting — sunshine in a bottle." },
  { id: "fig_leaf",     name: "Fig Leaf",      family: "fresh",    notes: "Green fig, fig leaf, soft musk.",         description: "Crisp green and lightly sweet — Mediterranean garden." },
  { id: "lavender_woods",name:"Lavender Woods",family: "woody",    notes: "French lavender, white cedar.",           description: "Calming and refined — herbal warmth." },
];

export function getScentById(id: string): ScentOption | undefined {
  return SCENTS.find((s) => s.id === id);
}
