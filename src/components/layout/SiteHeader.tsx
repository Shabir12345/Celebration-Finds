"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X, User } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useState, useEffect, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Shop", href: "/shop" },
  { name: "Perfume Favors", href: "/perfume-favors" },
  { name: "Order", href: "/order" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Partnerships", href: "/wholesale" },
  { name: "About", href: "/about" },
];

export default function SiteHeader() {
  const { getTotalItems, toggleCart } = useCart();
  const itemCount = getTotalItems();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // true on the client, false during server render (cart count lives in localStorage)
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
        "bg-white/95 backdrop-blur-md border-b border-slate-100",
        (isScrolled || isMobileMenuOpen) && "shadow-sm",
      )}
    >
      <div className="w-full bg-[var(--color-accent-emerald)] text-white text-xs font-semibold tracking-wide py-2 text-center px-4">
        Free design proof in 24 hours<span className="hidden sm:inline"> · Pick up in the GTA or ship across Canada</span>
      </div>

      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between py-4">
        <Link href="/" className="font-serif text-2xl font-black text-[var(--color-text-primary)] tracking-tighter">
          Celebration{" "}<span className="text-[var(--color-accent-emerald)] italic font-medium">Finds</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-text-primary)] hover:text-[var(--color-accent-emerald)] transition-colors py-2"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <Link
            href="/order"
            className="hidden sm:inline-flex items-center rounded-full bg-[var(--color-accent-emerald)] text-white text-sm font-semibold px-5 py-2.5 hover:opacity-90 transition-opacity"
          >
            Order now
          </Link>
          <Link href="/account" className="p-2 rounded-full hover:bg-slate-50 transition-colors" aria-label="My account">
            <User className="w-5 h-5 text-[var(--color-text-primary)]" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={toggleCart}
            className="relative p-2 rounded-full hover:bg-slate-50 transition-colors"
            aria-label={mounted && itemCount > 0 ? `Open cart, ${itemCount} items` : "Open cart"}
          >
            <ShoppingBag className="w-5 h-5 text-[var(--color-text-primary)]" aria-hidden="true" />
            {mounted && itemCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-[var(--color-accent-emerald)] text-white text-xs flex items-center justify-center font-bold rounded-full border border-white">
                {itemCount}
              </span>
            )}
          </button>
          <button
            type="button"
            className="lg:hidden p-2 text-[var(--color-text-primary)]"
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav id="mobile-menu" className="lg:hidden bg-white border-b border-slate-100" aria-label="Mobile">
          <div className="flex flex-col p-6 gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif font-bold text-[var(--color-text-primary)] hover:text-[var(--color-accent-emerald)] transition-colors py-3 border-b border-slate-50"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/order"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 inline-flex justify-center rounded-full bg-[var(--color-accent-emerald)] text-white font-semibold px-5 py-3"
            >
              Start my order
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
