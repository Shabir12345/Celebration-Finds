import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getStripe } from "./stripe";
import {
  customerEmailHtml,
  detailsTable,
  esc,
  fromStripeMetadata,
  orderDetails,
  parseQuickOrder,
  sendEmail,
  STUDIO_EMAIL,
  type QuickOrder,
} from "./quick-order";

export interface PaidOrderSummary {
  ref: string;
  firstName: string;
  favorName: string;
  qty: number;
  total: number;
  email: string;
}

async function saveOrder(o: QuickOrder, paymentIntentId: string, notes: string, shippingAddress: unknown) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  const db = createClient(url, key, { auth: { persistSession: false } });
  // Already saved (webhook and thank-you page can both get here)?
  const { data: existing } = await db.from("orders").select("id").eq("stripe_payment_intent_id", paymentIntentId).maybeSingle();
  if (existing) return true;
  const { data: row, error } = await db
    .from("orders")
    .insert([
      {
        customer_name: o.name,
        customer_email: o.email,
        total_amount: o.total,
        status: "pending",
        order_source: "website",
        stripe_payment_intent_id: paymentIntentId,
        shipping_address: shippingAddress ?? null,
        notes,
      },
    ])
    .select("id")
    .single();
  if (error || !row) {
    console.error("quick-order: could not save paid order", error);
    return false;
  }
  const { error: itemErr } = await db.from("order_items").insert([
    {
      order_id: row.id,
      product_id: o.favor.id,
      product_name: o.favor.name,
      quantity: o.qty,
      unit_price: o.unit,
      customizations: {
        productType: o.favor.productType,
        design: o.designId,
        occasion: o.occasion,
        eventDate: o.eventDate,
        line1: o.line1,
        line2: o.line2,
        colour: o.colourId,
        vinyl: o.vinyl,
        delivery: o.delivery,
        zone: o.zone,
        phone: o.phone,
        contactPref: o.contactPref,
        notes: o.notes,
        proofApproved: false,
      },
    },
  ]);
  if (itemErr) console.error("quick-order: could not save order item", itemErr);
  return true;
}

/**
 * Called after Stripe payment (by the webhook and by the thank-you page).
 * Saves the order and sends the studio + customer emails exactly once: the
 * PaymentIntent is tagged `fulfilled=1` afterwards and checked first.
 */
export async function fulfilQuickOrder(sessionId: string): Promise<PaidOrderSummary | null> {
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["payment_intent"] });
  if (session.metadata?.kind !== "quick_order" || session.payment_status !== "paid") return null;

  const { order } = parseQuickOrder(fromStripeMetadata(session.metadata));
  if (!order) return null;
  const ref = `CF-${session.id.slice(-8).toUpperCase()}`;
  const paid = (session.amount_total ?? 0) / 100;
  const summary: PaidOrderSummary = { ref, firstName: order.name.split(" ")[0], favorName: order.favor.name, qty: order.qty, total: paid, email: order.email };

  const pi = session.payment_intent;
  if (!pi || typeof pi === "string") return summary;
  if (pi.metadata?.fulfilled === "1") return summary;

  const ship = session.collected_information?.shipping_details;
  const phone = order.phone || session.customer_details?.phone || "";
  if (phone) order.phone = phone;
  const extra: [string, string][] = [
    ["Payment", `PAID ${paid.toFixed(2)} CAD online (Stripe ${pi.id})`],
    ...(ship?.address
      ? ([["Ship to", [ship.name, ship.address.line1, ship.address.line2, ship.address.city, ship.address.state, ship.address.postal_code].filter(Boolean).join(", ")]] as [string, string][])
      : []),
  ];
  // GTA postal codes start with M (Toronto) or L (surrounding regions).
  const postal = (ship?.address?.postal_code ?? "").trim().toUpperCase();
  if (order.delivery === "ship" && order.shipping > 0 && order.zone === "gta" && postal && !/^[ML]/.test(postal)) {
    extra.push(["⚠ Check shipping zone", `Customer paid the GTA rate but the postal code is ${postal}.`]);
  }
  if (Math.abs(paid - order.total) > 0.01) {
    extra.push(["⚠ Check amount", `Form total ${order.total.toFixed(2)} vs paid ${paid.toFixed(2)}`]);
  }
  const details = orderDetails(order, ref, extra);

  const saved = await saveOrder(
    order,
    pi.id,
    ["PAID ONLINE: send design proof, start once approved", ...details.map(([k, v]) => `${k}: ${v}`)].join("\n"),
    ship ?? null,
  ).catch((e) => {
    console.error("quick-order: save failed", e);
    return false;
  });

  const [studioOk] = await Promise.all([
    sendEmail({
      to: [STUDIO_EMAIL],
      subject: `PAID order ${ref}: ${order.qty} × ${order.favor.shortName}, event ${order.eventDate}`,
      html: `<h2>New paid order</h2><p>Paid in full online. Send the design proof within 24 hours by ${esc(order.contactPref)} and start once the customer approves it.</p>${detailsTable(details)}`,
      replyTo: order.email,
    }),
    sendEmail({
      to: [order.email],
      subject: `Your order is confirmed, ${summary.firstName} (${ref})`,
      html: customerEmailHtml(
        summary.firstName,
        "Thank you, your payment went through and your order is confirmed. Here is what happens next:",
        [
          "Within 24 hours we email you a design proof of your favors.",
          "Reply with any changes. We adjust it until you love it.",
          "Reply \"Approved\" and we start making your favors by hand.",
          order.delivery === "ship" ? "We ship them to you across Canada." : "We let you know when they are ready to pick up in the GTA.",
        ],
        `<strong>Your order:</strong> ${order.qty} × ${esc(order.favor.name)}${order.vinyl ? " with name on bottle" : ""}, paid $${paid.toFixed(2)} CAD.${order.perk ? ` Includes: ${esc(order.perk)}.` : ""} Event date: ${esc(order.eventDate)}.`,
        ref,
      ),
    }),
  ]);

  if (saved || studioOk) {
    await stripe.paymentIntents.update(pi.id, { metadata: { fulfilled: "1", ref } }).catch((e) => console.error("quick-order: could not tag payment", e));
  } else {
    // Payment is safe in Stripe; the studio sees it in the Stripe dashboard.
    console.error("quick-order: paid order not delivered to studio", { ref, pi: pi.id });
  }
  return summary;
}
