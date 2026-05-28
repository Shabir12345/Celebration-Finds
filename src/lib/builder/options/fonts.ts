import type { FontOption, DesignStyleOption } from "../types";

export const FONTS: FontOption[] = [
  { id: "serif_classic", name: "Classic Serif",   fontFamily: "var(--font-serif)",                            flourish: "serif" },
  { id: "italic_serif",  name: "Italic Serif",    fontFamily: "var(--font-serif)", italic: true,              flourish: "serif" },
  { id: "modern_sans",   name: "Modern Sans",     fontFamily: "var(--font-sans)",  weight: 500,               flourish: "modern" },
  { id: "script_swirl",  name: "Script Swirl",    fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive", italic: true, flourish: "script" },
  { id: "monogram_bold", name: "Monogram Bold",   fontFamily: "var(--font-serif)", weight: 700,               flourish: "monogram" },
];

export const DESIGN_STYLES: DesignStyleOption[] = [
  { id: "botanical", name: "Botanical",       description: "Eucalyptus and sage motifs.",      vibe: "botanical" },
  { id: "classic",   name: "Classic Elegance",description: "Timeless borders, refined script.", vibe: "classic" },
  { id: "modern",    name: "Modern Minimal",  description: "Clean lines, generous whitespace.", vibe: "modern" },
  { id: "romantic",  name: "Romantic",        description: "Soft florals, blush palette.",     vibe: "romantic" },
  { id: "minimal",   name: "Minimal Monogram",description: "Just initials, expertly placed.",  vibe: "minimal" },
  { id: "playful",   name: "Playful",         description: "Whimsical type, soft pastels.",    vibe: "playful" },
];

export function getFontById(id: string): FontOption | undefined {
  return FONTS.find((f) => f.id === id);
}

export function getDesignStyleById(id: string): DesignStyleOption | undefined {
  return DESIGN_STYLES.find((d) => d.id === id);
}
