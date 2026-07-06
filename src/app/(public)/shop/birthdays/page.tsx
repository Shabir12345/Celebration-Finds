import { client } from "@/lib/sanity";
import { ALL_PRODUCTS_QUERY } from "@/lib/queries";
import ShopClientShell from "@/components/shop/ShopClientShell";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Birthday Party Favors | Custom & Personalized | Celebration Finds",
  description: "Make every birthday memorable with custom party favors. Personalized candles, gift boxes, and more. Handcrafted in Toronto. Minimum 25 items.",
  alternates: { canonical: "/shop/birthdays" },
};

const FAQ = [
  {
    q: "Can birthday party favors be personalized with a name and age?",
    a: "Yes. We personalize every birthday favor with the honoree's name, age, and a message of your choice in real gold foil. Each piece is unique to your celebration.",
  },
  {
    q: "What birthday party favors work best for adult milestone birthdays?",
    a: "For milestone birthdays (30th, 40th, 50th, 60th), our Birthday Sparkle Candle with a personalized name, age, and message is a consistently beloved choice. Our Luxury Gift Sets also work beautifully for elevated milestone celebrations.",
  },
  {
    q: "How much do custom birthday party favors cost?",
    a: "Our birthday favors start at $7 per piece with a minimum order of 25 items. For a celebration of 50 guests, that is a $350 budget for fully personalized, handmade favors that guests will genuinely keep.",
  },
  {
    q: "Do you ship birthday party favors across Canada?",
    a: "Yes. We ship insured to all Canadian provinces. For Toronto and GTA celebrations, we also offer venue delivery.",
  },
];

export default async function BirthdayFavorsPage() {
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
          <Breadcrumb items={[{ label: "Shop", href: "/shop" }, { label: "Birthday Favors" }]} />
          <div className="space-y-4 max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold)]">Birthday Party Favors</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[var(--color-text-primary)] tracking-tighter leading-none">
              Custom Birthday Party Favors
            </h1>
          </div>
          <p className="font-sans text-sm md:text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto font-medium leading-relaxed">
            Custom birthday party favors personalized with the honoree&apos;s name, age, and message — handmade in Toronto with care. From sparkle candles to ribbon gift boxes, every piece is made to celebrate a milestone that deserves to be remembered.
          </p>
        </div>
      </section>

      <ShopClientShell products={products} initialCategory="Birthdays" />

      <section className="py-20 bg-white border-t border-[var(--color-border-subtle)]/50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-8">
          <h2 className="font-serif text-3xl font-bold text-[var(--color-text-primary)]">
            Birthday Favors That Make Every Guest Feel Celebrated
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            A birthday party favor should feel as joyful and personal as the celebration itself. At Celebration Finds, every custom birthday favor is personalized with the honoree&apos;s name and milestone age, handmade in our Toronto studio, and presented in premium packaging that makes guests feel genuinely appreciated.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Our <strong>Birthday Sparkle Candle</strong> is our most popular birthday favor — a hand-poured natural soy wax candle with glitter accents, personalized with a name and age in shiny foil lettering. It is festive, it is beautiful, and guests light it at home for weeks after the party. For larger milestone celebrations, our Personalized Ribbon Favor Boxes — hand-tied in your party&apos;s color palette — create an unboxing moment guests remember.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            All birthday favors ship insured across Canada. Minimum 25 items. We recommend ordering 4 to 6 weeks before your party date.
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
            <p className="font-serif text-xl font-bold text-[var(--color-text-primary)]">Planning something unique?</p>
            <p className="text-sm text-[var(--color-text-secondary)]">We create fully custom birthday favors for every theme, age, and aesthetic. Tell us your vision.</p>
            <Link href="/#inquiry" className="inline-block px-8 py-3 bg-[var(--color-text-primary)] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-[var(--color-accent-gold)] transition-all">
              Get in Touch →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
