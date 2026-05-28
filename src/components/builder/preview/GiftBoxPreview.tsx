"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { BuilderValues } from "@/lib/builder/types";
import { getPaletteById } from "@/lib/builder/options/colors";
import { getOccasionById } from "@/lib/builder/options/occasions";
import { getFontById }    from "@/lib/builder/options/fonts";

interface Props {
  values: BuilderValues;
}

export function GiftBoxPreview({ values }: Props) {
  const palette  = getPaletteById(String(values.palette ?? ""));
  const occasion = getOccasionById(String(values.occasion ?? ""));
  const font     = getFontById(String(values.font ?? "italic_serif"));

  const ribbon  = palette?.ribbon.hex     ?? "#A6BBA0";
  const ribbon2 = palette?.ribbon.hex2;
  const accent  = palette?.accent.hex     ?? "#D4AF37";
  const bg      = palette?.background.hex ?? "#FDFBF7";

  const message = String(values.message ?? "");

  const fontFamily = font?.fontFamily ?? "var(--font-serif)";
  const fontStyle: "italic" | "normal" = font?.italic ? "italic" : "normal";
  const fontWeight = font?.weight ?? 400;

  return (
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden flex items-center justify-center" style={{ backgroundColor: bg }}>
      <div aria-hidden className="absolute inset-[15%] rounded-full blur-3xl opacity-40" style={{ backgroundColor: ribbon }} />

      {/* Box */}
      <div className="relative" style={{ width: "70%", aspectRatio: "1.15/1" }}>
        {/* Box body */}
        <div
          className="absolute inset-0 rounded-md"
          style={{
            background: "linear-gradient(180deg, #FFF 0%, #F5F0EB 100%)",
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 16px 36px rgba(28,42,58,0.18)",
          }}
        />
        {/* Lid */}
        <div
          className="absolute left-0 right-0 top-0 rounded-t-md"
          style={{
            height: "26%",
            background: "linear-gradient(180deg, #FFFFFF 0%, #F0EAE0 100%)",
            borderBottom: "1px solid rgba(0,0,0,0.07)",
            boxShadow: "0 6px 14px rgba(0,0,0,0.06)",
          }}
        />
        {/* Vertical ribbon */}
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "44%",
            width: "12%",
            background: ribbon2 ? `linear-gradient(135deg, ${ribbon} 50%, ${ribbon2} 50%)` : ribbon,
            boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
          }}
        />
        {/* Horizontal ribbon */}
        <div
          className="absolute left-0 right-0"
          style={{
            top: "37%",
            height: "10%",
            background: ribbon2 ? `linear-gradient(135deg, ${ribbon} 50%, ${ribbon2} 50%)` : ribbon,
            boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
          }}
        />
        {/* Bow */}
        <div className="absolute left-1/2 -translate-x-1/2" style={{ top: "30%", width: "30%", aspectRatio: "2/1" }}>
          <div className="absolute inset-y-0 left-0" style={{ width: "45%", background: ribbon, clipPath: "ellipse(50% 50% at 50% 50%)" }} />
          <div className="absolute inset-y-0 right-0" style={{ width: "45%", background: ribbon2 ?? ribbon, clipPath: "ellipse(50% 50% at 50% 50%)" }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: "16%", height: "60%", background: accent, borderRadius: "2px" }} />
        </div>

        {/* Tag */}
        {(message || occasion) && (
          <motion.div
            initial={{ opacity: 0, y: 6, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            className="absolute"
            style={{
              right: "-6%", bottom: "12%",
              width: "44%", aspectRatio: "1.4/1",
              backgroundColor: "#FFFFFF",
              boxShadow: "0 6px 14px rgba(0,0,0,0.12)",
              border: `1px solid ${accent}33`,
              borderRadius: "4px",
            }}
          >
            <div className="absolute inset-2 flex flex-col items-center justify-center text-center px-2">
              {occasion && (
                <p className="text-[9px] uppercase tracking-widest mb-1" style={{ color: accent, fontWeight: 700 }}>
                  {occasion.emoji} {occasion.name}
                </p>
              )}
              <AnimatePresence mode="wait">
                <motion.p
                  key={message + (font?.id ?? "")}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="leading-tight"
                  style={{
                    fontFamily, fontStyle, fontWeight,
                    color: "#2D2B2A", fontSize: "min(0.85rem, 2.6vw)",
                  }}
                >
                  {message || "A note for your guest…"}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
