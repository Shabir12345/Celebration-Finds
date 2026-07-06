import { cache } from "react";
import { client, urlFor } from "@/lib/sanity";
import { PRODUCT_BY_SLUG_QUERY } from "@/lib/queries";
import { AdaptiveBuilder } from "@/components/builder/AdaptiveBuilder";
import { resolveSchema } from "@/lib/builder/resolveSchema";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { ProductType } from "@/lib/builder/types";
import { Metadata } from "next";
import Image from "next/image";
import { FAQSection } from "@/components/ui/FAQSection";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

const VALID_TYPES: ProductType[] = [
  "perfume_roller", "chocolate_card", "candle", "gift_box", "foil_card", "ribbon_tag",
];

function asProductType(t?: string): ProductType {
  return (t && (VALID_TYPES as string[]).includes(t) ? t : "perfume_roller") as ProductType;
}

const getProduct = cache(async (slug: string) => {
  try {
    return await client.fetch(PRODUCT_BY_SLUG_QUERY, { slug }, { next: { revalidate: 3600 } });
  } catch {
    return null;
  }
});

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  return {
    title: `${product?.name || "Bespoke Gift"} | Celebration Finds`,
    description: product?.description || "Handcrafted, fully customizable party favours and gifts.",
    alternates: { canonical: `/shop/${slug}` },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  
  if (!product && slug !== "all") {
    // In dev we keep it for fallback, but ideally:
    // return notFound();
  }

  const productName  = product?.name        || "Bespoke Custom Favor";
  const basePrice    = product?.price       || 6.5;
  const description  = product?.description || "A luxury handcrafted favor, designed for your special occasion.";
  const productType  = asProductType(product?.productType);
  const minQuantity  = product?.minQuantity ?? undefined;
  const pricingTiers = product?.pricingTiers ?? undefined;
  const heroImage    = product?.images?.[0] ? urlFor(product.images[0]).width(1200).url() : undefined;

  const schema = resolveSchema({
    productId:   product?._id,
    productName,
    productType,
    basePrice,
    minQuantity,
    pricingTiers,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: productName,
    image: product?.images ?? [],
    description: description,
    brand: { "@type": "Brand", name: "Celebration Finds" },
    offers: {
      "@type": "Offer",
      priceCurrency: "CAD",
      price: basePrice,
      availability: "https://schema.org/InStock",
      url: absoluteUrl(`/shop/${slug}`),
      seller: { "@type": "Organization", name: "Celebration Finds" },
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How long does production take?",
        acceptedAnswer: { "@type": "Answer", text: "We recommend ordering 6–8 weeks before your event. Our standard production time is 2–3 weeks, with expedited options available." },
      },
      {
        "@type": "Question",
        name: "Can I use my own logo?",
        acceptedAnswer: { "@type": "Answer", text: "Yes. For corporate events, weddings, and large orders we offer logo personalization. Include your logo files when placing your inquiry." },
      },
      {
        "@type": "Question",
        name: "Are the materials safe and eco-friendly?",
        acceptedAnswer: { "@type": "Answer", text: "Yes. We use 100% natural soy wax, clean fragrance oils, and sustainably sourced materials. Everything is made by hand in our Toronto studio." },
      },
    ],
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Shop",
        item: absoluteUrl("/shop"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: productName,
        item: absoluteUrl(`/shop/${slug}`),
      },
    ],
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      {/* Editorial Header Section */}
      <section className="pt-32 pb-12 border-b border-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-6">
            <Breadcrumb items={[{ label: "Shop", href: "/shop" }, { label: productName }]} />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">
                {product?.category || "Signature Collection"}
              </p>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-accent tracking-tight leading-none">
                {productName}
              </h1>
            </div>
            <div className="flex flex-col md:items-end gap-2">
               <span className="font-serif text-3xl font-bold text-accent">${Number(basePrice || 0).toFixed(2)} <span className="font-sans text-sm font-normal text-slate-400">per favor</span></span>
               <span className="text-[10px] font-medium text-slate-400">{minQuantity ?? 25} item minimum · Custom quotes available for 100+</span>
               {/* Order detail badges */}
               <div className="flex flex-wrap gap-2 mt-1">
                 {[
                   { icon: "📦", text: `${minQuantity ?? 25} item minimum` },
                   { icon: "⏱", text: "2–3 week production" },
                   { icon: "🚚", text: "Ships across Canada" },
                 ].map((b) => (
                   <span key={b.text} className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-medium text-slate-500">
                     {b.icon} {b.text}
                   </span>
                 ))}
               </div>
               <p className="text-[10px] text-slate-400 mt-0.5">
                 Need fewer than {minQuantity ?? 25}?{" "}
                 <a href="mailto:hello@celebrationfinds.com" className="underline hover:text-accent">Contact us.</a>
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Builder Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
           <AdaptiveBuilder schema={schema} productImage={heroImage} />
        </div>
      </section>

      {/* Product Details Section */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold text-accent">Product Details</h2>
                <p className="font-sans text-slate-500 leading-relaxed max-w-lg">
                  {description}
                </p>
              </div>

              <div className="space-y-8">
                 <div className="flex items-start space-x-6 pb-8 border-b border-slate-200">
                    <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">✨</span>
                    <div className="space-y-2">
                       <h4 className="font-bold text-sm tracking-wide uppercase">Made by Hand to Bring Joy</h4>
                       <p className="text-xs text-slate-400 leading-relaxed">Give favors that feel truly personal. Every gift is made with care and high-quality materials. It creates an unboxing moment your guests will treasure.</p>
                    </div>
                 </div>
                 <div className="flex items-start space-x-6 pb-8 border-b border-slate-200">
                    <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">🎨</span>
                    <div className="space-y-2">
                       <h4 className="font-bold text-sm tracking-wide uppercase">Simple and Fun Customization</h4>
                       <p className="text-xs text-slate-400 leading-relaxed">Designing custom gifts should be as fun as the party itself. Our easy GiftBuilder lets you choose your colors, scents, and sweet messages in seconds.</p>
                    </div>
                 </div>
                 <div className="flex items-start space-x-6">
                    <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">📦</span>
                    <div className="space-y-2">
                       <h4 className="font-bold text-sm tracking-wide uppercase">Beautiful Gifts for Every Event</h4>
                       <p className="text-xs text-slate-400 leading-relaxed">Are you planning a dream wedding? Our collections blend elegant style with warm touches to leave a lasting impression.</p>
                    </div>
                 </div>
              </div>
            </div>
 
             <div className="relative aspect-[4/5] lg:aspect-square bg-slate-200 overflow-hidden group">
               <Image 
                 src={product?.images?.[0] ? urlFor(product.images[0]).width(1200).url() : "https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?auto=format&fit=crop&q=80"}
                 alt={productName}
                 fill
                 className="object-cover transition-transform duration-1000 group-hover:scale-105"
                 sizes="(max-width: 1024px) 100vw, 50vw"
               />
               <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />
            </div>
          </div>
        </div>
      </section>
      {/* Customer Reviews Section */}
      <section className="py-20 bg-[#FAFAF8] border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-serif text-3xl font-bold text-accent">Customer Reviews</h2>
              <p className="text-slate-400 text-sm mt-1">
                {product ? "Be the first to share your experience." : "No reviews yet."}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-slate-200 text-lg">★</span>
              ))}
              <span className="text-xs text-slate-400 font-medium ml-2">No reviews yet</span>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center space-y-4">
            <p className="font-serif text-2xl text-slate-300">✦</p>
            <p className="font-serif text-lg text-slate-500">
              Your review could be the first.
            </p>
            <p className="text-sm text-slate-400 max-w-sm mx-auto">
              Ordered from us? We&apos;d love to hear about your experience. Reach out at{" "}
              <a href="mailto:hello@celebrationfinds.com" className="text-accent underline underline-offset-2">
                hello@celebrationfinds.com
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Product FAQ Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <FAQSection
            title="Common Questions"
            items={[
              {
                question: "How long does production take?",
                answer: "We recommend ordering 6–8 weeks before your event. Our standard production time is 2–3 weeks, with expedited options available."
              },
              {
                question: "Can I use my own logo?",
                answer: "Yes! For corporate events, weddings, and large orders we offer logo personalization. Just include your logo files when placing your inquiry."
              },
              {
                question: "Are the materials safe and eco-friendly?",
                answer: "We use 100% natural soy wax, clean fragrance oils, and sustainably sourced materials. Everything is made by hand in our Toronto studio."
              }
            ]}
          />
        </div>
      </section>
    </div>
  );
}
