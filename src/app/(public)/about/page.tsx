import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Our Story | Celebration Finds",
  description: "Celebration Finds is a Toronto-based, female-founded studio crafting handmade custom party favors and luxury gifts for life's most meaningful moments.",
  alternates: { canonical: "/about" },
};

const PROCESS_STEPS = [
  {
    num: "01",
    title: "You Share Your Vision",
    body: "Tell us about your event — the date, the feeling, the details that matter most to you. Every order begins with a conversation.",
  },
  {
    num: "02",
    title: "We Design Your Custom Piece",
    body: "Our design team crafts a personalized layout — ribbon colors, foil text, scent selection — perfectly matched to your occasion.",
  },
  {
    num: "03",
    title: "Handcrafted in Our Toronto Studio",
    body: "Every favor is made by hand in our bright Toronto studio using natural soy wax, premium materials, and real foil printing.",
  },
  {
    num: "04",
    title: "Delivered to Your Celebration",
    body: "Your insured order ships directly to your venue or door, perfectly packaged and ready to place at every table.",
  },
];

const VALUES = [
  { icon: "✋", title: "Made By Hand", body: "Every piece is handcrafted individually by Khatira and our small team. No shortcuts, no outsourcing — only genuine care in every step." },
  { icon: "🌱", title: "Sustainably Sourced", body: "Natural soy wax, recycled papers, and eco-conscious packaging. Beautiful gifts that are kind to the earth and to your guests." },
  { icon: "📍", title: "Proudly Toronto", body: "We are a Toronto studio, built by a Toronto family. Every order is created right here — not shipped from overseas." },
  { icon: "✦", title: "Filling a Real Gap", body: "High quality at a fair price — the combination Canada's celebration market had been missing. That is the problem we exist to solve." },
];

