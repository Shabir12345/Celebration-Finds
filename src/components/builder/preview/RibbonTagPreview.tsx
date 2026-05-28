"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { BuilderValues } from "@/lib/builder/types";
import { getPaletteById } from "@/lib/builder/options/colors";
import { getFontById }    from "@/lib/builder/options/fonts";

interface Props {
  values: BuilderValues;
}

export function RibbonTagPreview({ values }: Props) {
  const palette = getPaletteById(String(values.palette ?? ""));
  const font    = getFontById(String(values.font ?? "italic_serif"));

  const ribbon  = palette?.ribbon.hex     ?? "#A6BBA0";
  const ribbon2 = palette?.ribbon.hex2;
  const accent  = palette?.accent.hex     ?? "#D4AF37";
  const tagBg   = palette?.background.hex ?? "#F5F0EB";

  const top    = String(values.card_top    ?? "");
  const bottom = String(values.card_bottom ?? "");

  const fontFamily = font?.fontFamily ?? "var(--font-serif)";
  const fontStyle: "italic" | "normal" = font?.italic ? "italic" : "normal";
  const fontWeight = font?.weight ?? 400;

  return (
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden flex items-center justify-center bg-[var(--color-bg-secondary)]">
      <div aria-hidden className="absolute inset-[20%] rounded-full blur-3xl opacity-40" style={{ backgroundColor: ribbon }} />

      {/* Tag */}
      <motion.div
        animate={{ rotate: -6 }}
        className="relative"
        style={{ width: "55%", aspectRatio: "1.4/1" }}
      >
        {/* Hole */}
        <div
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full"
          style={{ width: "8%", aspectRatio: "1/1", background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.15)" }}
        />
        {/* Tag body */}
        <div
          className="absolute"
          style={{
            inset: 0,
            backgroundColor: tagBg,
            clipPath: "polygon(8% 0, 100% 0, 100% 100%, 8% 100%, 0 50%)",
            boxShadow: "0 12px 28px rgba(28,42,58,0.18)",
          }}
        >
          <div className="absolute inset-3 flex flex-col items-center justify-center text-center" style={{ border: `1px solid ${accent}44` }}>
            <AnimatePresence mode="wait">
              <motion.p
                key={top + (font?.id ?? "")}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="leading-tight"
                style={{ fontFamily, fontStyle, fontWeight, color: "#2D2B2A", fontSize: "min(1.5rem, 4.6vw)" }}
              >
                {top || "Thank you"}
              </motion.p>
            </AnimatePresence>
            {bottom && (
              <motion.p
                key={bottom}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="leading-tight italic mt-1"
                style={{ fontFamily, color: accent, fontSize: "min(0.9rem, 2.8vw)" }}
              >
                {bottom}
              </motion.p>
            )}
          </div>
        </div>

        {/* Ribbon strands */}
        <div
          className="absolute"
          style={{
            top: "44%", left: "-25%",
            width: "30%", height: "12%",
            background: ribbon2 ? `linear-gradient(135deg, ${ribbon} 50%, ${ribbon2} 50%)` : ribbon,
            transform: "rotate(-12deg)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
          }}
        />
      </motion.div>
    </div>
  );
}
