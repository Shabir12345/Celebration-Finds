import { estimate, getDesign, getFavor, ORDER_COLOURS, type Favor } from "./catalog";
import { PERFUME_QUOTE_FROM } from "./perfume-pricing";

// Shared parsing, validation and pricing for the quick-order form (/order and
// /perfume-favors). Used by the pay-now checkout route, the 300+ quote route
// and the post-payment fulfilment step, so all three agree on the numbers.

export const STUDIO_EMAIL = "hello@celebrationfinds.com";

/** Shipping zones, measured from the GTA (owner's rates, Dec 2, 2026). Pick-up in the GTA is free. */
export const SHIPPING_ZONES = [
  { id: "gta", fee: 10, label: "GTA", examples: "Toronto, Mississauga, Brampton, Vaughan, Markham, Richmond Hill, Aurora, Oakville, Pickering, Ajax, Oshawa" },
  { id: "near", fee: 12, label: "Within 200 km", examples: "Hamilton, Burlington, Barrie, Kitchener-Waterloo, Guelph, Niagara, Peterborough" },
  { id: "mid", fee: 15, label: "Within 500 km", examples: "Ottawa, Montreal, Kingston, London, Windsor, Sudbury" },
  { id: "far", fee: 20, label: "Rest of Canada", examples: "Anywhere else in Canada" },
] as const;
export type ShippingZoneId = (typeof SHIPPING_ZONES)[number]["id"];
/** Orders of this many favors or more ship free anywhere in Canada. */
export const FREE_SHIPPING_FROM = 100;

export function getZone(id: string) {
  return SHIPPING_ZONES.find((z) => z.id === id);
}

export function shippingFee(qty: number, delivery: "pickup" | "ship", zone: string): number {
  if (delivery === "pickup" || qty >= FREE_SHIPPING_FROM) return 0;
  return getZone(zone)?.fee ?? SHIPPING_ZONES[SHIPPING_ZONES.length - 1].fee;
}

