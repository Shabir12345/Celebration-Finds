import type { ProductType, ProductTypePreset } from "../types";
import { perfumeRollerPreset } from "./perfume-roller";
import { chocolateCardPreset } from "./chocolate-card";
import { candlePreset } from "./candle";
import { giftBoxPreset } from "./gift-box";
import { foilCardPreset } from "./foil-card";
import { ribbonTagPreset } from "./ribbon-tag";

export const PRESETS: Record<ProductType, ProductTypePreset> = {
  perfume_roller: perfumeRollerPreset,
  chocolate_card: chocolateCardPreset,
  candle:         candlePreset,
  gift_box:       giftBoxPreset,
  foil_card:      foilCardPreset,
  ribbon_tag:     ribbonTagPreset,
};

export const PRESET_LIST: ProductTypePreset[] = [
  perfumeRollerPreset,
  chocolateCardPreset,
  candlePreset,
  giftBoxPreset,
  foilCardPreset,
  ribbonTagPreset,
];

export function getPreset(type: ProductType): ProductTypePreset {
  return PRESETS[type] ?? perfumeRollerPreset;
}
