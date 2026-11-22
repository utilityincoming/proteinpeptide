"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/story", short: "Story", long: "The story" },
  { href: "/method", short: "Method", long: "How to read" },
] as const;

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="flex shrink-0 items-center">
      {LINKS.map((link) => {
        const current = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "page" : undefined}
            className={`px-2 py-2.5 font-sans text-[0.68rem] tracking-[0.08em] whitespace-nowrap uppercase sm:px-3 sm:text-[0.7rem] sm:tracking-[0.14em] ${
              current
                ? "text-ink underline decoration-nitrogen decoration-2 underline-offset-[6px]"
                : "text-muted hover:text-ink"
            }`}
          >
            <span className="sm:hidden">{link.short}</span>
            <span className="hidden sm:inline">{link.long}</span>
          </Link>
        );
      })}
      <p className="hidden pl-3 font-sans text-[0.7rem] tracking-[0.16em] whitespace-nowrap text-muted uppercase sm:block">
        proteinpeptide.com
      </p>
    </nav>
  );
}
