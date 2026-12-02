import Link from "next/link";
import { Instagram, Facebook, Mail, MapPin } from "lucide-react";

// Server component: no JavaScript shipped. Every link points to a page that exists.
const shopLinks = [
  { name: "Perfume Favors", href: "/perfume-favors" },
  { name: "Order Online", href: "/order" },
  { name: "Shop All", href: "/shop" },
  { name: "Wedding Favors", href: "/shop/weddings" },
  { name: "Baby Shower Favors", href: "/shop/baby-showers" },
];

const companyLinks = [
  { name: "Our Story", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Planner Partnerships", href: "/wholesale" },
  { name: "Blog", href: "/blog" },
];

const helpLinks = [
  { name: "Shipping, Returns & Terms", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
];

export default function SiteFooter() {
  return (
    <footer className="w-full bg-[var(--color-accent-navy)] text-white pt-16 pb-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-white/5 border border-white/15 rounded-2xl p-8 mb-14">
          <div>
            <h2 className="font-serif text-3xl text-white mb-2">Ready to design your favors?</h2>
            <p className="text-white/85">Order online in 2 minutes. Free design proof by email within 24 hours.</p>
          </div>
          <Link href="/order" className="shrink-0 rounded-full bg-white text-[var(--color-accent-navy)] font-semibold px-8 py-4 hover:bg-white/90">
            Start my order
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          <div className="space-y-5">
            <Link href="/" className="font-serif text-3xl text-white">Celebration Finds</Link>
            <p className="text-white/85 text-sm leading-relaxed max-w-sm">
              Personalized perfume, chocolate and candle favors, handmade in the Greater Toronto Area for weddings,
              showers and every celebration.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://www.instagram.com/celebrationfinds" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white/10" aria-label="Instagram">
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61588363525726" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white/10" aria-label="Facebook">
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="mailto:hello@celebrationfinds.com" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white/10" aria-label="Email us">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {[
            { title: "Shop", links: shopLinks },
            { title: "Company", links: companyLinks },
          ].map((col) => (
            <div key={col.title} className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-white/90 hover:text-white hover:underline text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Contact & help</h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Greater Toronto Area, Ontario, Canada</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <a href="mailto:hello@celebrationfinds.com" className="hover:underline">hello@celebrationfinds.com</a>
              </li>
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:underline">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 pt-8 text-sm text-white/80">
          <p>© {new Date().getFullYear()} Celebration Finds. Handmade with care in the GTA.</p>
        </div>
      </div>
    </footer>
  );
}
