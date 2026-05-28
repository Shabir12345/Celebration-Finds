import Link from "next/link";

const STEPS = [
  {
    num: "01",
    icon: "🔍",
    title: "Browse & Choose",
    body: "Explore our collections and choose the favor that matches your event's style and vision.",
  },
  {
    num: "02",
    icon: "🎨",
    title: "Customize the Details",
    body: "Select your ribbon colors, scents, personalization text, and quantity using our easy design tool.",
  },
  {
    num: "03",
    icon: "✋",
    title: "We Handcraft Your Order",
    body: "Our Toronto studio crafts every piece by hand using premium materials within 2–3 weeks.",
  },
  {
    num: "04",
    icon: "📦",
    title: "Delivered to Your Celebration",
    body: "Your insured order ships directly to your venue or door, perfectly packaged and ready to wow.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 px-6 bg-white border-t border-[var(--color-border-subtle)]/50">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-accent-gold)] mb-3 block">
            Simple by Design
          </span>
          <h2 className="text-h2 font-serif text-[var(--color-text-primary)] mb-4">
            Your Custom Favor Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {STEPS.map((step, i) => (
            <div key={step.num} className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-4">
              <div className="flex items-center gap-4 w-full">
                <span className="text-3xl">{step.icon}</span>
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block flex-1 h-px bg-[var(--color-border-subtle)]" />
                )}
              </div>
              <div className="space-y-2">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-text-tertiary)]">
                  Step {step.num}
                </p>
                <h3 className="font-serif text-xl font-bold text-[var(--color-text-primary)]">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed font-light">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[var(--color-text-primary)] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-[var(--color-accent-gold)] luxury-transition shadow-lg hover:-translate-y-0.5"
          >
            Start Personalizing →
          </Link>
        </div>
      </div>
    </section>
  );
}
