import { client } from "@/lib/sanity";
import { ALL_PRODUCTS_QUERY } from "@/lib/queries";
import ShopClientShell from "@/components/shop/ShopClientShell";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Custom Baby Shower Favors Canada | Personalized & Handmade | Celebration Finds",
  description: "Adorable custom baby shower favors — personalized candles, ribbon boxes, and keepsake gifts. Handmade in Toronto. Order for your next celebration.",
  alternates: { canonical: "/shop/baby-showers" },
};

const FAQ = [
  {
    q: "How early should I order baby shower favors?",
    a: "We recommend ordering 4 to 6 weeks before your shower date. Our production time is 2 to 3 weeks, so ordering early gives you plenty of buffer for any adjustments.",
  },
  {
    q: "Can I personalize the favor with the baby's name?",
    a: "Yes. We can personalize each favor with the baby's name, the expected arrival date, and a short message from the parents.",
  },
  {
    q: "What is the minimum order for baby shower favors?",
    a: "Our standard minimum is 25 items. This works well for most baby showers. Extra pieces make great keepsakes for the parents and grandparents.",
  },
  {
    q: "Do you ship baby shower favors across Canada?",
    a: "Yes. We ship insured to all provinces across Canada, including next-day options for the Toronto and GTA area.",
  },
];

export default async function BabyShowerFavorsPage() {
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
          <Breadcrumb items={[{ label: "Shop", href: "/shop" }, { label: "Baby Shower Favors" }]} />
          <div className="space-y-4 max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold)]">Baby Shower Favors</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[var(--color-text-primary)] tracking-tighter leading-none">
              Custom Baby Shower Favors
            </h1>
          </div>
          <p className="font-sans text-sm md:text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto font-medium leading-relaxed">
            Sweet, personalized baby shower favors handmade in our Toronto studio. From pastel soy candles personalized with the baby&apos;s name to ribbon favor boxes in your shower colors — every piece is made by hand with care. Ships across Canada.
          </p>
        </div>
      </section>

      <ShopClientShell products={products} initialCategory="Baby Shower" />

      <section className="py-20 bg-white border-t border-[var(--color-border-subtle)]/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-8">
          <h2 className="font-serif text-3xl font-bold text-[var(--color-text-primary)]">
            Handmade Baby Shower Favors Guests Will Actually Keep
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            A baby shower favor should feel as special as the occasion it celebrates. At Celebration Finds, every custom baby shower favor is made by hand in our Toronto studio and personalized with the baby&apos;s name, arrival date, and a message from the parents. The result is a keepsake guests will display at home long after the shower is over.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Our most popular baby shower favor is the <strong>Baby Shower Bloom Candle</strong> — a hand-poured natural soy wax candle in a soft pastel design, finished with a gentle floral scent and personalized with the baby&apos;s name. It is the favor guests photograph, keep on their nightstand, and remember. Our <strong>Personalized Ribbon Favor Boxes</strong> are equally beloved: a matte luxury box in your chosen shower colors, hand-tied with a satin ribbon and finished with a custom name tag.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Every baby shower favor ships insured across Canada. For Toronto and GTA showers, venue delivery is also available. Our minimum order is 25 items, and we recommend ordering 4 to 6 weeks before your shower date.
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
            <p className="font-serif text-xl font-bold text-[var(--color-text-primary)]">Looking for something more specific?</p>
            <p className="text-sm text-[var(--color-text-secondary)]">We create fully custom baby shower favors for every theme and budget. Tell us about your shower.</p>
            <Link href="/#inquiry" className="inline-block px-8 py-3 bg-[var(--color-text-primary)] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-[var(--color-accent-gold)] transition-all">
              Get in Touch →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
