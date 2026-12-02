import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { fulfilQuickOrder } from "@/lib/quick-order-fulfil";

// Stripe webhook: makes sure a paid quick order is saved and emailed even if the
// customer closes the tab before the thank-you page loads.
// Set STRIPE_WEBHOOK_SECRET in Vercel and point a Stripe webhook at
// /api/stripe-webhook for the checkout.session.completed event.

export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured." }, { status: 501 });
  const sig = req.headers.get("stripe-signature");
  const raw = await req.text();
  let event;
  try {
    event = getStripe().webhooks.constructEvent(raw, sig ?? "", secret);
  } catch {
    return NextResponse.json({ error: "Bad signature." }, { status: 400 });
  }
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object;
    if (session.metadata?.kind === "quick_order") {
      try {
        await fulfilQuickOrder(session.id);
      } catch (e) {
        console.error("stripe-webhook: fulfil failed", e);
        return NextResponse.json({ error: "Retry." }, { status: 500 });
      }
    }
  }
  return NextResponse.json({ received: true });
}
