import Image from "next/image";
import Link from "next/link";
import { FAVORS, getDesign } from "@/lib/catalog";
import { PERFUME_RANGE } from "@/lib/perfume-pricing";

// Server-rendered hero: no animation library, real product photos, plain links.
// The headline paints immediately, which keeps LCP fast on phones.
export default function HomeHero() {
  const main = FAVORS[0]; // perfume favor: the lead product
  const second = getDesign("bridal-1")!;
  const third = getDesign("perfume-2")!;
  return (
    <section className="relative overflow-hidden bg-[var(--color-bg-secondary)] pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-7">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-accent-emerald)]">
            Custom party favors · Handmade in the GTA
          </p>
          <h1 className="font-serif text-[2.6rem] leading-[1.08] md:text-6xl text-[var(--color-text-primary)] tracking-tight">
            Personalized perfume favors your guests will keep.
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-xl">
            A keepsake perfume bottle on a card printed with your names and date, made by hand for weddings, showers
            and every celebration. {PERFUME_RANGE} each, with or without the name on the bottle. The more you order, the less
            each costs. Free design proof in 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/order?favor=perfume"
              className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent-emerald)] text-white font-semibold px-8 py-4 hover:opacity-90 transition-opacity"
            >
              Design my perfume favors
            </Link>
            <Link
              href="#signature-collection"
              className="inline-flex items-center justify-center rounded-full border border-[var(--color-text-primary)] text-[var(--color-text-primary)] font-semibold px-8 py-4 hover:bg-white transition-colors"
            >
              See our favors
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--color-text-secondary)]">
            <li>✓ Free design proof to approve</li>
            <li>✓ 25 favor minimum</li>
            <li>✓ Ships across Canada</li>
          </ul>
        </div>

        <div className="grid grid-cols-5 grid-rows-2 gap-3 h-[420px] md:h-[520px]">
          <div className="relative col-span-3 row-span-2 rounded-2xl overflow-hidden bg-[var(--color-bg-tertiary)]">
            <Image
              src={main.image.src}
              alt={main.image.alt}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 60vw, 380px"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-2 rounded-2xl overflow-hidden bg-[var(--color-bg-tertiary)]">
            <Image src={second.image.src} alt={second.image.alt} fill sizes="(max-width: 1024px) 40vw, 250px" className="object-cover" />
          </div>
          <div className="relative col-span-2 rounded-2xl overflow-hidden bg-[var(--color-bg-tertiary)]">
            <Image src={third.image.src} alt={third.image.alt} fill sizes="(max-width: 1024px) 40vw, 250px" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
