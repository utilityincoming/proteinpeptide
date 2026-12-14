"use client";

import { useEffect } from "react";
import { CompareNav } from "./ComparisonState";
import { CatalogPalette } from "./CatalogPalette";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#record", label: "Catalog" },
  { href: "/tools", label: "Tools" },
  { href: "/basics", label: "Basics" },
  { href: "/story", label: "History" },
  { href: "/method", label: "Evidence method" },
  { href: "/trust", label: "Trust" },
] as const;

export function SiteNav() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.getElementById("site-header");
    if (!header) return;
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--site-header-height", `${header.offsetHeight}px`);
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Main navigation" className="border-t border-rule sm:border-0">
      <ul className="flex flex-wrap items-center justify-between gap-x-1 sm:justify-end sm:gap-x-3">
        {links.map(({ href, label }) => {
          const current = pathname === href;
          return (
            <li key={href}>
              <Link prefetch={false}
                href={href}
                aria-current={current ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-md px-1.5 font-sans text-sm font-semibold whitespace-nowrap hover:bg-nitrogen-wash hover:text-nitrogen sm:px-2.5 sm:text-base ${
                  current
                    ? "text-nitrogen underline decoration-2 underline-offset-4"
                    : "text-ink"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
        <li><CompareNav /></li>
        <li><CatalogPalette /></li>
      </ul>
    </nav>
  );
}
