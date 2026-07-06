import { client } from "@/lib/sanity";
import { ALL_PRODUCTS_QUERY } from "@/lib/queries";
import ShopClientShell from "@/components/shop/ShopClientShell";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Corporate Gift Favors | Branded & Luxury | Celebration Finds",
  description: "Premium branded corporate favors and gift sets for events, galas, and VIP clients. Custom logo personalization. Toronto-based. Bulk pricing available.",
  alternates: { canonical: "/shop/corporate" },
};

const FAQ = [
  {
    q: "Can you put our company logo on corporate gift favors?",
    a: "Yes. We offer logo personalization for corporate orders, including gold foil logo stamping on candle sleeves, ribbon tags, and gift box lids. Provide your logo file in vector format and we will handle the rest.",
  },
  {
    q: "What is the minimum order for corporate gifts?",
    a: "Our standard minimum is 20 items for corporate gift sets. For large volume orders of 100+ pieces, custom pricing and priority production are available.",
  },
  {
    q: "Do you offer corporate gift programs for ongoing orders?",
    a: "Yes. We work with corporate clients on recurring gifting programs — for client appreciation, employee recognition, seasonal gifts, and event series. Contact us to discuss a partnership.",
  },
  {
    q: "How quickly can you produce corporate gifts for an event?",
    a: "Our standard production time is 2 to 3 weeks. For time-sensitive corporate events, expedited production is available — contact us to confirm availability for your deadline.",
  },
];

export default async function CorporateGiftsPage() {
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

      <section className="pt-40 pb-16 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]">
        <div className="container mx-auto px-4 md:px-6 flex flex-col items-center justify-center text-center space-y-6">
          <Breadcrumb items={[{ label: "Shop", href: "/shop" }, { label: "Corporate Gifts" }]} />
          <div className="space-y-4 max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold)]">Corporate Gifts & Event Favors</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[var(--color-text-primary)] tracking-tighter leading-none">
              Luxury Corporate Gift Favors
            </h1>
          </div>
          <p className="font-sans text-sm md:text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto font-medium leading-relaxed">
            Premium branded corporate gift favors and event sets, personalized with your company logo and colors. Made by hand in Toronto for galas, conferences, and VIP client gifting. Bulk pricing available for orders of 100+. Ships across Canada.
          </p>
        </div>
      </section>

      <ShopClientShell products={products} initialCategory="Corporate Events" />

      <section className="py-20 bg-white border-t border-[var(--color-border-subtle)]/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-8">
          <h2 className="font-serif text-3xl font-bold text-[var(--color-text-primary)]">
            Corporate Gifts That Actually Represent Your Brand
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Generic corporate gifts — the kind you buy in bulk from a catalogue — communicate nothing about your brand values. A handmade, custom-branded gift from Celebration Finds communicates exactly the opposite: that your company cares about quality, thoughtfulness, and the people it is giving to.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Our <strong>Luxury Corporate Gift Set</strong> is assembled by hand with premium branded items, personalized with your company logo and colors in real gold foil, and presented in a matte presentation box with custom tissue and ribbon. It is the gift VIP clients actually keep on their desks — and talk about at their next meeting.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            We also work with event planners and HR teams on ongoing corporate gifting programs — for client appreciation events, holiday gifting, employee onboarding, and gala event favors. For Toronto and GTA events, we can coordinate venue delivery directly. For national clients, we ship insured to all Canadian provinces.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Minimum order is 20 items, with volume pricing for orders of 100 or more. Contact us to discuss your corporate gifting needs — we are happy to provide a custom quote for your event or program.
          </p>

          <div className="mt-10 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[var(--color-text-primary)]">Frequently Asked Questions</h2>
            {FAQ.map(({ q, a }) => (
              <div key={q} className="border-b border-[var(--color-border-subtle)] pb-6">
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-2">{q}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-[var(--color-bg-secondary)] rounded-2xl text-center space-y-4">
            <p className="font-serif text-xl font-bold text-[var(--color-text-primary)]">Ready to elevate your corporate gifting?</p>
            <p className="text-sm text-[var(--color-text-secondary)]">Tell us about your event, your brand, and your budget. We will create a proposal that fits perfectly.</p>
            <Link href="/wholesale" className="inline-block px-8 py-3 bg-[var(--color-text-primary)] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-[var(--color-accent-gold)] transition-all">
              Apply for a Partnership →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
