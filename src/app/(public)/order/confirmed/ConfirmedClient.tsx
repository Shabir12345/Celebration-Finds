"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { confirmQuickOrder } from "@/lib/actions/quick-order";

type Summary = Awaited<ReturnType<typeof confirmQuickOrder>>;

export default function ConfirmedClient() {
  const sessionId = useSearchParams().get("session_id") ?? "";
  const [state, setState] = useState<{ loading: boolean; order: Summary }>({ loading: true, order: null });

  useEffect(() => {
    let live = true;
    confirmQuickOrder(sessionId).then((order) => {
      if (!live) return;
      setState({ loading: false, order });
      if (order) {
        const w = window as unknown as { gtag?: (...a: unknown[]) => void };
        w.gtag?.("event", "purchase", { transaction_id: order.ref, currency: "CAD", value: order.total });
      }
    });
    return () => {
      live = false;
    };
  }, [sessionId]);

  const card = "max-w-2xl mx-auto text-center bg-white border border-[var(--color-border-subtle)] rounded-2xl p-8 md:p-12 space-y-5";

  if (state.loading) {
    return (
      <div className={card} role="status">
        <p className="font-serif text-2xl text-[var(--color-text-primary)]">Confirming your payment…</p>
      </div>
    );
  }

  if (!state.order) {
    return (
      <div className={card} role="status">
        <h1 className="font-serif text-3xl text-[var(--color-text-primary)]">We&apos;re confirming your order</h1>
        <p className="text-[var(--color-text-secondary)] leading-relaxed">
          If your payment went through, you&apos;ll get a confirmation email shortly. Questions? Email{" "}
          <a className="underline text-[var(--color-accent-emerald)]" href="mailto:hello@celebrationfinds.com">hello@celebrationfinds.com</a>.
        </p>
      </div>
    );
  }

  const o = state.order;
  return (
    <div className={card} role="status">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-emerald)]">Payment received</p>
      <h1 className="font-serif text-3xl md:text-4xl text-[var(--color-text-primary)]">Thank you, {o.firstName}! Your order is confirmed.</h1>
      <p className="text-[var(--color-text-secondary)]">
        {o.qty} × {o.favorName}, ${o.total.toFixed(2)} CAD paid.
      </p>
      <ol className="text-left max-w-md mx-auto space-y-2 text-[var(--color-text-secondary)] list-decimal pl-5">
        <li>Within 24 hours we email your design proof to <strong>{o.email}</strong>.</li>
        <li>Reply with any changes. We adjust it until you love it.</li>
        <li>Reply &quot;Approved&quot; and we start making your favors by hand.</li>
      </ol>
      <p className="text-sm text-[var(--color-text-secondary)]">Reference: <strong>{o.ref}</strong></p>
      <Link href="/" className="inline-flex justify-center rounded-full bg-[var(--color-accent-emerald)] text-white font-semibold px-8 py-3 hover:opacity-90">
        Back to home
      </Link>
    </div>
  );
}
