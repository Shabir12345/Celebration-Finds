import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string; // omit for the current (last) page
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Light mode (white text) for dark hero sections */
  light?: boolean;
}

const SITE_URL = "https://celebrationfinds.com";

export function Breadcrumb({ items, light = false }: BreadcrumbProps) {
  const all: BreadcrumbItem[] = [{ label: "Home", href: "/" }, ...items];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: item.href ? `${SITE_URL}${item.href}` : undefined,
    })),
  };

  const textBase = light
    ? "text-white/60 hover:text-white"
    : "text-slate-400 hover:text-slate-700";
  const textCurrent = light ? "text-white/90" : "text-slate-600";
  const chevronColor = light ? "text-white/30" : "text-slate-300";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 text-[11px] font-medium">
        {all.map((item, i) => {
          const isLast = i === all.length - 1;
          return (
            <span key={i} className="flex items-center gap-1">
              {i === 0 && (
                <Home className={`w-3 h-3 ${light ? "text-white/50" : "text-slate-400"}`} aria-hidden />
              )}
              {item.href && !isLast ? (
                <Link href={item.href} className={`${textBase} transition-colors`}>
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? textCurrent : textBase} aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight className={`w-3 h-3 ${chevronColor}`} aria-hidden />
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
