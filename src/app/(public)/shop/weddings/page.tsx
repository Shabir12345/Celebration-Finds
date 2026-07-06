import { client } from "@/lib/sanity";
import { ALL_PRODUCTS_QUERY } from "@/lib/queries";
import ShopClientShell from "@/components/shop/ShopClientShell";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Custom Wedding Favors Toronto | Handmade & Personalized | Celebration Finds",
  description: "Handcrafted custom wedding favors made in Toronto. Personalized candles, chocolate cards, perfume favors & more. Minimum 25 items. Ships across Canada.",
  alternates: { canonical: "/shop/weddings" },
};

const FAQ = [
  {
    q: "What is the minimum order for custom wedding favors?",
    a: "Our standard minimum is 25 items per order. For corporate or large-scale events ordering 100+ pieces, custom pricing is available.",
  },
  {
    q: "How far in advance should I order wedding favors?",
    a: "We recommend placing your order 6 to 8 weeks before your wedding date. Our standard production time is 2 to 3 weeks, with expedited options available for time-sensitive orders.",
  },
  {
    q: "Can I personalize each favor with individual guest names?",
    a: "Yes. For intimate weddings and small orders, we can personalize each piece with an individual guest name. Contact us to discuss your specific requirements.",
  },
  {
    q: "Do you ship custom wedding favors across Canada?",
    a: "Yes. We ship insured to all provinces across Canada. We also accommodate venue delivery for local Toronto and GTA weddings.",
  },
];

export default async function WeddingFavorsPage() {
  let products: any[] = [];
  try {
    products = await client.fetch(ALL_PRODUCTS_QUERY, {}, { next: { revalidate: 3600 } });
  } catch {}

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <div className="bg-[var(--color-bg-primary)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="pt-40 pb-16 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]">
        <div className="container mx-auto px-4 md:px-6 flex flex-col items-center justify-center text-center space-y-6">
          <Breadcrumb items={[{ label: "Shop", href: "/shop" }, { label: "Wedding Favors" }]} />
          <div className="space-y-4 max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold)]">Wedding Favors</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[var(--color-text-primary)] tracking-tighter leading-none">
              Custom Wedding Favors Toronto
            </h1>
          </div>
          <p className="font-sans text-sm md:text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto font-medium leading-relaxed">
            Handmade custom wedding favors crafted in our Toronto studio. Personalized soy wax candles, chocolate favor cards, ribbon boxes, and bespoke fragrance favors — each made by hand with real gold foil and premium materials. Minimum 25 items. Ships across Canada.
          </p>
        </div>
      </section>

      {/* Products */}
      <ShopClientShell products={products} initialCategory="Wedding" />

      {/* Rich content for SEO */}
      <section className="py-20 bg-white border-t border-[var(--color-border-subtle)]/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="prose prose-slate max-w-none space-y-8">
            <h2 className="font-serif text-3xl font-bold text-[var(--color-text-primary)]">
              Why Choose Handmade Custom Wedding Favors?
            </h2>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              Custom wedding favors from Celebration Finds are not mass-produced. Every piece is poured, tied, stamped, and assembled by hand in our Toronto studio. When your guests pick up their favor, they can feel the difference — the weight of the candle, the texture of the foil, the precision of the ribbon bow. That quality is what turns a favor into a keepsake.
            </p>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              We specialize in personalized wedding favors that match your exact vision. You choose the scent, the ribbon color, the foil text, and the quantity. We handcraft every piece and ship insured directly to your venue or home. Most orders arrive within 2 to 3 weeks of production, and we recommend ordering 6 to 8 weeks before your wedding date.
            </p>

            <h2 className="font-serif text-3xl font-bold text-[var(--color-text-primary)] mt-10">
              Our Most Popular Wedding Favors
            </h2>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              Our best-selling custom wedding favor is the <strong>Custom Soy Wax Candle</strong> — hand-poured with 100% natural soy wax, personalized with your names and wedding date in real gold foil, and available in a range of warm, clean scents. It is a universally loved gift that guests actually light at home for months after the wedding.
            </p>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              Our <strong>Personalized Chocolate Favor Cards</strong> are another favourite — premium Belgian chocolate wrapped in a custom monogram sleeve, elegant and indulgent. And our <strong>Personalized Ribbon Favor Boxes</strong> offer unmatched flexibility: a matte luxury box hand-tied with velvet ribbon in your wedding colors, ready to fill with any keepsake you choose.
            </p>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              Every wedding favor ships across Canada, insured. For Toronto and GTA weddings, we also accommodate venue delivery.
            </p>
          </div>

          {/* FAQ */}
          <div className="mt-16 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[var(--color-text-primary)]">Common Questions</h2>
            {FAQ.map(({ q, a }) => (
              <div key={q} className="border-b border-[var(--color-border-subtle)] pb-6">
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-2">{q}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 p-8 bg-[var(--color-bg-secondary)] rounded-2xl text-center space-y-4">
            <p className="font-serif text-xl font-bold text-[var(--color-text-primary)]">
              Can&apos;t find exactly what you&apos;re looking for?
            </p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              We create fully custom wedding favors for every aesthetic and budget. Tell us about your vision.
            </p>
            <Link href="/#inquiry" className="inline-block px-8 py-3 bg-[var(--color-text-primary)] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-[var(--color-accent-gold)] transition-all">
              Get in Touch →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
