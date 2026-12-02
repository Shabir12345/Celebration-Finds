"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { PERFUME_TIERS } from "@/lib/perfume-pricing";
import { FREE_SHIPPING_FROM, SHIPPING_ZONES, shippingFee } from "@/lib/quick-order";
import { DESIGNS, FAVORS, ORDER_COLOURS, ORDER_OCCASIONS, estimate, getDesign, getFavor, type FavorId } from "@/lib/catalog";

const money = (n: number) => `$${n.toFixed(2)}`;

function minEventDate() {
  // Orders need about 2 weeks; earlier dates are possible but go through a chat first.
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toISOString().slice(0, 10);
}

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done"; ref: string } | { kind: "error"; msg: string };

interface Props {
  /** Landing pages (e.g. /perfume-favors) lock the favor and hide step 1. */
  lockedFavor?: FavorId;
}

export default function OrderClient({ lockedFavor }: Props = {}) {
  const params = useSearchParams();
  const initialDesign = getDesign(params.get("design"));
  const initialFavor = lockedFavor ?? getFavor(params.get("favor"))?.id ?? initialDesign?.favor ?? "perfume";
  // ?pack=plain-50 / vinyl-100 (Merchant Center links) or ?qty=&vinyl=1
  const pack = /^(plain|vinyl)-(\d+)$/.exec(params.get("pack") ?? "");
  const initialQty = Number(pack?.[2] ?? params.get("qty")) || 50;
  const initialVinyl = pack ? pack[1] === "vinyl" : params.get("vinyl") === "1";

  const [favorId, setFavorId] = useState<FavorId>(initialFavor);
  const [designId, setDesignId] = useState<string | null>(initialDesign?.id ?? null);
  const favor = getFavor(favorId)!;
  const [quantity, setQuantity] = useState<number>(Math.max(favor.minQuantity, initialQty));
  const [vinyl, setVinyl] = useState(initialVinyl && initialFavor === "perfume");
  const n = (step: number) => (lockedFavor ? step - 1 : step);
  const [colour, setColour] = useState<string>("ivory_gold");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [delivery, setDelivery] = useState<"pickup" | "ship">("pickup");
  const [zone, setZone] = useState<string>("gta");
  const cancelled = params.get("cancelled") === "1";

  const designs = useMemo(() => DESIGNS.filter((d) => d.favor === favorId), [favorId]);
  const est = estimate(favor, quantity, vinyl);
  const shipping = shippingFee(est.qty, delivery, zone);
  const total = est.total + shipping;

  function chooseFavor(id: FavorId) {
    setFavorId(id);
    setDesignId(null);
    const f = getFavor(id)!;
    if (quantity < f.minQuantity) setQuantity(f.minQuantity);
    if (id !== "perfume") setVinyl(false);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      favor: favorId,
      design: designId,
      colour,
      vinyl,
      quantity: est.qty,
      occasion: fd.get("occasion"),
      eventDate: fd.get("eventDate"),
      line1: fd.get("line1"),
      line2: fd.get("line2"),
      notes: fd.get("notes"),
      delivery,
      zone: delivery === "ship" ? zone : "",
      returnPath: lockedFavor ? "/perfume-favors" : "/order",
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      contactPref: fd.get("contactPref"),
      company_website: fd.get("company_website"),
    };
    setStatus({ kind: "sending" });
    try {
      // 300+ favors: quote request. Everything else: pay now on Stripe.
      const res = await fetch(est.quote ? "/api/order-request" : "/api/order-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Something went wrong.");
      const w = window as unknown as { gtag?: (...a: unknown[]) => void };
      if (data.url) {
        w.gtag?.("event", "begin_checkout", { currency: "CAD", value: total, favor: favorId });
        window.location.assign(data.url);
        return;
      }
      setStatus({ kind: "done", ref: data.referenceId });
      w.gtag?.("event", "generate_lead", { currency: "CAD", favor: favorId });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setStatus({ kind: "error", msg: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.kind === "done") {
    return (
      <div className="max-w-2xl mx-auto text-center bg-white border border-[var(--color-border-subtle)] rounded-2xl p-8 md:p-12 space-y-5" role="status">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-emerald)]">Request received</p>
        <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-text-primary)]">Thank you! Your quote is on its way.</h2>
        <p className="text-[var(--color-text-secondary)] leading-relaxed">
          We&apos;ll email your custom price and a secure payment link within 24 hours. Your design proof follows once you pay.
        </p>
        <p className="text-sm text-[var(--color-text-secondary)]">Reference: <strong>{status.ref}</strong></p>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Can&apos;t wait? Message us on{" "}
          <a className="underline text-[var(--color-accent-emerald)]" href="https://www.instagram.com/celebrationfinds" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>{" "}
          with your reference.
        </p>
      </div>
    );
  }

  const label = "block text-sm font-medium text-[var(--color-text-primary)] mb-1.5";
  const input =
    "w-full rounded-lg border border-[var(--color-border-subtle)] bg-white px-4 py-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-emerald)]";
  const stepTitle = "font-serif text-2xl text-[var(--color-text-primary)]";
  const stepNum =
    "inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-accent-emerald)] text-white text-sm font-semibold shrink-0";

  return (
    <form onSubmit={onSubmit} className="grid lg:grid-cols-[1fr_360px] gap-10 items-start">
      <div className="space-y-12">
        {/* 1. Favor */}
        {!lockedFavor && (
        <fieldset className="space-y-5">
          <legend className="flex items-center gap-3 mb-5">
            <span className={stepNum} aria-hidden="true">1</span>
            <span className={stepTitle}>Choose your favor</span>
          </legend>
          <div className="grid sm:grid-cols-3 gap-4">
            {FAVORS.map((f, i) => {
              const active = f.id === favorId;
              return (
                <label
                  key={f.id}
                  className={`cursor-pointer rounded-xl border-2 bg-white overflow-hidden transition-colors flex items-center sm:block ${
                    active ? "border-[var(--color-accent-emerald)]" : "border-[var(--color-border-subtle)] hover:border-[var(--color-text-secondary)]"
                  }`}
                >
                  <input type="radio" name="favor" value={f.id} checked={active} onChange={() => chooseFavor(f.id)} className="sr-only" />
                  <div className="relative w-24 h-24 shrink-0 sm:w-auto sm:h-auto sm:aspect-[4/3] bg-[var(--color-bg-secondary)]">
                    <Image src={f.image.src} alt={f.image.alt} fill priority={i === 0} sizes="(max-width: 640px) 96px, 240px" className="object-cover" />
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-[var(--color-text-primary)]">{f.shortName}</p>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {f.id === "perfume" ? `${money(PERFUME_TIERS[PERFUME_TIERS.length - 1].plain)}–${money(PERFUME_TIERS[0].vinyl)}` : `from ${money(f.fromPrice)}`} each · min {f.minQuantity}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
          <p className="text-sm text-[var(--color-text-secondary)]">{favor.description}</p>
        </fieldset>
        )}

        {/* 2. Design */}
        <fieldset>
          <legend className="flex items-center gap-3 mb-2">
            <span className={stepNum} aria-hidden="true">{n(2)}</span>
            <span className={stepTitle}>Pick a design you love</span>
          </legend>
          <p className="text-sm text-[var(--color-text-secondary)] mb-5">
            Every photo is a real order. We&apos;ll recreate it with your names, date and colours. Optional.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {designs.map((d, i) => {
              const active = d.id === designId;
              return (
                <label
                  key={d.id}
                  className={`relative cursor-pointer rounded-lg overflow-hidden border-2 aspect-square bg-[var(--color-bg-secondary)] ${
                    active ? "border-[var(--color-accent-emerald)] ring-2 ring-[var(--color-accent-emerald)]/30" : "border-transparent"
                  }`}
                >
                  <input
                    type="radio"
                    name="design"
                    value={d.id}
                    checked={active}
                    onChange={() => setDesignId(d.id)}
                    className="sr-only"
                    aria-label={`Design ${i + 1}: ${d.collection}, ${d.occasion}`}
                  />
                  <Image src={d.image.src} alt={d.image.alt} fill sizes="(max-width: 640px) 50vw, 200px" className="object-cover" />
                  <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-xs px-2 py-1">{d.occasion}</span>
                  {active && (
                    <span className="absolute top-2 right-2 bg-[var(--color-accent-emerald)] text-white text-xs font-semibold rounded-full px-2 py-0.5">
                      Selected
                    </span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* 3. Personalise */}
        <fieldset className="space-y-5">
          <legend className="flex items-center gap-3 mb-5">
            <span className={stepNum} aria-hidden="true">{n(3)}</span>
            <span className={stepTitle}>Make it yours</span>
          </legend>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="occasion" className={label}>Occasion</label>
              <select id="occasion" name="occasion" className={input} defaultValue="Wedding">
                {ORDER_OCCASIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="eventDate" className={label}>Event date</label>
              <input id="eventDate" name="eventDate" type="date" required min={minEventDate()} className={input} />
            </div>
            <div>
              <label htmlFor="line1" className={label}>Names or main text</label>
              <input id="line1" name="line1" required maxLength={28} placeholder="e.g. Sara & Omar" className={input} />
            </div>
            <div>
              <label htmlFor="line2" className={label}>Second line (optional)</label>
              <input id="line2" name="line2" maxLength={28} placeholder="e.g. 14.06.2027 or Thank you" className={input} />
            </div>
          </div>
          <div>
            <p className={label} id="colour-label">Colours</p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="colour-label">
              {ORDER_COLOURS.map((c) => {
                const active = c.id === colour;
                return (
                  <label
                    key={c.id}
                    className={`cursor-pointer inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm bg-white ${
                      active ? "border-[var(--color-accent-emerald)] ring-2 ring-[var(--color-accent-emerald)]/30" : "border-[var(--color-border-subtle)]"
                    }`}
                  >
                    <input type="radio" name="colour" value={c.id} checked={active} onChange={() => setColour(c.id)} className="sr-only" />
                    <span className="w-5 h-5 rounded-full border border-black/10" style={{ background: `linear-gradient(135deg, ${c.hex} 50%, ${c.hex2} 50%)` }} aria-hidden="true" />
                    {c.name}
                  </label>
                );
              })}
            </div>
          </div>
          {favorId === "perfume" && (
            <div>
              <p className={label} id="finish-label">Finish</p>
              <div className="grid sm:grid-cols-2 gap-3" role="radiogroup" aria-labelledby="finish-label">
                {[
                  { v: true, title: "Personalized", sub: `Name on the bottle in vinyl · ${money(estimate(favor, quantity, true).unit)} each` },
                  { v: false, title: "Plain", sub: `Printed card only · ${money(estimate(favor, quantity, false).unit)} each` },
                ].map((o) => (
                  <label
                    key={o.title}
                    className={`cursor-pointer rounded-xl border-2 bg-white p-4 ${
                      vinyl === o.v ? "border-[var(--color-accent-emerald)]" : "border-[var(--color-border-subtle)]"
                    }`}
                  >
                    <input type="radio" name="finish" checked={vinyl === o.v} onChange={() => setVinyl(o.v)} className="sr-only" />
                    <span className="block font-semibold text-[var(--color-text-primary)]">{o.title}</span>
                    <span className="block text-sm text-[var(--color-text-secondary)]">{o.sub}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          <div>
            <label htmlFor="notes" className={label}>Anything else? (optional)</label>
            <textarea id="notes" name="notes" rows={3} maxLength={1000} placeholder="Scent, theme, a photo link of your decor, language on the card…" className={input} />
          </div>
        </fieldset>

        {/* 4. Quantity + contact */}
        <fieldset className="space-y-5">
          <legend className="flex items-center gap-3 mb-5">
            <span className={stepNum} aria-hidden="true">{n(4)}</span>
            <span className={stepTitle}>How many, and where do we send your proof?</span>
          </legend>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="quantity" className={label}>Quantity (min {favor.minQuantity})</label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                inputMode="numeric"
                min={favor.minQuantity}
                max={5000}
                step={1}
                required
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className={input}
              />
              {est.next && (
                <p className="text-xs text-[var(--color-text-secondary)] mt-1.5">
                  {est.nextUnit !== undefined
                    ? `Order ${est.next.minQty}+ and pay ${money(est.nextUnit)} each.`
                    : `Order ${est.next.minQty}+ to save ${Math.round(est.next.discountPct)}%.`}
                </p>
              )}
            </div>
            <div>
              <p className={label} id="delivery-label">Delivery</p>
              <div className="flex gap-2" role="radiogroup" aria-labelledby="delivery-label">
                <label className="flex-1 flex items-center gap-2 rounded-lg border border-[var(--color-border-subtle)] bg-white px-3 py-3 text-sm cursor-pointer">
                  <input type="radio" name="delivery" value="pickup" checked={delivery === "pickup"} onChange={() => setDelivery("pickup")} className="accent-[var(--color-accent-emerald)]" /> Pick up (GTA, free)
                </label>
                <label className="flex-1 flex items-center gap-2 rounded-lg border border-[var(--color-border-subtle)] bg-white px-3 py-3 text-sm cursor-pointer">
                  <input type="radio" name="delivery" value="ship" checked={delivery === "ship"} onChange={() => setDelivery("ship")} className="accent-[var(--color-accent-emerald)]" /> Ship to me
                </label>
              </div>
              {delivery === "ship" && (
                <div className="mt-3">
                  <label htmlFor="zone" className={label}>Where are we shipping?</label>
                  <select id="zone" name="zone" value={zone} onChange={(e) => setZone(e.target.value)} className={input}>
                    {SHIPPING_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>{z.label} (${z.fee})</option>
                    ))}
                  </select>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1.5">
                    {est.qty >= FREE_SHIPPING_FROM
                      ? `Free shipping on ${FREE_SHIPPING_FROM}+ favors. `
                      : `e.g. ${SHIPPING_ZONES.find((z) => z.id === zone)?.examples}. Free on ${FREE_SHIPPING_FROM}+ favors. `}
                    You add the full address on the payment page.
                  </p>
                </div>
              )}
            </div>
            <div>
              <label htmlFor="name" className={label}>Your name</label>
              <input id="name" name="name" required autoComplete="name" className={input} />
            </div>
            <div>
              <label htmlFor="email" className={label}>Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={input} />
            </div>
            <div>
              <label htmlFor="phone" className={label}>Phone (optional)</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" className={input} />
            </div>
            <div>
              <label htmlFor="contactPref" className={label}>Send my proof by</label>
              <select id="contactPref" name="contactPref" className={input} defaultValue="email">
                <option value="email">Email</option>
                <option value="text">Text message</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="instagram">Instagram DM</option>
              </select>
            </div>
          </div>
          {/* Honeypot: hidden from people, bots fill it. */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="company_website">Website</label>
            <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
          </div>
        </fieldset>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-28 bg-white border border-[var(--color-border-subtle)] rounded-2xl p-6 space-y-5" aria-label="Order summary">
        <h2 className="font-serif text-2xl text-[var(--color-text-primary)]">Your order</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-[var(--color-text-secondary)]">Favor</dt><dd className="text-right">{favor.shortName}</dd></div>
          <div className="flex justify-between"><dt className="text-[var(--color-text-secondary)]">Quantity</dt><dd>{est.qty}</dd></div>
          {est.quote ? (
            <div className="border-t border-[var(--color-border-subtle)] pt-3 text-base font-semibold">
              300+ favors get a custom quote. Send your details and we&apos;ll email it within 24 hours.
            </div>
          ) : (
            <>
              <div className="flex justify-between"><dt className="text-[var(--color-text-secondary)]">Per favor</dt><dd>{money(est.unit)}</dd></div>
              <div className="flex justify-between"><dt className="text-[var(--color-text-secondary)]">Subtotal</dt><dd>{money(est.total)}</dd></div>
              <div className="flex justify-between"><dt className="text-[var(--color-text-secondary)]">{delivery === "ship" ? "Shipping" : "Pick up (GTA)"}</dt><dd>{shipping ? money(shipping) : "Free"}</dd></div>
              <div className="flex justify-between border-t border-[var(--color-border-subtle)] pt-3 text-base font-semibold"><dt>Total</dt><dd>{money(total)} CAD</dd></div>
            </>
          )}
          {est.perk && !est.quote && (
            <div className="rounded-lg bg-[var(--color-bg-secondary)] px-3 py-2 text-[var(--color-accent-emerald)] font-medium">🎁 Included: {est.perk}</div>
          )}
        </dl>
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="w-full rounded-full bg-[var(--color-accent-emerald)] text-white font-semibold py-4 hover:opacity-90 disabled:opacity-60 transition-opacity"
        >
          {status.kind === "sending" ? (est.quote ? "Sending…" : "Opening secure payment…") : est.quote ? "Request my quote" : `Continue to payment · ${money(total)}`}
        </button>
        {cancelled && status.kind === "idle" && (
          <p className="text-sm text-[var(--color-text-secondary)]" role="status">Payment was cancelled and nothing was charged. You can try again any time.</p>
        )}
        {status.kind === "error" && (
          <p className="text-sm text-[var(--color-status-error)]" role="alert">{status.msg}</p>
        )}
        <ul className="text-sm text-[var(--color-text-secondary)] space-y-2">
          <li>✓ Secure card payment with Stripe.</li>
          <li>✓ Free design proof by email within 24 hours.</li>
          <li>✓ We start making your favors only after you approve it.</li>
          <li>✓ Handmade in the GTA. Ships across Canada.</li>
        </ul>
      </aside>
    </form>
  );
}
