"use server";

import { fulfilQuickOrder, type PaidOrderSummary } from "@/lib/quick-order-fulfil";

/** Thank-you page: confirm the Stripe payment and (if the webhook hasn't yet) save and email the order. */
export async function confirmQuickOrder(sessionId: string): Promise<PaidOrderSummary | null> {
  try {
    return await fulfilQuickOrder(String(sessionId ?? ""));
  } catch (e) {
    console.error("confirmQuickOrder failed", e);
    return null;
  }
}
