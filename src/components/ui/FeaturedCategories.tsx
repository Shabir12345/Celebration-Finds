import Link from "next/link";
import Image from "next/image";
import { getDesign } from "@/lib/catalog";

// Real order photos per occasion (see src/lib/catalog.ts).
const categories = [
  { name: "Weddings", href: "/shop/weddings", design: "monogram-1", description: "Perfume and chocolate favors with your names and date." },
  { name: "Baby Showers", href: "/shop/baby-showers", design: "candle-1", description: "Candle and perfume favors for welcoming a new arrival." },
  { name: "Bridal & Bachelorette", href: "/shop/weddings", design: "bridal-1", description: "Blush, bride tribe and shower favors." },
  { name: "Birthdays & More", href: "/shop/birthdays", design: "perfume-5", description: "Milestones, Eid, engagements and corporate gifts." },
];

export default function FeaturedCategories() {
  return (
    <section className="py-24 bg-[var(--color-bg-primary)]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="text-center space-y-3 mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)] tracking-tight">Shop by occasion</h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Every favor is made to order for your event, in your colours.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const img = getDesign(cat.design)!.image;
            return (
              <Link
                key={cat.name}
                href={cat.href}
                className="group relative block h-[380px] overflow-hidden rounded-2xl bg-[var(--color-bg-tertiary)]"
              >
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 space-y-1">
                  <h3 className="text-white font-serif text-2xl">{cat.name}</h3>
                  <p className="text-white/90 text-sm">{cat.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
