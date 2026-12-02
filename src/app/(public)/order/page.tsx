import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import OrderClient from "./OrderClient";
import { FAVORS } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";
import { PERFUME_LOW, PERFUME_PRICE_SUMMARY } from "@/lib/perfume-pricing";

export const metadata: Metadata = {
  title: "Order Personalized Perfume Favors Online",
  description:
    `Order personalized perfume favors from $${PERFUME_LOW.toFixed(2)} in 4 quick steps. Pay online, then approve your free design proof before we start. Handmade in the GTA, shipped across Canada.`,
  alternates: { canonical: "/order" },
  openGraph: {
    title: "Order Custom Party Favors | Celebration Finds",
    description: "Pick a favor, pick a design, add your names. Free design proof in 24 hours.",
    url: absoluteUrl("/order"),
  },
};

const FAQ = [
  {
    q: "When do I pay, and when do I see my design?",
    a: "You pay securely by card when you order. Within 24 hours we email a free design proof, adjust it until you love it, and start making your favors only after you approve it.",
  },
  {
    q: "How far ahead should I order?",
    a: "Two to three weeks before your event is ideal. Tighter dates are often possible, so send your request and we'll tell you right away.",
  },
  {
    q: "What is the minimum order?",
    a: `25 favors. ${PERFUME_PRICE_SUMMARY}`,
  },
  {
    q: "Do you ship outside the GTA?",
    a: "Yes. Pick up is free in the GTA and we ship across Ontario and Canada at low rates.",
  },
];

export default function OrderPage() {
  const offersLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Custom party favors you can order online",
    itemListElement: FAVORS.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: f.name,
        description: f.description,
        image: f.image.src,
        brand: { "@type": "Brand", name: "Celebration Finds" },
        offers: {
          "@type": "Offer",
          priceCurrency: "CAD",
          price: (f.id === "perfume" ? PERFUME_LOW : f.fromPrice).toFixed(2),
          availability: "https://schema.org/InStock",
          url: absoluteUrl(`/order?favor=${f.id}`),
          eligibleQuantity: { "@type": "QuantitativeValue", minValue: f.minQuantity },
        },
      },
    })),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="bg-[var(--color-bg-primary)] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offersLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="pt-32 pb-10 px-4 md:px-6 max-w-[1200px] mx-auto">
        <Breadcrumb items={[{ label: "Order" }]} />
        <div className="mt-6 max-w-3xl space-y-4">
          <h1 className="font-serif text-4xl md:text-6xl text-[var(--color-text-primary)] tracking-tight">
            Order your personalized perfume favors in 4 easy steps
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Pick a design you love and add your names. Chocolate and candle favors are available too. We send you a free design proof within 24 hours.
            Nothing to pay until you&apos;re happy.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-6 max-w-[1200px] mx-auto pb-20">
        <Suspense fallback={<div className="min-h-[900px]" aria-hidden="true" />}>
          <OrderClient />
        </Suspense>
      </section>

      <section className="px-4 md:px-6 max-w-[900px] mx-auto pb-24">
        <h2 className="font-serif text-3xl text-[var(--color-text-primary)] mb-6">Ordering questions</h2>
        <div className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none flex justify-between items-center font-medium text-[var(--color-text-primary)]">
                {f.q}
                <span className="ml-4 text-[var(--color-text-secondary)] group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-[var(--color-text-secondary)] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
