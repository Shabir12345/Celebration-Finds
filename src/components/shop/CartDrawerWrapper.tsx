"use client";

import dynamic from "next/dynamic";

// ssr:false requires a Client Component boundary
const CartDrawer = dynamic(() => import("@/components/shop/CartDrawer"), {
  ssr: false,
});

export default function CartDrawerWrapper() {
  return <CartDrawer />;
}