export default function AboutPage() {
  return (
    <div className="bg-white">

      {/* ── Section 1: Hero ─────────────────────────────────────────── */}
      <section className="relative pt-40 pb-32 bg-slate-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-slate-900/90" />
        <div className="relative z-10 container mx-auto px-4 md:px-6 flex flex-col items-center text-center space-y-8 max-w-4xl">
          <Breadcrumb items={[{ label: "Our Story" }]} light />
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold)]">Our Story</p>
          <h1 className="font-serif text-5xl md:text-8xl font-bold tracking-tighter leading-none">
            Made With Love,{" "}
            <span className="italic font-light text-[var(--color-accent-gold)]">One Favor at a Time.</span>
          </h1>
          <p className="font-sans text-sm md:text-lg text-slate-300 max-w-2xl font-light tracking-wide leading-relaxed">
            Khatira couldn&apos;t find beautiful custom favors in Toronto. So she made them herself. Now she makes them for everyone.
          </p>
        </div>
      </section>

      {/* ── Section 2: Founder Story ─────────────────────────────────── */}
      <section className="py-32 container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Founder photo */}
          <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80"
              alt="Celebration Finds founder in studio"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-8">
              <p className="text-white font-serif text-lg font-bold">Khatira Noori</p>
              <p className="text-white/70 text-sm">Founder & Lead Designer · Toronto, Ontario</p>
            </div>
          </div>

          {/* Story text */}
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold)]">The Beginning</p>
              <h2 className="font-serif text-4xl font-bold text-slate-800 tracking-tight leading-tight">
                Born From a Problem <span className="italic text-[var(--color-accent-gold)]">We Lived Ourselves.</span>
              </h2>
            </div>

            <div className="space-y-6 text-slate-500 leading-relaxed font-medium">
              <p>
                Celebration Finds started with a simple, frustrating search. When Khatira was planning our wedding, she went looking for something that should have been easy to find — a beautiful custom chocolate favor with our names on it. She visited shops across Toronto, searched online, reached out to vendors. What she found was disheartening: anything beautiful was coming from the UK or Turkey, and the one Toronto-area studio she found in Montreal was fully booked and couldn&apos;t ship in time. The Canadian market, it turned out, had a real gap. You could have cheap and generic, or expensive and still mediocre. There was nothing in between.
              </p>
              <p>
                So Khatira made them herself. She sat down, channeled everything she had always known about design and beauty, and handcrafted our wedding favors from scratch. When our guests saw them at the reception — and when our family held them and examined every detail — the response was unanimous. These were extraordinary. Not just for handmade gifts. Extraordinary, full stop. That moment changed everything. Khatira realized something important: this was not just a talent. It was a calling. And because no one in Toronto was doing this at the level it deserved, she decided she would.
              </p>
              <p>
                When we found out Khatira was pregnant, we made a decision together. Instead of returning to a traditional job after the baby arrived, she would build something of her own — something she could do from home, on her own terms, with her hands and her heart. Celebration Finds was born from that decision. It gave Khatira a way to create beautiful things every day, and it gave our family something we could build together. What makes it work is that Khatira genuinely loves what she does. When she is making a favor, it does not feel like work. Every ribbon tied, every foil stamp pressed, every candle poured — it brings her joy. And that joy is in every piece she makes.
              </p>
              <p>
                Our goal has always been bigger than a single order. We are building the brand that Canada&apos;s wedding and events industry has been missing. There is no established name, no household brand that has come in and said: &ldquo;We will do this beautifully, at a price that makes sense, and we will be here for every celebration in your life.&rdquo; That is exactly what we intend to be. We are partnering with wedding planners, event coordinators, and venues across the country to bring genuine quality to every table. We believe that every person who celebrates something meaningful deserves a favor that feels as special as the moment itself — and we will not stop until Celebration Finds is the name every Canadian thinks of when they do.
              </p>
            </div>

            <div className="pt-2">
              <p className="font-serif text-lg italic text-[var(--color-accent-gold)]">
                &ldquo;I went looking for something beautiful and couldn&apos;t find it anywhere in Canada. So I made it myself. Now I make it for everyone.&rdquo;
              </p>
              <p className="text-sm text-slate-400 font-medium mt-2">— Khatira Noori, Founder & Lead Designer</p>
            </div>

            <div className="flex gap-6 pt-6 border-t border-slate-100">
              <Link
                href="/shop"
                className="px-8 py-4 bg-slate-900 text-white font-bold uppercase tracking-widest text-[10px] hover:bg-[var(--color-accent-gold)] transition-all"
              >
                Shop the Collection
              </Link>
              <Link
                href="/wholesale"
                className="px-8 py-4 border border-slate-200 text-slate-700 font-bold uppercase tracking-widest text-[10px] hover:border-slate-900 transition-all"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 3: How It's Made ─────────────────────────────────── */}
      <section className="py-32 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-20">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold)] mb-4">Simple by Design</p>
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-slate-800 tracking-tighter">Your Custom Favor Journey</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="space-y-5 text-center md:text-left">
                <div className="font-serif text-5xl font-bold text-slate-100 leading-none">{step.num}</div>
                <h3 className="font-serif text-xl font-bold text-slate-800">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/shop"
              className="inline-block px-12 py-5 bg-slate-900 text-white font-bold uppercase tracking-widest text-[10px] hover:bg-[var(--color-accent-gold)] transition-all shadow-xl"
            >
              Start Personalizing →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Section 4: Our Values ────────────────────────────────────── */}
      <section className="py-32 container mx-auto px-4 md:px-6">
        <div className="text-center mb-20">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold)] mb-4">What We Stand For</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-800 tracking-tighter">Our Values</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {VALUES.map((v) => (
            <div key={v.title} className="space-y-4 p-8 border border-slate-100 rounded-2xl hover:border-[var(--color-accent-gold)]/40 hover:shadow-sm transition-all">
              <span className="text-3xl block">{v.icon}</span>
              <h3 className="font-serif text-lg font-bold text-slate-800">{v.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 5: CTA ──────────────────────────────────────────── */}
      <section className="py-32 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-4 md:px-6 space-y-8 max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold)]">Let&apos;s Create Together</p>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tighter">
            Ready to create something{" "}
            <span className="italic font-light text-[var(--color-accent-gold)]">beautiful?</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
            <Link
              href="/shop"
              className="px-12 py-5 bg-[var(--color-accent-gold)] text-white font-bold uppercase tracking-widest text-[10px] hover:bg-[var(--color-accent-gold)]/90 transition-all shadow-2xl"
            >
              Start Your Order
            </Link>
            <Link
              href="/#inquiry"
              className="px-12 py-5 border border-white/20 text-white font-bold uppercase tracking-widest text-[10px] hover:border-white/60 transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
