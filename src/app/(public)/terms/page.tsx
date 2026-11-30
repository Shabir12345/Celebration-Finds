import type { Metadata } from "next";
import { PolicyPage } from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Shipping, Returns & Terms",
  description: "How ordering, deposits, shipping, pick-up and returns work for custom party favors from Celebration Finds.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyPage title="Shipping, Returns & Terms" updated="November 30, 2026">
      <p>
        These terms explain how ordering works at Celebration Finds. Questions? Email{" "}
        <a href="mailto:hello@celebrationfinds.com">hello@celebrationfinds.com</a> or message us on Instagram{" "}
        <a href="https://www.instagram.com/celebrationfinds">@celebrationfinds</a>.
      </p>

      <h2>Ordering and design proofs</h2>
      <ul>
        <li>Send an order request on our website, or order and pay online through the gift builder.</li>
        <li>For order requests we send a free digital design proof, usually within 24 hours, and make changes until you approve it.</li>
        <li>Prices are in Canadian dollars. The price shown on the website is an estimate until we confirm it with your proof.</li>
      </ul>

      <h2>Deposits and payment</h2>
      <ul>
        <li>A 50% deposit confirms your order and reserves your production slot.</li>
        <li>The balance is due at pick-up, or before your order ships.</li>
        <li>If you cancel before we begin making your order, we refund your deposit. Once production has started, the deposit is non-refundable because every favor is personalized for you.</li>
      </ul>

      <h2>Pick-up and shipping</h2>
      <ul>
        <li>Pick-up in the Greater Toronto Area is free. We confirm the pick-up time and place with you.</li>
        <li>We ship across Ontario and Canada. The shipping cost is quoted with your proof, before you pay.</li>
        <li>We plan your order to be ready a few days before your event date. Two to three weeks of notice is ideal.</li>
      </ul>

      <h2>Returns, damage and errors</h2>
      <ul>
        <li>Because each favor is personalized with your names, dates and colours, we can&apos;t accept returns or exchanges for change of mind.</li>
        <li>If anything arrives damaged, or doesn&apos;t match the proof you approved, contact us within 7 days of receiving it with a photo. We will remake or replace the affected favors, or refund them.</li>
        <li>Please check spelling and dates carefully on your proof. We make favors exactly as approved.</li>
      </ul>

      <h2>Product notes</h2>
      <ul>
        <li>Perfume favors contain fragrance oil and are not for consumption. Keep away from children and heat.</li>
        <li>Colours can look slightly different in person than on screen. Handmade items can vary a little from piece to piece.</li>
      </ul>
    </PolicyPage>
  );
}
