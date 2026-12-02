import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { FAQSection } from "@/components/ui/FAQSection";
import { DESIGNS, FAVORS, PERFUME_PACKS } from "@/lib/catalog";
import { faqJsonLd } from "@/lib/faq";
import { PERFUME_HIGH, PERFUME_LOW, PERFUME_QUOTE_FROM, PERFUME_TIERS } from "@/lib/perfume-pricing";
import { absoluteUrl } from "@/lib/site";
import KeyedOrderForm from "./KeyedOrderForm";

// Landing page for the perfume favor: the page Google Ads and the Merchant
// Center feed point to. Everything a buyer needs is on one page: price per
// piece, plain vs. name-on-bottle, minimum, volume pricing and the order form.

const perfume = FAVORS[0];
const top = PERFUME_TIERS[0];
const low = PERFUME_TIERS[PERFUME_TIERS.length - 1];
const m = (n: number) => `$${n.toFixed(2)}`;
const gallery = DESIGNS.filter((d) => d.favor === "perfume").slice(0, 8);

export const metadata: Metadata = {
  title: { absolute: `Personalized Perfume Favors from ${m(PERFUME_LOW)} | Celebration Finds` },
  description: `Custom perfume bottle favors with your names and date, ${m(PERFUME_LOW)}–${m(PERFUME_HIGH)} each (min ${perfume.minQuantity}). The more you order, the less each costs. Free design proof in 24 hours.`,
  alternates: { canonical: "/perfume-favors" },
  openGraph: {
    title: "Personalized Perfume Favors | Celebration Finds",
    description: "Keepsake perfume favors on a custom card. Free design proof in 24 hours.",
    url: absoluteUrl("/perfume-favors"),
    images: [{ url: perfume.image.src, width: perfume.image.width, height: perfume.image.height, alt: perfume.image.alt }],
  },
};

const FAQ = [
  {
    question: "How much are perfume favors?",
    answer: `For ${top.min} to ${top.max} favors: ${m(top.plain)} each with a printed card, or ${m(top.vinyl)} with the name on the bottle in vinyl lettering. The price drops as you order more, down to ${m(low.plain)} (or ${m(low.vinyl)}) at ${low.min}+. Orders of 100+ ship free anywhere in Canada, 150+ also include a free welcome sign, and 200+ include a full-size bottle for the couple. ${PERFUME_QUOTE_FROM}+ favors get a custom quote.`,
  },
  {
    question: "What is the minimum order?",
    answer: `${perfume.minQuantity} perfume favors. Most customers order 50 to 150 for weddings and 25 to 60 for showers.`,
  },
  {
    question: "When do I see my design?",
    answer: "You pay online when you order, then we email a free design proof within 24 hours. We adjust it until you love it and start making your favors only after you approve it.",
  },
  {
    question: "Which events are perfume favors good for?",
    answer: "Weddings, Nikah and engagement parties, bridal and baby showers, bachelorettes, birthdays and Eid. The card can carry names, a date, a thank-you line or a short verse.",
  },
  {
    question: "How long does it take and do you ship?",
    answer: "Two to three weeks is ideal. Pick up is free in the GTA and we ship across Ontario and Canada.",
  },
];

