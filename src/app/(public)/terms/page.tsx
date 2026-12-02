import type { Metadata } from "next";
import { PolicyPage } from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Shipping, Returns & Terms",
  description: "How ordering, payment, design proofs, shipping, pick-up and returns work for custom party favors from Celebration Finds.",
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
        <li>Order on our website and pay in full by card. Prices are in Canadian dollars.</li>
        <li>After you pay, we email a free digital design proof, usually within 24 hours, and make changes until you approve it.</li>
        <li>We start making your favors only after you approve the proof.</li>
        <li>Orders of 300 or more perfume favors are priced by quote. We email the price and a payment link.</li>
      </ul>

      <h2>Cancellations and refunds</h2>
      <ul>
        <li>If you cancel before you approve your proof, we refund your payment in full.</li>
        <li>Once you approve your proof and we begin making your order, it can&apos;t be cancelled or refunded, because every favor is personalized for you.</li>
      </ul>

      <h2>Pick-up and shipping</h2>
      <ul>
        <li>Pick-up in the Greater Toronto Area is free. We confirm the pick-up time and place with you.</li>
        <li>We ship across Canada. Shipping is $10 within the GTA, $12 within about 200 km, $15 within about 500 km (for example Ottawa or Montreal) and $20 anywhere else, shown before you pay. Orders of 100 favors or more ship free.</li>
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
