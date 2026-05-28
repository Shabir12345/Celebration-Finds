"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { ProductType } from "@/lib/builder/types";
import { PRESET_LIST }     from "@/lib/builder/presets";
import { PALETTES }        from "@/lib/builder/options/colors";
import { SCENTS }          from "@/lib/builder/options/scents";
import { ProductPreview }  from "./preview/ProductPreview";
import { cn } from "@/lib/utils";

const SHOWN_TYPES: ProductType[] = ["perfume_roller", "chocolate_card", "candle", "gift_box"];

export function HomeBuilderTeaser() {
  const [productType, setProductType] = useState<ProductType>("perfume_roller");
  const [paletteId, setPaletteId]     = useState<string>(PALETTES[1].id);
  const [scentId, setScentId]         = useState<string>(SCENTS[1].id);

  const visiblePresets = useMemo(
    () => PRESET_LIST.filter((p) => SHOWN_TYPES.includes(p.productType)),
    [],
  );

  const values = useMemo(
    () => ({
      palette: paletteId,
      scent: scentId,
      label_top: "Sarah & Mark",
      label_bottom: "June 14, 2026",
      card_top: "Sarah & Mark",
      card_bottom: "Thank you",
      monogram: "S&M",
      foil_color: "gold",
      design_style: "botanical",
      font: "serif_classic",
      message: "Thank you for celebrating with us.",
    }),
    [paletteId, scentId],
  );

  const builderHref = `/builder?type=${productType}`;

  return (
    <section className="py-24 px-6 max-w-[1440px] mx-auto">
      <div className="text-center mb-12">
        <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-text-tertiary)] mb-3 block">
          Interactive Preview
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-text-primary)] mb-3">
          Design Your Gift in Seconds
        </h2>
        <p className="text-[var(--color-text-secondary)] font-light italic max-w-xl mx-auto">
          Pick a favor, then see your selections come to life.
        </p>
      </div>

      <div className="bg-[var(--color-bg-secondary)] rounded-3xl p-6 md:p-10 border border-[var(--color-border-subtle)]">
        {/* Product type chips */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {visiblePresets.map((preset) => {
            const active = preset.productType === productType;
            return (
              <button
                key={preset.productType}
                type="button"
                onClick={() => setProductType(preset.productType)}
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

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 items-center">
          {/* Controls */}
          <div className="space-y-8">
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-text-tertiary)] mb-3">
                Palette
              </p>
              <div className="grid grid-cols-3 gap-2">
                {PALETTES.slice(0, 6).map((p) => {
                  const active = paletteId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaletteId(p.id)}
                      aria-label={p.name}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2.5 rounded-md border bg-white luxury-transition",
                        active
                          ? "border-[var(--color-accent-emerald)] shadow-md"
                          : "border-[var(--color-border-subtle)] hover:border-[var(--color-text-secondary)]",
                      )}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-black/5 shrink-0"
                        style={
                          p.ribbon.hex2
                            ? { background: `linear-gradient(135deg, ${p.ribbon.hex} 50%, ${p.ribbon.hex2} 50%)` }
                            : { backgroundColor: p.ribbon.hex }
                        }
                      />
                      <span className="text-[11px] text-[var(--color-text-primary)] truncate">{p.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {(productType === "perfume_roller" || productType === "candle") && (
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-text-tertiary)] mb-3">
                  Scent
                </p>
                <div className="flex flex-wrap gap-2">
                  {SCENTS.slice(0, 6).map((s) => {
                    const active = scentId === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setScentId(s.id)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-[11px] tracking-wide border bg-white luxury-transition",
                          active
                            ? "border-[var(--color-accent-emerald)] text-[var(--color-text-primary)]"
                            : "border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-secondary)]",
                        )}
                      >
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <Link
              href={builderHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--color-text-primary)] text-white text-[11px] font-bold uppercase tracking-widest rounded-md luxury-transition shadow-sm hover:brightness-110"
            >
              <span>Launch Full Builder</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Live preview */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={productType}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="max-w-[420px] mx-auto"
              >
                <ProductPreview productType={productType} values={values} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
