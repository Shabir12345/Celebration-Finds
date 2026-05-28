import { Suspense } from "react";
import { BuilderClient } from "./BuilderClient";
import type { ProductType } from "@/lib/builder/types";
import { PRESET_LIST } from "@/lib/builder/presets";
import { client } from "@/lib/sanity";
import { BUILDER_PRODUCT_IMAGES_QUERY } from "@/lib/queries";

interface PageProps {
  searchParams: Promise<{ type?: string }>;
}

const VALID_TYPES: ProductType[] = [
  "perfume_roller", "chocolate_card", "candle", "gift_box", "foil_card", "ribbon_tag",
];

function isValidType(t?: string): t is ProductType {
  return !!t && (VALID_TYPES as string[]).includes(t);
}

export const metadata = {
  title: "Design Your Custom Favor | Celebration Finds",
  description:
    "Build your bespoke party favor — perfume rollers, chocolate favor cards, signature candles, and curated gift boxes. Live preview as you customise.",
};

async function getProductImages(): Promise<Record<string, string>> {
  try {
    const rows: { productType: string; imageUrl: string }[] = await client.fetch(
      BUILDER_PRODUCT_IMAGES_QUERY,
      {},
      { next: { revalidate: 3600 } },
    );
    const map: Record<string, string> = {};
    for (const row of rows) {
      if (row.productType && row.imageUrl && !map[row.productType]) {
        map[row.productType] = row.imageUrl;
      }
    }
    return map;
  } catch {
    return {};
  }
}

export default async function BuilderPage({ searchParams }: PageProps) {
  const [{ type }, productImages] = await Promise.all([
    searchParams,
    getProductImages(),
  ]);
  const initialType: ProductType = isValidType(type) ? type : "perfume_roller";

  return (
    <div className="bg-[var(--color-bg-primary)] min-h-screen pb-24 lg:pb-0">
      <section className="pt-28 pb-10 px-4 md:px-6 max-w-[1440px] mx-auto">
        <div className="text-center space-y-3">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-[var(--color-accent-emerald)]">
            Gift Builder
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)] tracking-tight">
            Design your custom favor
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto italic">
            Pick a favor type, then customise. Your live preview updates as you go.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-6 max-w-[1440px] mx-auto">
        <Suspense fallback={<div className="h-[600px]" />}>
          <BuilderClient
            initialType={initialType}
            presets={PRESET_LIST}
            productImages={productImages}
          />
        </Suspense>
      </section>
    </div>
  );
}
