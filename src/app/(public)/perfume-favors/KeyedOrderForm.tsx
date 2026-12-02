"use client";

import { useSearchParams } from "next/navigation";
import OrderClient from "../order/OrderClient";

// Re-mount the form when ?pack= changes (clicking a price in the pack table),
// so the quantity and finish update to match.
export default function KeyedOrderForm() {
  const params = useSearchParams();
  return <OrderClient key={params.get("pack") ?? "default"} lockedFavor="perfume" />;
}
