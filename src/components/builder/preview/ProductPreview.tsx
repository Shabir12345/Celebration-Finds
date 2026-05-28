"use client";

import type { BuilderValues, ProductType } from "@/lib/builder/types";
import { PerfumeRollerPreview } from "./PerfumeRollerPreview";
import { ChocolateCardPreview } from "./ChocolateCardPreview";
import { CandlePreview }        from "./CandlePreview";
import { GiftBoxPreview }       from "./GiftBoxPreview";
import { FoilCardPreview }      from "./FoilCardPreview";
import { RibbonTagPreview }     from "./RibbonTagPreview";

interface Props {
  productType: ProductType;
  values: BuilderValues;
}

export function ProductPreview({ productType, values }: Props) {
  switch (productType) {
    case "perfume_roller": return <PerfumeRollerPreview values={values} />;
    case "chocolate_card": return <ChocolateCardPreview values={values} />;
    case "candle":         return <CandlePreview values={values} />;
    case "gift_box":       return <GiftBoxPreview values={values} />;
    case "foil_card":      return <FoilCardPreview values={values} />;
    case "ribbon_tag":     return <RibbonTagPreview values={values} />;
    default:               return <PerfumeRollerPreview values={values} />;
  }
}
