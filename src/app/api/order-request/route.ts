import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { customerEmailHtml, detailsTable, esc, orderDetails, parseQuickOrder, sendEmail, STUDIO_EMAIL } from "@/lib/quick-order";

// Quote requests from the order form: perfume orders of 300+ favors, which are
// priced by quote instead of paid online. Every other order pays upfront via
// /api/order-checkout.
//
// SDK clients are created inside the handler, never at module load, so a missing
// env var can't break the Vercel build (see AGENTS.md).

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }
  if (typeof body.company_website === "string" && body.company_website.trim()) {
    return NextResponse.json({ success: true, referenceId: "CF-OK" });
  }

  const { order, errors } = parseQuickOrder(body);
  if (!order) return NextResponse.json({ success: false, error: errors.join(" ") }, { status: 400 });
  if (!order.quote) {
    return NextResponse.json({ success: false, error: "Please pay online for orders under 300 favors." }, { status: 400 });
  }

  const ref = `CF-Q${Date.now().toString(36).toUpperCase()}`;
  const details = orderDetails(order, ref);

  let saved = false;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) {
    try {
      const db = createClient(url, key, { auth: { persistSession: false } });
      const { error } = await db.from("orders").insert([
        {
          customer_name: order.name,
          customer_email: order.email,
          total_amount: 0,
          status: "pending",
          order_source: "website",
          notes: ["QUOTE REQUEST (300+): send quote and proof", ...details.map(([k, v]) => `${k}: ${v}`)].join("\n"),
        },
      ]);
      saved = !error;
      if (error) console.error("order-request: could not save quote", error);
    } catch (e) {
      console.error("order-request: save failed", e);
    }
  }

  const [studioOk] = await Promise.all([
    sendEmail({
      to: [STUDIO_EMAIL],
      subject: `Quote request ${ref}: ${order.qty} × ${order.favor.shortName}, event ${order.eventDate}`,
      html: `<h2>New quote request (300+)</h2><p>Send a quote and payment link within 24 hours.</p>${detailsTable(details)}`,
      replyTo: order.email,
    }),
    sendEmail({
      to: [order.email],
      subject: `We received your quote request, ${order.name.split(" ")[0]}`,
      html: customerEmailHtml(
        order.name.split(" ")[0],
        "Thank you for your quote request. Here is what happens next:",
        [
          "Within 24 hours we email your custom price and a secure payment link.",
          "Once you pay, we send your design proof.",
          "Reply \"Approved\" and we start making your favors by hand.",
        ],
        `<strong>Your request:</strong> ${order.qty} × ${esc(order.favor.name)}, event date ${esc(order.eventDate)}.`,
        ref,
      ),
    }),
  ]);

  if (!saved && !studioOk) {
    console.error("order-request: quote not delivered", { ref, email: order.email });
    return NextResponse.json(
      { success: false, error: `We couldn't send your request. Please email ${STUDIO_EMAIL} or message us on Instagram @celebrationfinds.` },
      { status: 502 },
    );
  }
  return NextResponse.json({ success: true, referenceId: ref });
}
