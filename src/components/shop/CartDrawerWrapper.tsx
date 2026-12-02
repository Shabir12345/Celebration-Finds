"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";

// ssr:false requires a Client Component boundary
const CartDrawer = dynamic(() => import("@/components/shop/CartDrawer"), {
  ssr: false,
});

// Only download the cart drawer (and its animation library) once the cart has
// been opened, instead of on every page load.
export default function CartDrawerWrapper() {
  const isOpen = useCart((s) => s.isOpen);
  const [loaded, setLoaded] = useState(false);
  if (isOpen && !loaded) setLoaded(true);
  return loaded ? <CartDrawer /> : null;
}
