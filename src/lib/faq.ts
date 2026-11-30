// Shared ordering FAQs. Keep the visible FAQ and the FAQPage JSON-LD in sync by
// rendering both from this list.

export interface FaqItem {
  question: string;
  answer: string;
}

export const ORDER_FAQ: FaqItem[] = [
  {
    question: "How far ahead should I order my favors?",
    answer:
      "Two to three weeks before your event is ideal, and a little more for very large orders. Tighter dates are often possible, so send a request and we'll confirm right away.",
  },
  {
    question: "Will I see my design before I pay?",
    answer:
      "Yes. We send a free design proof within 24 hours of your request and adjust it until you love it. A 50% deposit confirms the order and the balance is due at pick-up or before shipping.",
  },
  {
    question: "What is the minimum order?",
    answer: "25 favors. Perfume favors are $5.50 each, or $6.50 with the name written on the bottle, for up to 100 pieces. Orders over 100 get volume pricing.",
  },
  {
    question: "Can you match my colours, theme or language?",
    answer:
      "Yes. Pick from our ready colour sets or tell us your theme. We've designed cards with Arabic and Urdu calligraphy as well as English, for weddings, Nikah, Eid, showers and birthdays.",
  },
  {
    question: "Do you deliver outside Toronto?",
    answer:
      "Yes. Pick-up is free in the GTA and we ship across Ontario and Canada at low rates. Favors arrive assembled and ready to place on your tables.",
  },
  {
    question: "Do you work with event planners?",
    answer: "Yes. Planners get trade pricing and a dedicated contact. See our partnerships page or send a request with your event details.",
  },
];

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
