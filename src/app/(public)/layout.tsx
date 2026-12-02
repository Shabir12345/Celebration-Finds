import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import CartDrawerWrapper from "@/components/shop/CartDrawerWrapper";

// Note: the old <PageTransition> wrapper rendered every page at opacity 0 until
// JavaScript loaded, which delayed Largest Contentful Paint by ~3-4 s on phones.
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-grow flex flex-col">{children}</main>
      <SiteFooter />
      <CartDrawerWrapper />
    </>
  );
}
