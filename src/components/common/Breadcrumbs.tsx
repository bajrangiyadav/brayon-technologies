import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { SITE_URL } from "@/utils/siteConfig";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  /** Emits Schema.org BreadcrumbList JSON-LD (single source of truth). */
  includeSchema?: boolean;
}

function toAbsoluteBreadcrumbUrl(href: string): string {
  if (!href || href === "/") return SITE_URL;
  return `${SITE_URL}${href.startsWith("/") ? href : `/${href}`}`;
}

export function Breadcrumbs({
  items,
  className = "",
  includeSchema = true,
}: BreadcrumbsProps) {
  const allItems: BreadcrumbItem[] = [{ label: "Home", href: "/" }, ...items];

  const jsonLd = includeSchema
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: allItems.map((item, index) => {
          const entry: {
            "@type": "ListItem";
            position: number;
            name: string;
            item?: string;
          } = {
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
          };
          if (item.href) {
            entry.item = toAbsoluteBreadcrumbUrl(item.href);
          }
          return entry;
        }),
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <nav
        aria-label="Breadcrumb"
        className={`flex items-center text-xs font-mono text-slate-400 ${className}`}
      >
        <ol className="flex items-center flex-wrap gap-1.5">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;
            const isFirst = index === 0;

            return (
              <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
                {index > 0 && (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
                )}
                {isLast || !item.href ? (
                  <span
                    className="text-slate-200 font-medium truncate max-w-[220px] sm:max-w-none"
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors flex items-center gap-1 text-slate-400"
                  >
                    {isFirst && <Home className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{item.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

export default Breadcrumbs;