export function esc(v: unknown): string {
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

export interface QuickOrder {
  favor: Favor;
  designId: string;
  designLabel: string;
  name: string;
  email: string;
  phone: string;
  contactPref: string;
  occasion: string;
  eventDate: string;
  line1: string;
  line2: string;
  colourId: string;
  colourName: string;
  vinyl: boolean;
  notes: string;
  delivery: "pickup" | "ship";
  zone: string;
  qty: number;
  unit: number;
  subtotal: number;
  shipping: number;
  total: number;
  perk?: string;
  quote: boolean;
}

/** Parse untrusted input (form JSON or Stripe metadata). Prices are always recomputed here. */
export function parseQuickOrder(body: Record<string, unknown>): { order?: QuickOrder; errors: string[] } {
  const favor = getFavor(clean(body.favor, 20));
  const design = getDesign(clean(body.design, 40));
  const colour = ORDER_COLOURS.find((c) => c.id === clean(body.colour, 20));
  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const line1 = clean(body.line1, 40);
  const eventDate = clean(body.eventDate, 20);
  const delivery = clean(body.delivery, 20) === "ship" ? "ship" : "pickup";
  const zone = getZone(clean(body.zone, 10))?.id ?? "";
  const vinyl = body.vinyl === true || body.vinyl === "1" || body.vinyl === "true";
  const quantity = Number(body.quantity);

  const errors: string[] = [];
  if (!favor) errors.push("Choose a favor.");
  if (!name) errors.push("Add your name.");
  if (!EMAIL_RE.test(email)) errors.push("Add a valid email.");
  if (!line1) errors.push("Add the names or text for your favor.");
  if (!eventDate) errors.push("Add your event date.");
  if (delivery === "ship" && !zone) errors.push("Choose where we ship to.");
  if (favor && (!Number.isFinite(quantity) || quantity < favor.minQuantity || quantity > 5000)) {
    errors.push(`Quantity must be at least ${favor.minQuantity}.`);
  }
  if (errors.length || !favor) return { errors };

  const est = estimate(favor, quantity, vinyl);
  const shipping = shippingFee(est.qty, delivery, zone);
  return {
    errors,
    order: {
      favor,
      designId: design?.id ?? "",
      designLabel: design ? `${design.collection} (${design.id})` : "No preference",
      name,
      email,
      phone: clean(body.phone, 40),
      contactPref: clean(body.contactPref, 20) || "email",
      occasion: clean(body.occasion, 60),
      eventDate,
      line1,
      line2: clean(body.line2, 40),
      colourId: colour?.id ?? "",
      colourName: colour?.name ?? "Not given",
      vinyl: favor.id === "perfume" && vinyl,
      notes: clean(body.notes, 1000),
      delivery,
      zone,
      qty: est.qty,
      unit: est.unit,
      subtotal: est.total,
      shipping,
      total: Math.round((est.total + shipping) * 100) / 100,
      perk: est.perk,
      quote: favor.id === "perfume" && est.qty >= PERFUME_QUOTE_FROM,
    },
  };
}

const m = (n: number) => `$${n.toFixed(2)}`;

export function orderDetails(o: QuickOrder, ref: string, extra: [string, string][] = []): [string, string][] {
  return [
    ["Reference", ref],
    ...extra,
    ["Favor", o.favor.name],
    ["Starting design", o.designLabel],
    ["Occasion", o.occasion || "Not given"],
    ["Event date", o.eventDate],
    ["Text line 1", o.line1],
    ["Text line 2", o.line2 || "None"],
    ["Colours", o.colourName],
    ["Name on bottle (vinyl)", o.favor.id === "perfume" ? (o.vinyl ? "Yes" : "No") : "N/A"],
    ["Quantity", String(o.qty)],
    ["Price", o.quote ? "300+ favors: send a custom quote" : `${m(o.subtotal)} (${m(o.unit)} each)`],
    ["Shipping", o.delivery === "ship" ? `${o.shipping ? m(o.shipping) : "Free"} (${getZone(o.zone)?.label ?? o.zone})` : "Pick up in the GTA (free)"],
    ["Total", o.quote ? "With quote" : `${m(o.total)} CAD`],
    ["Included perk", o.perk || "None"],
    ["Customer", o.name],
    ["Email", o.email],
    ["Phone", o.phone || "Not given"],
    ["Send proof by", o.contactPref],
    ["Notes", o.notes || "None"],
  ];
}

export function detailsTable(rows: [string, string][]): string {
  return `<table style="border-collapse:collapse;width:100%">${rows
    .map(([k, v]) => `<tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">${esc(k)}</td><td style="padding:8px;border:1px solid #eee">${esc(v)}</td></tr>`)
    .join("")}</table>`;
}

export function customerEmailHtml(firstName: string, intro: string, steps: string[], summary: string, ref: string): string {
  return `<div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#2D2B2A">
    <div style="background:#1A4338;padding:28px;text-align:center"><h1 style="color:#D4AF37;font-size:22px;margin:0;letter-spacing:2px">Celebration Finds</h1></div>
    <div style="padding:32px;background:#FDFBF7">
      <p style="font-size:18px">Hi ${esc(firstName)},</p>
      <p style="line-height:1.7">${intro}</p>
      <ol style="line-height:1.9">${steps.map((s) => `<li>${s}</li>`).join("")}</ol>
      <p style="line-height:1.7">${summary}</p>
      <p style="font-size:13px;color:#8C8681">Reference: ${esc(ref)}</p>
      <p style="line-height:1.7">With love,<br><strong>The Celebration Finds team</strong></p>
    </div>
  </div>`;
}

export async function sendEmail(payload: { to: string[]; subject: string; html: string; replyTo?: string }) {
  if (!process.env.RESEND_API_KEY) return false;
  try {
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
  } catch {
    return false;
  }
}

/** Stripe metadata holds the whole order (values ≤ 500 chars), so nothing is saved before payment. */
export function toStripeMetadata(raw: Record<string, unknown>, o: QuickOrder): Record<string, string> {
  return {
    kind: "quick_order",
    favor: o.favor.id,
    design: o.designId,
    colour: o.colourId,
    vinyl: o.vinyl ? "1" : "0",
    quantity: String(o.qty),
    occasion: o.occasion,
    eventDate: o.eventDate,
    line1: o.line1,
    line2: o.line2,
    delivery: o.delivery,
    zone: o.zone,
    name: o.name,
    email: o.email,
    phone: o.phone,
    contactPref: o.contactPref,
    notes: o.notes.slice(0, 500),
    notes2: o.notes.slice(500, 1000),
    total: o.total.toFixed(2),
  };
}

export function fromStripeMetadata(md: Record<string, string>): Record<string, unknown> {
  return { ...md, notes: `${md.notes ?? ""}${md.notes2 ?? ""}` };
}
