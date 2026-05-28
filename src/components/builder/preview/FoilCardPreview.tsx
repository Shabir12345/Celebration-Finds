"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { BuilderValues } from "@/lib/builder/types";
import { getPaletteById, getFoilById }    from "@/lib/builder/options/colors";
import { getFontById, getDesignStyleById } from "@/lib/builder/options/fonts";

interface Props {
  values: BuilderValues;
}

export function FoilCardPreview({ values }: Props) {
  const palette = getPaletteById(String(values.palette ?? ""));
  const foil    = getFoilById(String(values.foil_color ?? "gold"));
  const font    = getFontById(String(values.font ?? "serif_classic"));
  const design  = getDesignStyleById(String(values.design_style ?? ""));

  const cardBg  = palette?.background.hex ?? "#F5F0EB";
  const accent  = palette?.accent.hex     ?? "#D4AF37";
  const foilHex = foil?.hex               ?? "#D4AF37";

  const top    = String(values.card_top    ?? "");
  const bottom = String(values.card_bottom ?? "");

  const fontFamily = font?.fontFamily ?? "var(--font-serif)";
  const fontStyle: "italic" | "normal" = font?.italic ? "italic" : "normal";
  const fontWeight = font?.weight ?? 400;

  return (
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden flex items-center justify-center bg-[var(--color-bg-secondary)]">
      <motion.div
        className="relative shadow-[0_20px_50px_rgba(28,42,58,0.18)]"
        animate={{ rotate: design?.vibe === "playful" ? 1.5 : 0 }}
        style={{
          width: "65%",
          aspectRatio: "5/7",
          backgroundColor: cardBg,
          backgroundImage:
            design?.vibe === "botanical"
              ? "radial-gradient(circle at 8% 6%, rgba(166,187,160,0.32) 0 18%, transparent 18%), radial-gradient(circle at 92% 96%, rgba(166,187,160,0.25) 0 22%, transparent 22%)"
              : design?.vibe === "romantic"
                ? "radial-gradient(ellipse at top right, rgba(242,216,213,0.5), transparent 60%)"
                : "linear-gradient(180deg, rgba(212,175,55,0.06), transparent 40%)",
          backgroundSize: "100% 100%",
          border: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div className="absolute inset-3 pointer-events-none" style={{ border: `1px solid ${foilHex}88` }} />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-8 gap-3">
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
                fontSize: "min(2rem, 6.5vw)",
                letterSpacing: "0.04em",
                textShadow: `0 0 1px ${foilHex}`,
                maxWidth: "90%",
              }}
            >
              {top || "Your message"}
            </motion.p>
          </AnimatePresence>

          {bottom && (
            <motion.p
              key={bottom}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="leading-tight"
              style={{ fontFamily, fontStyle: "italic", color: accent, fontSize: "min(0.95rem, 3.1vw)", letterSpacing: "0.06em" }}
            >
              {bottom}
            </motion.p>
          )}
        </div>
      </motion.div>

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
