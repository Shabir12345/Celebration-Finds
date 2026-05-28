import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageTransition from "@/components/layout/PageTransition";
import CartDrawerWrapper from "@/components/shop/CartDrawerWrapper";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-grow flex flex-col">
        <PageTransition>
          {children}
        </PageTransition>
      </main>
      <SiteFooter />
      <CartDrawerWrapper />
    </>
  );
}
