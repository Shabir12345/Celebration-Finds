"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { BuilderValues } from "@/lib/builder/types";
import { getPaletteById, getFoilById }    from "@/lib/builder/options/colors";
import { getFontById, getDesignStyleById } from "@/lib/builder/options/fonts";

interface Props {
  values: BuilderValues;
}

export function ChocolateCardPreview({ values }: Props) {
  const palette = getPaletteById(String(values.palette ?? ""));
  const foil    = getFoilById(String(values.foil_color ?? "gold"));
  const font    = getFontById(String(values.font ?? "serif_classic"));
  const design  = getDesignStyleById(String(values.design_style ?? ""));

  const cardBg = palette?.background.hex ?? "#F5F0EB";
  const ribbon = palette?.ribbon.hex     ?? "#A6BBA0";
  const ribbon2 = palette?.ribbon.hex2;
  const foilHex = foil?.hex              ?? "#D4AF37";

  const monogram = String(values.monogram ?? "");
  const top      = String(values.card_top ?? "");
  const bottom   = String(values.card_bottom ?? "");

  const fontFamily = font?.fontFamily ?? "var(--font-serif)";
  const fontStyle: "italic" | "normal" = font?.italic ? "italic" : "normal";
  const fontWeight = font?.weight ?? 400;

  const motif = designMotif(design?.vibe);

  return (
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden flex items-center justify-center bg-[var(--color-bg-secondary)]">
      {/* Card */}
      <motion.div
        initial={false}
        animate={{ rotate: -2 }}
        className="relative shadow-[0_20px_50px_rgba(28,42,58,0.18)]"
        style={{
          width: "70%",
          aspectRatio: "5/7",
          backgroundColor: cardBg,
          backgroundImage: motif.css,
          backgroundSize: motif.size,
          border: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        {/* Inner border (foil-style) */}
        <div
          className="absolute inset-3 pointer-events-none"
          style={{ border: `1px solid ${foilHex}88` }}
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-8 gap-4">
          {monogram ? (
            <AnimatePresence mode="wait">
              <motion.p
                key={monogram + (font?.id ?? "")}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="leading-none"
                style={{
                  fontFamily, fontStyle, fontWeight: 700,
                  color: foilHex,
                  fontSize: "min(4.5rem, 14vw)",
                  letterSpacing: "0.06em",
                  textShadow: `0 0 1px ${foilHex}`,
                }}
              >
                {monogram.toUpperCase()}
              </motion.p>
            </AnimatePresence>
          ) : (
            <AnimatePresence mode="wait">
              <motion.p
                key={top + (font?.id ?? "")}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="leading-tight"
                style={{
                  fontFamily, fontStyle, fontWeight,
                  color: foilHex,
                  fontSize: "min(1.75rem, 5.5vw)",
                  letterSpacing: "0.02em",
                  textShadow: `0 0 1px ${foilHex}`,
                  maxWidth: "90%",
                }}
              >
                {top || "Your message"}
              </motion.p>
            </AnimatePresence>
          )}

          {bottom && (
            <motion.p
              key={bottom}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="leading-tight"
              style={{
                fontFamily,
                fontStyle: "italic",
                color: foilHex,
                fontSize: "min(0.9rem, 3vw)",
                letterSpacing: "0.04em",
              }}
            >
              {bottom}
            </motion.p>
          )}
        </div>

        {/* Chocolate */}
        <div
          className="absolute bottom-[8%] left-1/2 -translate-x-1/2 rounded-[3px]"
          style={{
            width: "30%",
            aspectRatio: "1/1",
            background: "linear-gradient(135deg, #4A2C1A 0%, #6B3A20 50%, #4A2C1A 100%)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.15)",
          }}
        >
          <div
            className="absolute inset-1.5 rounded-[2px] flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <span className="text-[8px] uppercase tracking-widest opacity-60" style={{ color: "#FFF8E7" }}>
              cocoa
            </span>
          </div>
        </div>
      </motion.div>

      {/* Ribbon overlay across card */}
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          top: "30%",
          height: "10%",
          background: ribbon2
            ? `linear-gradient(180deg, ${ribbon} 50%, ${ribbon2} 50%)`
            : ribbon,
          opacity: 0.92,
          boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
          transform: "rotate(-2deg)",
        }}
      />

      {/* Foil badge */}
      {foil && (
        <motion.div
          key={foil.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 right-4 bg-white/85 backdrop-blur-md px-3 py-2 border rounded-sm"
          style={{ borderColor: `${foilHex}55` }}
        >
          <p className="text-[9px] uppercase tracking-widest font-bold" style={{ color: foilHex }}>
            Foil
          </p>
          <p className="font-serif text-sm italic text-[var(--color-text-primary)]">{foil.name}</p>
        </motion.div>
      )}
    </div>
  );
}

function designMotif(vibe?: string): { css: string; size: string } {
  switch (vibe) {
    case "botanical":
      return {
        css: "radial-gradient(circle at 10% 10%, rgba(166,187,160,0.25) 0 18%, transparent 18%), radial-gradient(circle at 90% 95%, rgba(166,187,160,0.2) 0 22%, transparent 22%)",
        size: "100% 100%",
      };
    case "playful":
      return {
        css: "radial-gradient(circle, rgba(242,216,213,0.35) 12%, transparent 13%)",
        size: "30px 30px",
      };
    case "modern":
      return { css: "linear-gradient(180deg, rgba(0,0,0,0.02), transparent 30%)", size: "100% 100%" };
    case "romantic":
      return {
        css: "radial-gradient(ellipse at top right, rgba(242,216,213,0.45), transparent 60%)",
        size: "100% 100%",
      };
    case "minimal":
      return { css: "none", size: "100% 100%" };
    case "classic":
    default:
      return { css: "linear-gradient(180deg, rgba(212,175,55,0.05), transparent 40%)", size: "100% 100%" };
  }
}
