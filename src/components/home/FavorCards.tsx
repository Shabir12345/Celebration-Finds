import Image from "next/image";
import Link from "next/link";
import { FAVORS } from "@/lib/catalog";
import { PERFUME_LOW } from "@/lib/perfume-pricing";

/** The three favors you can order online, with real photos and "from" prices. */
export default function FavorCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
      {FAVORS.map((f) => (
        <article key={f.id} className="group bg-white rounded-2xl overflow-hidden border border-[var(--color-border-subtle)] flex flex-col">
          <div className="relative aspect-[4/5] bg-[var(--color-bg-tertiary)]">
            <Image src={f.image.src} alt={f.image.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
          </div>
          <div className="p-6 flex flex-col gap-3 flex-1">
            <h3 className="font-serif text-2xl text-[var(--color-text-primary)]">{f.name}</h3>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">{f.tagline}</p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              From <strong className="text-[var(--color-text-primary)]">${(f.id === "perfume" ? PERFUME_LOW : f.fromPrice).toFixed(2)}</strong> each · minimum {f.minQuantity}
            </p>
            <Link
              href={f.id === "perfume" ? "/perfume-favors" : `/order?favor=${f.id}`}
              className="mt-auto inline-flex items-center justify-center rounded-full bg-[var(--color-accent-emerald)] text-white font-semibold px-6 py-3 hover:opacity-90 transition-opacity"
            >
              Order this favor
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
