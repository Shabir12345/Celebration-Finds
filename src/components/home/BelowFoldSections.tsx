"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

// All below-fold components that need ssr:false must live in a Client Component
const HomeBuilderTeaser = dynamic(
  () => import("@/components/builder/HomeBuilderTeaser").then((m) => ({ default: m.HomeBuilderTeaser })),
  {
    loading: () => (
      <div className="h-64 animate-pulse bg-[var(--color-bg-secondary)] rounded-3xl mx-6" />
    ),
  }
);

const TestimonialsSection = dynamic(
  () => import("@/components/ui/TestimonialsSection").then((m) => ({ default: m.TestimonialsSection }))
);

const LookbookGrid = dynamic(
  () => import("@/components/ui/LookbookGrid").then((m) => ({ default: m.LookbookGrid })),
  {
    loading: () => (
      <div className="h-96 animate-pulse bg-[var(--color-bg-secondary)]" />
    ),
  }
);

const InquiryForm = dynamic(
  () => import("@/components/ui/InquiryForm").then((m) => ({ default: m.InquiryForm })),
  {
    loading: () => (
      <div className="h-[500px] animate-pulse bg-[var(--color-bg-secondary)] rounded-sm max-w-2xl mx-auto w-full" />
    ),
  }
);

// Curated gallery photos — replace these with real event photos via Sanity when available
const GALLERY_PHOTOS = [
  { id: "g1", src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600", alt: "Wedding favor candles with gold foil" },
  { id: "g2", src: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600", alt: "Luxury gift box with ribbon" },
  { id: "g3", src: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600", alt: "Custom baby shower favors" },
  { id: "g4", src: "https://images.unsplash.com/photo-1623126387971-5197711446a8?auto=format&fit=crop&q=80&w=600", alt: "Corporate branded gift set" },
  { id: "g5", src: "https://images.unsplash.com/photo-1603006905393-c36f51953282?auto=format&fit=crop&q=80&w=600", alt: "Handmade party favor details" },
  { id: "g6", src: "https://images.unsplash.com/photo-1595113316349-9fa4ee24ef88?auto=format&fit=crop&q=80&w=600", alt: "Elegant bridal shower favors" },
  { id: "g7", src: "https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?auto=format&fit=crop&q=80&w=600", alt: "Custom candle favor close-up" },
  { id: "g8", src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600&h=600", alt: "Celebration party favors display" },
];

interface LookbookItem {
  id: string;
  title: string;
  client: string;
  imageUrl: string;
  size: "1x1" | "1x2" | "2x2";
}

interface BelowFoldSectionsProps {
  lookbookItems: LookbookItem[];
}

export default function BelowFoldSections({ lookbookItems }: BelowFoldSectionsProps) {
  return (
    <>
      {/* Adaptive Gift Builder teaser */}
      <div className="below-fold border-t border-[var(--color-border-subtle)]/50 pt-16">
        <HomeBuilderTeaser />
      </div>

      {/* Testimonials Grid */}
      <div className="below-fold">
        <TestimonialsSection />
      </div>

      {/* Instagram / Real Celebrations Gallery */}
      <section className="below-fold py-24 px-6 bg-white border-t border-[var(--color-border-subtle)]/50">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-accent-gold-text)] mb-4 block">
              @celebrationfinds
            </span>
            <h2 className="text-h2 font-serif text-[var(--color-text-primary)] mb-3">
              Real Celebrations, Real Moments
            </h2>
            <p className="text-body-m text-[var(--color-text-secondary)] font-light max-w-lg mx-auto">
              Tag us in your celebration — we&apos;d love to share your story.
            </p>
          </div>

          {/* 4×2 square grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {GALLERY_PHOTOS.map((photo) => (
              <div key={photo.id} className="relative aspect-square overflow-hidden group bg-[var(--color-bg-secondary)]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {photo.alt}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="https://www.instagram.com/celebrationfinds"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold-text)] luxury-transition group"
            >
              <span>Follow our journey → @celebrationfinds</span>
              <div className="w-8 h-px bg-current group-hover:w-14 luxury-transition" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lookbook Grid Showcase */}
      <section className="below-fold py-24 bg-[var(--color-bg-secondary)]/30">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-text-tertiary)] mb-4 block">
            Event Portfolio
          </span>
          <h2 className="text-h2 font-serif text-[var(--color-text-primary)] mb-4">The Lookbook</h2>
          <p className="text-body-m text-[var(--color-text-secondary)] font-light max-w-xl mx-auto italic">
            Visual chronicles of distinguished events, enhanced by our custom creations.
          </p>
        </div>
        <LookbookGrid items={lookbookItems} />
      </section>

      {/* Inquiry Form Call to Action */}
      <section className="below-fold py-32 bg-[var(--color-bg-primary)] border-t border-[var(--color-border-subtle)]">
        <InquiryForm />
      </section>
    </>
  );
}
