export const revalidate = 3600;

import { client } from "@/lib/sanity";
import { HeroSection } from "@/components/ui/HeroSection";
import { TrustBanner } from "@/components/ui/TrustBanner";
import { ProductCard } from "@/components/ui/ProductCard";
import { FAQSection } from "@/components/ui/FAQSection";
import FeaturedCategories from "@/components/ui/FeaturedCategories";
import { ValueProposition } from "@/components/ui/ValueProposition";
import { HowItWorksSection } from "@/components/ui/HowItWorksSection";
import BelowFoldSections from "@/components/home/BelowFoldSections";
import ShopProductCard from "@/components/shop/ProductCard";

const lookbookItems = [
  {
    id: "lb1",
    title: "The Summer Solstice",
    client: "Summer Garden Party",
    imageUrl:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1080",
    size: "2x2" as const,
  },
  {
    id: "lb2",
    title: "Midnight Noir",
    client: "Creative Launch Event",
    imageUrl:
      "https://images.unsplash.com/photo-1623126387971-5197711446a8?auto=format&fit=crop&q=80&w=1080",
    size: "1x2" as const,
  },
  {
    id: "lb3",
    title: "Blush Romance",
    client: "Private Wedding",
    imageUrl:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1080",
    size: "1x1" as const,
  },
  {
    id: "lb4",
    title: "Gilded Era",
    client: "Luxury Gala",
    imageUrl:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=1080",
    size: "1x1" as const,
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the recommended lead time for bespoke orders?",
      acceptedAnswer: { "@type": "Answer", text: "We recommend placing your order 6–8 weeks before your event. Our standard production time is 2–3 weeks, with expedited options available for time-sensitive orders." },
    },
    {
      "@type": "Question",
      name: "Can I preview my customized selections before production?",
      acceptedAnswer: { "@type": "Answer", text: "Yes. Our digital GiftBuilder provides a high-fidelity rendering of your chosen specifications, allowing you to review foil stamping, palette alignments, and component selections instantly." },
    },
    {
      "@type": "Question",
      name: "Do you accommodate high-volume corporate or grand-scale events?",
      acceptedAnswer: { "@type": "Answer", text: "Yes. We maintain a dedicated fulfillment protocol for grand-scale galas and corporate gifting, complete with tiered pricing structures for extensive commissions." },
    },
    {
      "@type": "Question",
      name: "What defines the premium nature of your products?",
      acceptedAnswer: { "@type": "Answer", text: "We use heavy-stock textured vellum, authentic metallic foil stamping, and sustainably harvested natural soy waxes, ensuring every touchpoint exudes refinement." },
    },
    {
      "@type": "Question",
      name: "Are you able to precisely match my event's unique color palette?",
      acceptedAnswer: { "@type": "Answer", text: "We offer a curated spectrum of hues designed to harmonize with modern aesthetics, from subtle blushes to deep emeralds." },
    },
    {
      "@type": "Question",
      name: "Will the favors require assembly upon delivery?",
      acceptedAnswer: { "@type": "Answer", text: "No. Your order will arrive flawlessly assembled, elegantly packaged, and immediately ready for placement at your venue." },
    },
  ],
};

