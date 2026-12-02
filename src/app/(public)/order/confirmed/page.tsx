import { Suspense } from "react";
import type { Metadata } from "next";
import ConfirmedClient from "./ConfirmedClient";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

export default function OrderConfirmedPage() {
  return (
    <div className="bg-[var(--color-bg-primary)] pt-28 md:pt-36 pb-20 px-4">
      <Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}>
        <ConfirmedClient />
      </Suspense>
    </div>
  );
}
