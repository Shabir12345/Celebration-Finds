import Image from "next/image";
import { PERFUME_LOW } from "@/lib/perfume-pricing";
import Link from "next/link";
import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import FavorCards from "@/components/home/FavorCards";
import { TrustBanner } from "@/components/ui/TrustBanner";
import { FAQSection } from "@/components/ui/FAQSection";
import FeaturedCategories from "@/components/ui/FeaturedCategories";
import { HowItWorksSection } from "@/components/ui/HowItWorksSection";
import { DESIGNS } from "@/lib/catalog";
import { ORDER_FAQ, faqJsonLd } from "@/lib/faq";

export const metadata: Metadata = {
  title: { absolute: "Personalized Perfume Favors & Party Favors | Celebration Finds" },
  description:
    `Personalized perfume favors from $${PERFUME_LOW.toFixed(2)} for weddings, showers and celebrations. Free design proof in 24 hours. Handmade in the GTA, shipped across Canada.`,
  alternates: { canonical: "/" },
};

// A mix of real orders across favors and occasions.
const GALLERY = ["perfume-2", "monogram-2", "bridal-2", "candle-2", "engagement-1", "chocolate-2", "bachelorette-1", "perfume-3"]
  .map((id) => DESIGNS.find((d) => d.id === id)!)
  .filter(Boolean);

export default function Home() {
  return (
    <div className="bg-[var(--color-bg-primary)] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(ORDER_FAQ)) }} />

      <HomeHero />
      <TrustBanner />

      {/* The three favors you can order online */}
      <section id="signature-collection" className="py-24 px-4 md:px-6 max-w-[1280px] mx-auto scroll-mt-24">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-12">
          <div className="space-y-2">
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)]">Our signature favors</h2>
            <p className="text-[var(--color-text-secondary)] max-w-xl">
              Our perfume favor is the guest favorite. Chocolate and candle favors are made to order too.
            </p>
          </div>
          <Link href="/shop" className="font-semibold text-[var(--color-accent-emerald)] underline underline-offset-4">
            Browse the full shop
          </Link>
        </div>
        <FavorCards />
      </section>

      <HowItWorksSection />

      <FeaturedCategories />

      {/* Real orders */}
      <section className="py-24 px-4 md:px-6 bg-white border-y border-[var(--color-border-subtle)]" aria-labelledby="real-orders">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-10 space-y-3">
            <h2 id="real-orders" className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)]">Real favors we&apos;ve made</h2>
            <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
              Love one of these? Tap it to start your order from that design.
            </p>
          </div>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {GALLERY.map((d) => (
              <li key={d.id}>
                <Link
                  href={`/order?design=${d.id}`}
                  className="group relative block aspect-square overflow-hidden rounded-xl bg-[var(--color-bg-secondary)]"
                >
                  <Image src={d.image.src} alt={d.image.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-sm px-3 py-2">{d.occasion}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-center mt-8">
            <a
              href="https://www.instagram.com/celebrationfinds"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-accent-emerald)] underline underline-offset-4"
            >
              See more on Instagram @celebrationfinds
            </a>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 md:px-6 max-w-[1000px] mx-auto">
        <FAQSection title="Questions before you order" items={ORDER_FAQ} />
      </section>

      {/* Planners + final CTA */}
      <section className="px-4 md:px-6 pb-24">
        <div className="max-w-[1280px] mx-auto rounded-3xl bg-[var(--color-accent-emerald)] text-white p-10 md:p-16 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl md:text-5xl">Planning an event soon?</h2>
            <p className="text-white/90 max-w-2xl">
              Start your order in 2 minutes and get a free design proof tomorrow. Event planners: ask about trade pricing.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-3">
            <Link href="/order" className="inline-flex justify-center rounded-full bg-white text-[var(--color-accent-emerald)] font-semibold px-8 py-4 hover:bg-white/90">
              Start my order
            </Link>
            <Link href="/wholesale" className="inline-flex justify-center rounded-full border border-white text-white font-semibold px-8 py-4 hover:bg-white/10">
              Planner partnerships
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
