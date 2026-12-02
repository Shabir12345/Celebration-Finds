"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { ProductType, ProductTypePreset } from "@/lib/builder/types";
import { resolveSchema } from "@/lib/builder/resolveSchema";
import { AdaptiveBuilder } from "@/components/builder/AdaptiveBuilder";
import { cn } from "@/lib/utils";

interface Props {
  presets: ProductTypePreset[];
  /** productType → image URL from Sanity, passed down for the photo toggle */
  productImages?: Record<string, string>;
}

export function BuilderClient({ presets, productImages }: Props) {
  // Read ?type= on the client so the page itself can be pre-rendered (SSG).
  const params = useSearchParams();
  const requested = params.get("type");
  const initialType = (presets.find((p) => p.productType === requested)?.productType ?? "perfume_roller") as ProductType;
  const [productType, setProductType] = useState<ProductType>(initialType);

  const schema = useMemo(
    () => resolveSchema({ productType }),
    [productType],
  );

  const activePreset = presets.find((p) => p.productType === productType);
  const productImage = productImages?.[productType];

  return (
    <div className="space-y-8">
      {/* Type selector */}
      <div className="flex flex-wrap gap-2 justify-center">
        {presets.map((preset) => {
          const active = preset.productType === productType;
          return (
            <button
              key={preset.productType}
              type="button"
              onClick={() => {
                setProductType(preset.productType);
                if (typeof window !== "undefined") {
                  const url = new URL(window.location.href);
                  url.searchParams.set("type", preset.productType);
                  window.history.replaceState({}, "", url);
                }
              }}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest luxury-transition border",
                active
                  ? "bg-[var(--color-accent-emerald)] text-white border-[var(--color-accent-emerald)]"
                  : "bg-white text-[var(--color-text-secondary)] border-[var(--color-border-subtle)] hover:border-[var(--color-text-primary)]",
              )}
            >
              {preset.shortLabel}
            </button>
          );
        })}
      </div>

      {activePreset && (
        <div className="text-center pb-2">
          <p className="font-serif text-xl text-[var(--color-text-primary)]">{activePreset.label}</p>
          <p className="text-sm text-[var(--color-text-secondary)] italic">{activePreset.tagline}</p>
        </div>
      )}

      <AdaptiveBuilder key={productType} schema={schema} productImage={productImage} />
    </div>
  );
}