export default function PerfumeFavorsPage() {
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: perfume.name,
    description: perfume.description,
    image: gallery.map((d) => d.image.src),
    brand: { "@type": "Brand", name: "Celebration Finds" },
    category: "Party favors",
    offers: PERFUME_PACKS.map((p) => ({
      "@type": "Offer",
      name: p.title,
      sku: `cf-perfume-${p.id}`,
      priceCurrency: "CAD",
      price: p.total.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: absoluteUrl(`/perfume-favors?pack=${p.id}`),
      eligibleQuantity: { "@type": "QuantitativeValue", value: p.qty, unitText: "favors" },
    })),
  };

  const plain = PERFUME_PACKS.filter((p) => !p.vinyl);
  const vinyl = PERFUME_PACKS.filter((p) => p.vinyl);

  return (
    <div className="bg-[var(--color-bg-primary)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ)) }} />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-12 px-4 md:px-6 max-w-[1200px] mx-auto">
        <Breadcrumb items={[{ label: "Shop", href: "/shop" }, { label: "Perfume Favors" }]} />
        <div className="mt-6 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h1 className="font-serif text-4xl md:text-6xl text-[var(--color-text-primary)] tracking-tight leading-[1.05]">
              Personalized perfume favors
            </h1>
            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
              A keepsake glass perfume bottle, tied with ribbon on a card printed with your names and date. Handmade in
              the GTA for weddings, showers and every celebration.
            </p>
            <div className="grid grid-cols-2 gap-3 max-w-md">
              <div className="rounded-xl bg-white border border-[var(--color-border-subtle)] p-4">
                <p className="text-sm text-[var(--color-text-secondary)]">Plain (printed card)</p>
                <p className="font-serif text-3xl text-[var(--color-text-primary)]">{m(low.plain)}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">to {m(top.plain)} per favor</p>
              </div>
              <div className="rounded-xl bg-white border-2 border-[var(--color-accent-emerald)] p-4">
                <p className="text-sm text-[var(--color-text-secondary)]">Personalized bottle</p>
                <p className="font-serif text-3xl text-[var(--color-text-primary)]">{m(low.vinyl)}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">to {m(top.vinyl)} per favor</p>
              </div>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Minimum {perfume.minQuantity} · Pay online · Free design proof to approve before we start
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#order" className="inline-flex justify-center rounded-full bg-[var(--color-accent-emerald)] text-white font-semibold px-8 py-4 hover:opacity-90">
                Order now
              </a>
              <a href="#pricing" className="inline-flex justify-center rounded-full border border-[var(--color-text-primary)] text-[var(--color-text-primary)] font-semibold px-8 py-4 hover:bg-white">
                See prices
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--color-bg-tertiary)]">
            <Image src={perfume.image.src} alt={perfume.image.alt} fill priority fetchPriority="high" sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-4 md:px-6 bg-white border-y border-[var(--color-border-subtle)] scroll-mt-24">
        <div className="max-w-[1000px] mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-text-primary)] mb-2">Prices per favor</h2>
          <p className="text-[var(--color-text-secondary)] mb-8">
            The more you order, the less each favor costs. Personalized means the name is written on the bottle in vinyl
            lettering. Prices in CAD.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm sm:text-base">
              <caption className="sr-only">Perfume favor prices by quantity</caption>
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <th scope="col" className="py-3 pr-3 font-semibold">Quantity</th>
                  <th scope="col" className="py-3 pr-3 font-semibold">Personalized</th>
                  <th scope="col" className="py-3 pr-3 font-semibold">Plain</th>
                  <th scope="col" className="py-3 font-semibold hidden sm:table-cell">Included</th>
                </tr>
              </thead>
              <tbody>
                {PERFUME_TIERS.map((t) => (
                  <tr key={t.min} className={`border-b border-[var(--color-border-subtle)] ${t.badge ? "bg-[var(--color-bg-secondary)]" : ""}`}>
                    <th scope="row" className="py-4 pr-3 font-semibold align-top">
                      {t.max ? `${t.min}–${t.max}` : `${t.min}+`}
                      {t.badge && (
                        <span className="block mt-1 w-fit rounded-full bg-[var(--color-accent-emerald)] text-white text-xs font-semibold px-2 py-0.5">{t.badge}</span>
                      )}
                    </th>
                    <td className="py-4 pr-3 align-top font-semibold">{m(t.vinyl)}</td>
                    <td className="py-4 pr-3 align-top">{m(t.plain)}</td>
                    <td className="py-4 align-top text-[var(--color-text-secondary)] hidden sm:table-cell">{t.perk ?? "Free design proof"}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-4 pr-3 font-semibold">{PERFUME_QUOTE_FROM}+</th>
                  <td className="py-4" colSpan={3}>Custom quote, sent with your proof</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-1 text-sm text-[var(--color-text-secondary)] sm:hidden">
            {PERFUME_TIERS.filter((t) => t.perk).map((t) => (
              <li key={t.min}>🎁 {t.min}+ favors: {t.perk}</li>
            ))}
          </ul>

          <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mt-12 mb-4">Popular packs</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {vinyl.map((p, i) => (
              <li key={p.id} className="rounded-xl border border-[var(--color-border-subtle)] p-4">
                <p className="font-semibold text-[var(--color-text-primary)]">{p.qty} favors</p>
                <p className="mt-1">
                  <Link href={`/perfume-favors?pack=${p.id}#order`} className="text-[var(--color-accent-emerald)] font-semibold underline underline-offset-4">
                    Personalized {m(p.total)}
                  </Link>
                </p>
                <p className="mt-1">
                  <Link href={`/perfume-favors?pack=${plain[i].id}#order`} className="text-[var(--color-accent-emerald)] underline underline-offset-4">
                    Plain {m(plain[i].total)}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid sm:grid-cols-2 gap-2 text-[var(--color-text-secondary)]">
            {perfume.includes.map((x) => (
              <li key={x}>✓ {x}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 px-4 md:px-6 max-w-[1200px] mx-auto" aria-labelledby="designs">
        <h2 id="designs" className="font-serif text-3xl md:text-4xl text-[var(--color-text-primary)] mb-2">Designs we&apos;ve made</h2>
        <p className="text-[var(--color-text-secondary)] mb-8">Pick one in the form below and we&apos;ll recreate it with your names and colours.</p>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {gallery.map((d) => (
            <li key={d.id} className="relative aspect-square rounded-xl overflow-hidden bg-[var(--color-bg-secondary)]">
              <Image src={d.image.src} alt={d.image.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-sm px-3 py-1.5">{d.occasion}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Order form */}
      <section id="order" className="py-16 px-4 md:px-6 bg-[var(--color-bg-secondary)] scroll-mt-24">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-text-primary)] mb-2">Order your perfume favors</h2>
          <p className="text-[var(--color-text-secondary)] mb-10">Takes about 2 minutes. Pay securely online, then approve your free design proof by email.</p>
          <Suspense fallback={<div className="min-h-[900px]" aria-hidden="true" />}>
            <KeyedOrderForm />
          </Suspense>
        </div>
      </section>

      <section className="py-16 px-4 md:px-6 max-w-[1000px] mx-auto">
        <FAQSection title="Perfume favor questions" items={FAQ} />
        <p className="text-center mt-8 text-[var(--color-text-secondary)]">
          Looking for something else? See our{" "}
          <Link href="/order?favor=chocolate" className="underline text-[var(--color-accent-emerald)]">chocolate</Link> and{" "}
          <Link href="/order?favor=candle" className="underline text-[var(--color-accent-emerald)]">candle</Link> favors.
        </p>
      </section>
    </div>
  );
}
