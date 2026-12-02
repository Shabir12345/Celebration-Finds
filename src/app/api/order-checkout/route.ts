import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getZone, parseQuickOrder, toStripeMetadata, STUDIO_EMAIL } from "@/lib/quick-order";

// Pay-now checkout for the quick-order form (/order and /perfume-favors).
//
// The customer picks a design, adds their text and quantity, then pays in full
// on Stripe. Nothing is saved before payment: the whole order travels in the
// Stripe session metadata and is saved + emailed once Stripe confirms payment
// (see src/lib/quick-order-fulfil.ts). The design proof is emailed afterwards
// and production starts only once the customer approves it.

const RETURN_PATHS = ["/order", "/perfume-favors"];

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }
  // Honeypot: real people never fill this hidden field.
  if (typeof body.company_website === "string" && body.company_website.trim()) {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  const { order, errors } = parseQuickOrder(body);
  if (!order) return NextResponse.json({ success: false, error: errors.join(" ") }, { status: 400 });
  if (order.quote) {
    return NextResponse.json({ success: false, error: "300+ favors get a custom quote. Please send a quote request instead." }, { status: 400 });
  }

  const origin = req.nextUrl.origin;
  const returnPath = RETURN_PATHS.includes(String(body.returnPath)) ? String(body.returnPath) : "/order";
  const metadata = toStripeMetadata(body, order);

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: order.email,
      line_items: [
        {
          quantity: order.qty,
          price_data: {
            currency: "cad",
            unit_amount: Math.round(order.unit * 100),
            product_data: {
              name: `${order.favor.name}${order.vinyl ? " with name on bottle" : ""}`,
              description: `${order.line1}${order.line2 ? ` · ${order.line2}` : ""} · ${order.colourName} · Event ${order.eventDate}`.slice(0, 500),
            },
          },
        },
      ],
      ...(order.delivery === "ship"
        ? {
            shipping_address_collection: { allowed_countries: ["CA"] },
            shipping_options: [
              {
                shipping_rate_data: {
                  type: "fixed_amount",
                  fixed_amount: { amount: Math.round(order.shipping * 100), currency: "cad" },
                  display_name: order.shipping ? `Shipping (${getZone(order.zone)?.label ?? "Canada"})` : "Free shipping",
                },
              },
            ],
          }
        : {}),
      phone_number_collection: { enabled: !order.phone },
      metadata,
      payment_intent_data: { metadata, description: `${order.qty} × ${order.favor.shortName}` },
      success_url: `${origin}/order/confirmed?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${returnPath}?cancelled=1#order`,
    });
    return NextResponse.json({ success: true, url: session.url });
  } catch (e) {
    console.error("order-checkout: could not create Stripe session", e);
    return NextResponse.json(
      { success: false, error: `We couldn't open the payment page. Please try again, or email ${STUDIO_EMAIL}.` },
      { status: 502 },
    );
  }
}