export default async function Home() {
  let featuredProducts: any[] = [];
  try {
    featuredProducts = await client.fetch(
      `*[_type == "product" && isActive != false] | order(isFeatured desc, _createdAt desc) [0...4] {
        _id, name, "slug": slug.current, "price": priceBase, minQuantity,
        "category": category->name, "image": images[0].asset->url, isFeatured
      }`,
      {},
      { next: { revalidate: 3600 } }
    );
  } catch {
    // fall through to hardcoded
  }

  return (
    <div className="bg-[var(--color-bg-primary)] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      {/* ── ABOVE FOLD ──────────────────────────────────────────────── */}
      <HeroSection
        type="full-bleed"
        headline="Unforgettable Impressions, Expertly Crafted."
        subheadline="Elevate your significant milestones with bespoke, artisanal favors designed to reflect your unique vision and leave a lasting legacy of appreciation."
        ctaText="Begin Personalizing"
        imageUrl="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2069"
        ctaHref="/builder"
        secondaryCtaText="Explore Bestsellers"
        secondaryCtaHref="#signature-collection"
      />

      {/* Trust Banner */}
      <TrustBanner />

      {/* Signature Collection */}
      <section id="signature-collection" className="py-24 px-6 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent-gold)] mb-3 block">
              Signature Collection
            </span>
            <h2 className="text-h2 font-serif text-[var(--color-text-primary)] mb-2">Renowned Favorites</h2>
            <p className="text-body-m text-[var(--color-text-secondary)] font-light italic">
              Meticulously curated pieces preferred by our most distinguished clients.
            </p>
          </div>
          <a
            href="/shop"
            className="group flex items-center gap-3 text-ui font-medium uppercase tracking-widest text-sm luxury-transition hover:text-[var(--color-accent-gold)] mt-6 md:mt-0"
          >
            <span>Explore Collection</span>
            <div className="w-10 h-px bg-[var(--color-text-tertiary)] group-hover:bg-[var(--color-accent-gold)] group-hover:w-16 luxury-transition" />
          </a>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 px-4">
            {featuredProducts.map((product) => (
              <ShopProductCard
                key={product._id}
                id={product._id}
                name={product.name}
                slug={product.slug}
                price={product.price}
                minQuantity={product.minQuantity}
                category={product.category || "Signature Collection"}
                image={product.image}
                isFeatured={product.isFeatured}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 px-4">
            <ProductCard
              id="p1"
              title="Golden Hour Truffles"
              price={28.0}
              badge="Best Seller"
              primaryImage="/images/golden_truffles_1774452516961.png"
              hoverImage="/images/golden_truffles_hover_1774452609879.png"
            />
            <ProductCard
              id="p2"
              title="Signature Scent Candle"
              price={45.0}
              primaryImage="/images/signature_candle_1774452825856.png"
              hoverImage="/images/signature_candle_hover_1774452843163.png"
            />
            <ProductCard
              id="p3"
              title="Velvet Vow Box"
              price={85.0}
              badge="New Request"
              primaryImage="/images/velvet_vow_box_1774453073891.png"
            />
            <ProductCard
              id="p4"
              title="Matte Onyx Flask"
              price={55.0}
              primaryImage="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800"
            />
          </div>
        )}
      </section>

      {/* ── BELOW FOLD (content-visibility: auto + lazy JS) ─────────── */}

      {/* Featured Categories */}
      <div className="below-fold border-t border-[var(--color-border-subtle)]/50 pt-16">
        <FeaturedCategories />
      </div>

      {/* How It Works */}
      <HowItWorksSection />

      {/* Value Proposition */}
      <div className="below-fold">
        <ValueProposition />
      </div>

      {/* FAQ */}
      <section className="below-fold py-24 px-6 max-w-[1440px] mx-auto bg-white rounded-3xl my-24 border border-[var(--color-border-subtle)] shadow-sm">
        <FAQSection
          title="Client Inquiries & Protocol"
          items={[
            {
              question: "What is the recommended lead time for bespoke orders?",
              answer:
                "We recommend placing your order 6–8 weeks before your event. Our standard production time is 2–3 weeks, with expedited options available for time-sensitive orders.",
            },
            {
              question: "Can I preview my customized selections before production?",
              answer:
                "Certainly. Our digital GiftBuilder provides a high-fidelity rendering of your chosen specifications, allowing you to review foil stamping, palette alignments, and component selections instantly.",
            },
            {
              question: "Do you accommodate high-volume corporate or grand-scale events?",
              answer:
                "Yes. We maintain a dedicated fulfillment protocol for grand-scale galas and corporate gifting, complete with tiered pricing structures for extensive commissions.",
            },
            {
              question: "What defines the premium nature of your products?",
              answer:
                "Our commitment to excellence dictates our sourcing: we utilize heavy-stock textured vellum, authentic metallic foil stamping, and sustainably harvested natural soy waxes, ensuring every touchpoint exudes refinement.",
            },
            {
              question: "Are you able to precisely match my event's unique color palette?",
              answer:
                "We offer a meticulously curated spectrum of contemporary hues designed to harmonize flawlessly with modern aesthetics, from subtle, sophisticated blushes to deep, dramatic emeralds.",
            },
            {
              question: "Will the favors require assembly upon delivery?",
              answer:
                "No. Your order will arrive flawlessly assembled, elegantly packaged, and immediately ready for placement at your venue.",
            },
          ]}
        />
      </section>

      {/* Heavy client-only sections (GiftBuilder teaser, Testimonial, Lookbook, Inquiry Form) */}
      <BelowFoldSections lookbookItems={lookbookItems} />
    </div>
  );
}
