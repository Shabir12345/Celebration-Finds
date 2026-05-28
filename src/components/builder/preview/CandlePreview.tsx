"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { BuilderValues } from "@/lib/builder/types";
import { getPaletteById } from "@/lib/builder/options/colors";
import { getScentById }   from "@/lib/builder/options/scents";
import { getFontById }    from "@/lib/builder/options/fonts";

interface Props {
  values: BuilderValues;
}

export function CandlePreview({ values }: Props) {
  const palette = getPaletteById(String(values.palette ?? ""));
  const scent   = getScentById(String(values.scent ?? ""));
  const font    = getFontById(String(values.font ?? "serif_classic"));

  const ribbon  = palette?.ribbon.hex     ?? "#A6BBA0";
  const ribbon2 = palette?.ribbon.hex2;
  const accent  = palette?.accent.hex     ?? "#D4AF37";
  const bg      = palette?.background.hex ?? "#FDFBF7";

  const top    = String(values.card_top    ?? "");
  const bottom = String(values.card_bottom ?? "");

  const fontFamily = font?.fontFamily ?? "var(--font-serif)";
  const fontStyle: "italic" | "normal" = font?.italic ? "italic" : "normal";
  const fontWeight = font?.weight ?? 400;

  return (
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden flex items-end justify-center" style={{ backgroundColor: bg }}>
      <div
        aria-hidden
        className="absolute inset-[20%] rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: ribbon }}
      />

      {/* Vessel */}
      <div className="relative" style={{ width: "55%", height: "70%" }}>
        {/* Glass vessel */}
        <div
          className="absolute inset-x-0 bottom-0 rounded-b-md rounded-t-sm overflow-hidden"
          style={{
            top: "12%",
            background: "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.15) 70%, rgba(0,0,0,0.04) 100%), #F5F0EB",
            boxShadow: "inset 0 0 30px rgba(0,0,0,0.05), 0 16px 40px rgba(28,42,58,0.15)",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          {/* Wax line */}
          <div className="absolute inset-x-0" style={{ top: "12%", height: "1px", background: "rgba(0,0,0,0.06)" }} />
          {/* Wick */}
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{ top: "8%", width: "2px", height: "5%", background: "#3A2A1A" }}
          />
          {/* Flame */}
          <motion.div
            animate={{ scaleY: [1, 1.1, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: "3%", width: "10px", height: "16px",
              background: "radial-gradient(ellipse at center, #FFE08A 0%, #FF9933 60%, transparent 100%)",
              borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
              filter: "blur(0.4px)",
            }}
          />

          {/* Label */}
          <div
            className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center text-center px-3 py-2 rounded-sm"
            style={{
              top: "32%", width: "78%", height: "44%",
              backgroundColor: "rgba(255,255,255,0.75)",
              backdropFilter: "blur(2px)",
              border: `1px solid ${accent}33`,
            }}
          >
            <p className="text-[8px] uppercase tracking-[0.3em] mb-1" style={{ color: accent, fontWeight: 600 }}>
              {scent?.family ?? "Signature"}
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={top + (font?.id ?? "")}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="leading-tight break-words"
                style={{ fontFamily, fontStyle, fontWeight, color: "#2D2B2A", fontSize: "min(1.05rem, 3.4vw)" }}
              >
                {top || "Your name"}
              </motion.p>
            </AnimatePresence>
            {bottom && (
              <motion.p
                key={bottom}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] mt-1 italic"
                style={{ color: "#5C5856" }}
              >
                {bottom}
              </motion.p>
            )}
          </div>
        </div>

        {/* Ribbon at neck */}
        <div
          className="absolute left-0 right-0 pointer-events-none rounded-sm"
          style={{
            top: "13%",
            height: "5%",
            background: ribbon2
              ? `linear-gradient(135deg, ${ribbon} 50%, ${ribbon2} 50%)`
              : ribbon,
            boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
          }}
        />
      </div>

      {scent && (
        <motion.div
          key={scent.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 right-4 bg-white/85 backdrop-blur-md px-3 py-2 border rounded-sm"
          style={{ borderColor: `${accent}55` }}
        >
          <p className="text-[9px] uppercase tracking-widest font-bold" style={{ color: accent }}>
            Scent note
          </p>
          <p className="font-serif text-sm italic text-[var(--color-text-primary)]">{scent.name}</p>
        </motion.div>
      )}
    </div>
  );
}
