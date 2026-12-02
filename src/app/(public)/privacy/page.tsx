import type { Metadata } from "next";
import { PolicyPage } from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information Celebration Finds collects when you order or browse, and how we use and protect it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy Policy" updated="November 30, 2026">
      <p>Celebration Finds respects your privacy. This page explains what we collect and why.</p>

      <h2>What we collect</h2>
      <ul>
        <li>Details you give us when you request an order, chat with us or check out: your name, email, phone number, event details and the text you want on your favors.</li>
        <li>Shipping address and payment confirmation when you pay online. Card payments are processed by Stripe; we never see or store your card number.</li>
        <li>Anonymous usage data from Google Analytics and Vercel Analytics, such as pages visited and device type. If you arrive from an ad, Google may record that the visit came from the ad.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To design, make and deliver your order, and to contact you about it.</li>
        <li>To improve our website and measure which advertising works.</li>
        <li>We do not sell your personal information. We only share it with the services that help us run the business (for example email, payments and shipping).</li>
      </ul>

      <h2>Your choices</h2>
      <ul>
        <li>You can ask us to see, correct or delete your information at any time by emailing <a href="mailto:hello@celebrationfinds.com">hello@celebrationfinds.com</a>.</li>
        <li>You can block analytics cookies in your browser settings.</li>
      </ul>
    </PolicyPage>
  );
}
