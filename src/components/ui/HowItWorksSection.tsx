import Link from "next/link";

const STEPS = [
  { num: "1", title: "Pick your favor", body: "Perfume, chocolate or candle. Start from one of our real designs." },
  { num: "2", title: "Add your details and pay", body: "Names, date, colours and quantity. See your price, then pay securely by card." },
  { num: "3", title: "Approve your free proof", body: "We email a design proof within 24 hours and adjust it until you love it." },
  { num: "4", title: "We make it by hand", body: "We start once you approve. Pick up in the GTA or we ship across Canada." },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 px-4 md:px-6 bg-white border-y border-[var(--color-border-subtle)]" aria-labelledby="how-it-works">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-14 space-y-3">
          <h2 id="how-it-works" className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)]">
            Ordering takes about 2 minutes
          </h2>
          <p className="text-[var(--color-text-secondary)]">We start making your favors only after you approve your design.</p>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {STEPS.map((step) => (
            <li key={step.num} className="space-y-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-accent-emerald)] text-white font-semibold" aria-hidden="true">
                {step.num}
              </span>
              <h3 className="font-serif text-xl text-[var(--color-text-primary)]">{step.title}</h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="text-center">
          <Link
            href="/order"
            className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent-emerald)] text-white font-semibold px-10 py-4 hover:opacity-90 transition-opacity"
          >
            Start my order
          </Link>
        </div>
      </div>
    </section>
  );
}
