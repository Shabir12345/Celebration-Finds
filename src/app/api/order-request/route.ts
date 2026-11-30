import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { estimate, getDesign, getFavor, ORDER_COLOURS } from "@/lib/catalog";

// Quick-order requests from /order.
//
// The customer does not pay here. We save the request, email the studio and the
// customer, then the studio sends a design proof and a 50% deposit link. This
// mirrors how orders are actually taken today (proof first, deposit to confirm).
//
// SDK clients are created inside the handler, never at module load, so a missing
// env var can't break the Vercel build (see AGENTS.md).

const STUDIO_EMAIL = "hello@celebrationfinds.com";

function esc(v: unknown): string {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clean(v: unknown, max = 200): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function sendEmail(payload: { to: string[]; subject: string; html: string; replyTo?: string }) {
  if (!process.env.RESEND_API_KEY) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
    body: JSON.stringify({
      from: `Celebration Finds <${STUDIO_EMAIL}>`,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
    }),
  });
  return res.ok;
}

async function saveOrder(row: {
  name: string;
  email: string;
  total: number;
  notes: string;
  item: { product_id: string; product_name: string; quantity: number; unit_price: number; customizations: Record<string, unknown> };
}) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  const db = createClient(url, key, { auth: { persistSession: false } });
  const { data: order, error } = await db
    .from("orders")
    .insert([{ customer_name: row.name, customer_email: row.email, total_amount: row.total, status: "pending", order_source: "website", notes: row.notes }])
    .select("id")
    .single();
  if (error || !order) {
    console.error("order-request: could not save order", error);
    return null;
  }
  const { error: itemErr } = await db.from("order_items").insert([{ order_id: order.id, ...row.item }]);
  if (itemErr) console.error("order-request: could not save order item", itemErr);
  return order.id as string;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field.
  if (clean(body.company_website)) return NextResponse.json({ success: true, referenceId: "CF-OK" });

  const favor = getFavor(clean(body.favor, 20));
  const design = getDesign(clean(body.design, 40));
  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const contactPref = clean(body.contactPref, 20) || "email";
  const occasion = clean(body.occasion, 60);
  const eventDate = clean(body.eventDate, 20);
  const line1 = clean(body.line1, 40);
  const line2 = clean(body.line2, 40);
  const colour = ORDER_COLOURS.find((c) => c.id === clean(body.colour, 20));
  const vinyl = body.vinyl === true;
  const notes = clean(body.notes, 1000);
  const delivery = clean(body.delivery, 20) === "ship" ? "ship" : "pickup";
  const quantity = Number(body.quantity);

  const errors: string[] = [];
  if (!favor) errors.push("Choose a favor.");
  if (!name) errors.push("Add your name.");
  if (!EMAIL_RE.test(email)) errors.push("Add a valid email.");
  if (!line1) errors.push("Add the names or text for your favor.");
  if (!eventDate) errors.push("Add your event date.");
  if (favor && (!Number.isFinite(quantity) || quantity < favor.minQuantity || quantity > 5000)) {
    errors.push(`Quantity must be at least ${favor?.minQuantity}.`);
  }
  if (errors.length || !favor) {
    return NextResponse.json({ success: false, error: errors.join(" ") }, { status: 400 });
  }

  // Price is always recomputed on the server.
  const est = estimate(favor, quantity, vinyl);
  const referenceId = `CF-${Date.now().toString(36).toUpperCase()}`;

  const details: [string, string][] = [
    ["Reference", referenceId],
    ["Favor", favor.name],
    ["Starting design", design ? `${design.collection} (${design.id})` : "No preference"],
    ["Occasion", occasion || "Not given"],
    ["Event date", eventDate],
    ["Text line 1", line1],
    ["Text line 2", line2 || "None"],
    ["Colours", colour?.name || "Not given"],
    ["Vinyl name on bottle", favor.id === "perfume" ? (vinyl ? "Yes (+$1.00 each)" : "No") : "N/A"],
    ["Quantity", String(est.qty)],
    ["Estimate", est.quote ? "300+ favors: send a custom quote" : `$${est.total.toFixed(2)} CAD ($${est.unit.toFixed(2)} each)`],
    ["Deposit (50%)", est.quote ? "With quote" : `$${est.deposit.toFixed(2)} CAD`],
    ["Included perk", est.perk || "None"],
    ["Delivery", delivery === "ship" ? "Ship to me" : "Pick up in Aurora / GTA"],
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "Not given"],
    ["Prefers", contactPref],
    ["Notes", notes || "None"],
  ];

  const orderId = await saveOrder({
    name,
    email,
    total: est.total,
    notes: details.map(([k, v]) => `${k}: ${v}`).join("\n"),
    item: {
      product_id: favor.id,
      product_name: favor.name,
      quantity: est.qty,
      unit_price: est.unit,
      customizations: { productType: favor.productType, design: design?.id, occasion, eventDate, line1, line2, colour: colour?.id, vinyl, delivery, phone, contactPref, notes },
    },
  }).catch((e) => {
    console.error("order-request: save failed", e);
    return null;
  });

  const rows = details
    .map(([k, v]) => `<tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">${esc(k)}</td><td style="padding:8px;border:1px solid #eee">${esc(v)}</td></tr>`)
    .join("");

  const studioMail = sendEmail({
    to: [STUDIO_EMAIL],
    subject: `New order request ${referenceId}: ${est.qty} × ${favor.shortName}, ${eventDate}`,
    html: `<h2>New order request</h2><p>Send the design proof and deposit link within 24 hours.</p><table style="border-collapse:collapse;width:100%">${rows}</table>`,
    replyTo: email,
  });

  const customerMail = sendEmail({
    to: [email],
    subject: `We received your order request, ${name.split(" ")[0]}`,
    html: `<div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#2D2B2A">
      <div style="background:#1A4338;padding:28px;text-align:center"><h1 style="color:#D4AF37;font-size:22px;margin:0;letter-spacing:2px">Celebration Finds</h1></div>
      <div style="padding:32px;background:#FDFBF7">
        <p style="font-size:18px">Hi ${esc(name.split(" ")[0])},</p>
        <p style="line-height:1.7">Thank you for your order request. Here is what happens next:</p>
        <ol style="line-height:1.9">
          <li>Within 24 hours we send you a free design proof of your favor.</li>
          <li>You ask for any changes until it is just right.</li>
          <li>A 50% deposit confirms your order. The balance is due at pick-up or before shipping.</li>
        </ol>
        <p style="line-height:1.7"><strong>Your estimate:</strong> ${est.qty} × ${esc(favor.name)}, ${est.quote ? "custom quote to follow" : `about $${est.total.toFixed(2)} CAD`}.${est.perk ? ` Includes: ${esc(est.perk)}.` : ""}</p>
        <p style="font-size:13px;color:#8C8681">Reference: ${referenceId}</p>
        <p style="line-height:1.7">With love,<br><strong>The Celebration Finds team</strong></p>
      </div>
    </div>`,
  });

  const [studioOk] = await Promise.allSettled([studioMail, customerMail]).then((r) =>
    r.map((x) => x.status === "fulfilled" && x.value === true),
  );

  if (!orderId && !studioOk) {
    // Nothing reached the studio. Tell the customer, so the order is never lost silently.
    console.error("order-request: not delivered", { referenceId, name, email });
    return NextResponse.json(
      { success: false, error: `We couldn't send your request. Please email ${STUDIO_EMAIL} or message us on Instagram @celebrationfinds.` },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true, referenceId, estimate: est });
}
