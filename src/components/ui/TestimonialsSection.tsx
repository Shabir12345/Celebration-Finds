"use client";

import { motion } from "framer-motion";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  eventType: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Our wedding favors were beyond anything I imagined. Every single guest stopped to admire the packaging — and took theirs home with pride.",
    name: "Sophia M.",
    role: "Bride",
    eventType: "Wedding · Summer 2025",
  },
  {
    quote: "I ordered 150 custom candles for my baby shower and every single one was wrapped with such tenderness. The guests were moved by the thought behind each favor.",
    name: "Aisha K.",
    role: "Baby Shower Host",
    eventType: "Baby Shower · Spring 2025",
  },
  {
    quote: "As an event planner, I've worked with countless vendors. None match the warmth, precision, and genuine care that Celebration Finds brings to every single order.",
    name: "Priya T.",
    role: "Senior Event Planner",
    eventType: "Corporate Gala · Fall 2025",
  },
  {
    quote: "The ribbon favor boxes were the most talked-about detail at my daughter's milestone birthday. Absolutely stunning from the ribbon to the last gold foil detail.",
    name: "Linda C.",
    role: "Birthday Host",
    eventType: "Birthday Celebration · 2025",
  },
  {
    quote: "Celebration Finds elevated our corporate gifting program entirely. The branded sets were impeccable — clients actually called to ask where they came from.",
    name: "James R.",
    role: "Corporate Events Manager",
    eventType: "Corporate Gifting · 2025",
  },
];

const StarRating = () => (
  <div className="flex items-center gap-0.5 mb-4">
    {[...Array(5)].map((_, i) => (
      <span key={i} className="text-[var(--color-accent-gold-text)] text-lg">★</span>
    ))}
  </div>
);

export function TestimonialsSection() {
  // Show 3 on the homepage
  const visible = TESTIMONIALS.slice(0, 3);

  return (
    <section className="py-24 px-6 bg-[var(--color-bg-secondary)]/40 border-t border-[var(--color-border-subtle)]/50">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-accent-gold-text)] mb-4 block">
            Client Love
          </span>
          <h2 className="text-h2 font-serif text-[var(--color-text-primary)] mb-4">
            What Our Clients Say
          </h2>
          <p className="text-body-m text-[var(--color-text-secondary)] font-light max-w-xl mx-auto italic">
            Every celebration deserves a favor that feels as special as the moment itself.
          </p>
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visible.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-[var(--color-border-subtle)] rounded-2xl p-8 flex flex-col gap-4 shadow-sm"
            >
              <StarRating />
              <p className="font-serif text-lg text-[var(--color-text-primary)] leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="pt-4 border-t border-[var(--color-border-subtle)]">
                <p className="font-semibold text-sm text-[var(--color-text-primary)]">{t.name}</p>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-text-tertiary)] mt-0.5">
                  {t.role} · {t.eventType}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
