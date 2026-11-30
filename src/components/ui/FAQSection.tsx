import React from "react";

// Server-rendered FAQ using native <details>. Answers are in the HTML, so search
// engines and AI answer engines can read them, and no JavaScript is needed.

interface FAQSectionProps {
  title?: string;
  items: { question: string; answer: string }[];
}

export const FAQSection: React.FC<FAQSectionProps> = ({ title = "Frequently Asked Questions", items }) => {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-14">
      <h2 className="text-h2 font-serif text-[var(--color-text-primary)] mb-8">{title}</h2>
      <div className="flex flex-col divide-y divide-[var(--color-border-subtle)]">
        {items.map((item) => (
          <details key={item.question} className="group py-5">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-left">
              <h3 className="text-lg font-serif text-[var(--color-text-primary)]">{item.question}</h3>
              <span className="shrink-0 text-2xl leading-none text-[var(--color-accent-emerald)] group-open:rotate-45 transition-transform" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="pt-3 text-[var(--color-text-secondary)] leading-relaxed max-w-3xl">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
};
