"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { BuilderValues } from "@/lib/builder/types";
import { getPaletteById } from "@/lib/builder/options/colors";
import { getScentById }   from "@/lib/builder/options/scents";
import { getFontById }    from "@/lib/builder/options/fonts";

interface Props {
  values: BuilderValues;
}

export function PerfumeRollerPreview({ values }: Props) {
  const palette = getPaletteById(String(values.palette ?? ""));
  const scent   = getScentById(String(values.scent ?? ""));
  const font    = getFontById(String(values.font ?? "serif_classic"));

  const ribbon  = palette?.ribbon.hex     ?? "#F5F0EB";
  const ribbon2 = palette?.ribbon.hex2;
  const accent  = palette?.accent.hex     ?? "#D4AF37";
  const bg      = palette?.background.hex ?? "#FDFBF7";

  const cardTop    = String(values.label_top    ?? "");
  const cardBottom = String(values.label_bottom ?? "");
  const vinylText  = String(values.vinyl_text   ?? "").trim();

  const fontFamily = font?.fontFamily ?? "var(--font-serif)";
  const fontStyle: "italic" | "normal" = font?.italic ? "italic" : "normal";
  const fontWeight = font?.weight ?? 400;

  const scentTint = tintScent(scent?.family);

  return (
    <div
      className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden flex items-center justify-center luxury-transition"
      style={{ backgroundColor: bg }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute inset-[10%] rounded-full blur-3xl opacity-35 luxury-transition"
        style={{ backgroundColor: ribbon }}
      />

      {/* ── Backing card ────────────────────────────────────────────── */}
      <div
        className="absolute rounded-sm luxury-transition"
        style={{
          width: "60%",
          height: "70%",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: "#FFFDF9",
          border: `1px solid ${accent}44`,
          boxShadow: "0 4px 24px rgba(28,42,58,0.10), 0 1px 4px rgba(28,42,58,0.06)",
        }}
      >
        {/* Card top text */}
        <div
          className="absolute left-0 right-0 flex flex-col items-center"
          style={{ top: "14%" }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={`top-${cardTop}-${font?.id}`}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center leading-snug break-words px-4"
              style={{
                fontFamily,
                fontStyle,
                fontWeight,
                color: "#2D2B2A",
                fontSize: "min(1rem, 3.2vw)",
              }}
            >
              {cardTop || "Your Name"}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Card centre decoration */}
        <div
          className="absolute left-0 right-0 flex flex-col items-center gap-1"
          style={{ top: "44%", transform: "translateY(-50%)" }}
        >
          <div
            className="w-8 h-[1px] opacity-30"
            style={{ backgroundColor: accent }}
          />
          <p
            className="text-[7px] uppercase tracking-[0.35em] px-4 text-center"
            style={{ color: `${accent}99` }}
          >
            {scent?.family ?? "Signature"} · {scent?.name ?? "Fragrance"}
          </p>
          <div
            className="w-8 h-[1px] opacity-30"
            style={{ backgroundColor: accent }}
          />
        </div>

        {/* Card bottom text */}
        <div
          className="absolute left-0 right-0 flex flex-col items-center"
          style={{ bottom: "14%" }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={`bottom-${cardBottom}`}
              initial={{ opacity: 0, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center px-4 italic"
              style={{
                fontFamily,
                color: "#7A7370",
                fontSize: "min(0.65rem, 2.4vw)",
              }}
            >
              {cardBottom || ""}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Ribbon colour bar — decorative strip at left edge */}
        <div
          className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-sm"
          style={{
            background: ribbon2
              ? `linear-gradient(180deg, ${ribbon} 50%, ${ribbon2} 50%)`
              : ribbon,
          }}
        />
      </div>

      {/* ── Perfume roller bottle ──────────────────────────────────── */}
      {/* Bottle assembly — thin and tall, centred, layered above card */}
      <div
        className="relative z-10"
        style={{
          width: "15%",
          height: "74%",
          flexShrink: 0,
        }}
      >
        {/* Cap — dome top */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: 0,
            width: "72%",
            height: "8%",
            background: `linear-gradient(160deg, ${lighten(accent, 20)} 0%, ${accent} 50%, ${shade(accent, -20)} 100%)`,
            borderRadius: "50% 50% 10% 10% / 80% 80% 20% 20%",
            boxShadow: `0 2px 6px ${accent}55`,
          }}
        />

        {/* Collar ring */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: "7.5%",
            width: "88%",
            height: "1.8%",
            background: shade(accent, -30),
            borderRadius: "1px",
          }}
        />

        {/* Neck — narrow section */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: "9.2%",
            width: "52%",
            height: "9%",
            background: `linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 100%), ${scentTint}`,
            boxShadow: "inset 0 0 6px rgba(0,0,0,0.06)",
          }}
        />

        {/* Ribbon at neck */}
        <div
          className="absolute left-1/2 -translate-x-1/2 z-20"
          style={{
            top: "14%",
            width: "140%",
            height: "3.5%",
            background: ribbon2
              ? `linear-gradient(135deg, ${ribbon} 50%, ${ribbon2} 50%)`
              : ribbon,
            boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
          }}
        />
        {/* Bow left tail */}
        <div
          aria-hidden
          className="absolute z-20"
          style={{
            top: "17%",
            left: "8%",
            width: "20%",
            height: "8%",
            background: ribbon2 ?? ribbon,
            clipPath: "polygon(10% 0, 90% 0, 70% 100%, 30% 100%)",
            opacity: 0.9,
          }}
        />
        {/* Bow right tail */}
        <div
          aria-hidden
          className="absolute z-20"
          style={{
            top: "17%",
            right: "8%",
            width: "20%",
            height: "8%",
            background: ribbon,
            clipPath: "polygon(10% 0, 90% 0, 70% 100%, 30% 100%)",
            opacity: 0.9,
          }}
        />

        {/* Bottle body — glass */}
        <div
          className="absolute left-1/2 -translate-x-1/2 overflow-hidden"
          style={{
            top: "18%",
            width: "100%",
            height: "76%",
            background: `linear-gradient(170deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.18) 55%, rgba(0,0,0,0.03) 100%), ${scentTint}`,
            boxShadow: "inset -4px 0 12px rgba(0,0,0,0.06), 0 10px 28px rgba(28,42,58,0.20), 2px 0 0 rgba(255,255,255,0.35)",
            border: "1px solid rgba(255,255,255,0.30)",
            borderRadius: "0 0 40% 40% / 0 0 20% 20%",
          }}
        >
          {/* Glass highlight stripe */}
          <div
            aria-hidden
            className="absolute inset-y-3 rounded-full opacity-45"
            style={{
              left: "12%",
              width: "10%",
              background: "linear-gradient(180deg, white, transparent)",
            }}
          />

          {/* Vinyl text on bottle */}
          <AnimatePresence>
            {vinylText && (
              <motion.div
                key={vinylText}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-x-0 flex items-center justify-center"
                style={{ top: "28%", height: "44%" }}
              >
                <div
                  className="flex items-center justify-center px-1 py-2"
                  style={{
                    background: "rgba(255,255,255,0.22)",
                    backdropFilter: "blur(2px)",
                    width: "90%",
                    borderTop: `0.5px solid rgba(255,255,255,0.6)`,
                    borderBottom: `0.5px solid rgba(255,255,255,0.6)`,
                  }}
                >
                  <motion.p
                    style={{
                      writingMode: "vertical-rl",
                      textOrientation: "mixed",
                      fontFamily,
                      fontStyle,
                      fontWeight: Math.max(fontWeight, 500),
                      color: "#2D2B2A",
                      fontSize: "min(0.52rem, 1.8vw)",
                      letterSpacing: "0.15em",
                      lineHeight: 1,
                    }}
                  >
                    {vinylText}
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Roller ball */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0"
          style={{
            width: "46%",
            height: "3.5%",
            background: `radial-gradient(circle at 38% 35%, ${lighten(accent, 30)}, ${shade(accent, -5)})`,
            borderRadius: "50%",
            boxShadow: "0 2px 6px rgba(0,0,0,0.22)",
          }}
        />
      </div>

      {/* Scent badge */}
      {scent && (
        <motion.div
          key={scent.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 right-4 bg-white/85 backdrop-blur-md px-3 py-2 border rounded-sm"
          style={{ borderColor: `${accent}55` }}
        >
          <p className="text-[8px] uppercase tracking-widest font-bold" style={{ color: accent }}>
            Scent note
          </p>
          <p className="font-serif text-sm italic text-[var(--color-text-primary)]">{scent.name}</p>
        </motion.div>
      )}

      {/* Vinyl badge — shows when vinyl text is set */}
      <AnimatePresence>
        {vinylText && (
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            className="absolute bottom-4 left-4 bg-white/85 backdrop-blur-md px-3 py-2 border rounded-sm"
            style={{ borderColor: `${accent}55` }}
          >
            <p className="text-[8px] uppercase tracking-widest font-bold" style={{ color: accent }}>
              Vinyl
            </p>
            <p className="font-serif text-xs italic text-[var(--color-text-primary)]">+$1 / bottle</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function shade(hex: string, percent: number): string {
  const v = hex.replace("#", "");
  if (v.length < 6) return hex;
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c + (c * percent) / 100)));
  return `rgb(${f(r)}, ${f(g)}, ${f(b)})`;
}

function lighten(hex: string, amount: number): string {
  const v = hex.replace("#", "");
  if (v.length < 6) return hex;
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  const f = (c: number) => Math.min(255, Math.round(c + (255 - c) * (amount / 100)));
  return `rgb(${f(r)}, ${f(g)}, ${f(b)})`;
}

function tintScent(family?: string): string {
  switch (family) {
    case "floral":   return "rgba(242, 216, 213, 0.45)";
    case "woody":    return "rgba(182, 142, 105, 0.40)";
    case "fresh":    return "rgba(191, 215, 228, 0.45)";
    case "warm":     return "rgba(212, 175, 55, 0.35)";
    case "gourmand": return "rgba(216, 178, 138, 0.45)";
    case "citrus":   return "rgba(255, 215, 130, 0.45)";
    default:         return "rgba(240, 235, 228, 0.50)";
  }
}
