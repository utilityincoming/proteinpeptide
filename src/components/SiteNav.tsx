"use client";
import Theme from "./Theme";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CompareNav } from "./ComparisonState";
import { CatalogPalette } from "./CatalogPalette";

const groups = [
  { name: "Learn", links: [
    ["/basics", "Protein and peptide basics"],
    ["/complete-proteins", "Complete proteins and macro math"],
    ["/story", "Research history"],
    ["/glossary", "Illustrated glossary"],
  ] },
  { name: "Evidence", links: [
    ["/topics", "Evidence guides"],
    ["/null-results", "Conflicts and null results"],
    ["/method", "Evidence method"],
    ["/method#evidence-tiers", "Evidence tiers"],
    ["/sources", "Citation sources"],
    ["/trust", "Editorial standards"],
  ] },
] as const;

const row = "flex min-h-11 items-center px-5 sm:max-lg:rounded-lg lg:min-h-12 hover:bg-nitrogen-wash hover:text-nitrogen aria-[current]:bg-nitrogen-wash aria-[current]:text-nitrogen aria-[current]:underline underline-offset-4";
const primary = row + " lg:min-h-11 lg:px-0 lg:hover:bg-transparent lg:aria-[current]:bg-transparent lg:decoration-2 lg:underline-offset-8";

export function SiteNav() {
  const pathname = usePathname();
  const [panel, setPanel] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = document.getElementById("site-header");
    if (!header) return;
    const root = document.documentElement.style;
    const measure = () => {
      const height = Math.ceil(header.getBoundingClientRect().height);
      root.setProperty("--sticky-header-offset", height + "px");
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setPanel(null);
    desktop.addEventListener("change", close);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
      root.removeProperty("--sticky-header-offset");
      desktop.removeEventListener("change", close);
    };
  }, []);

  useEffect(() => {
    if (!panel) return;
    function dismiss(event: Event) {
      if (!(event.target instanceof Element)) return;
      if (!nav.current?.contains(event.target) || event.target.closest("dialog, [aria-haspopup=dialog]")) {
        setPanel(null);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        nav.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [panel]);

  function disclosure(name: string) {
    return {
      "aria-expanded": panel === name,
      "aria-controls": `nav-${name}`,
      onClick() {
        setPanel(panel === name ? null : name);
      },
    };
  }

  const catalog = pathname === "/" || pathname.startsWith("/compounds/") || pathname.startsWith("/classes");
  const tools = pathname.startsWith("/trials") || ["/explore", "/molecular-reference", "/clinical-research", "/regulatory"].includes(pathname);

  return (
    <nav ref={nav} aria-label="Main navigation" className="flex items-center lg:flex-1 lg:gap-4"
      onClick={event => {
        if (event.target instanceof Element && event.target.closest("a")) setPanel(null);
      }}>
      <button type="button" {...disclosure("Menu")} aria-label={panel === "Menu" ? "Close menu" : "Open menu"}
        className="order-last grid size-11 place-items-center rounded-lg hover:bg-nitrogen-wash lg:hidden">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d={panel === "Menu" ? "M5 5L19 19M5 19L19 5" : "M3 5H21M3 12H21M3 19H21"} />
        </svg>
      </button>
      <div id="nav-Menu" className={`${panel === "Menu" ? "flex sm:max-lg:grid" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-var(--sticky-header-offset,4rem))] flex-col overflow-y-auto overscroll-contain border-y border-rule bg-paper-raised py-2 font-semibold shadow-lg sm:max-lg:grid-cols-3 sm:max-lg:px-3 sm:max-lg:py-4 lg:static lg:flex lg:max-h-none lg:flex-1 lg:flex-row lg:items-center lg:gap-7 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}>
        <div className="lg:contents">
          <Link prefetch={false} href="/#record" aria-current={catalog ? "location" : undefined} className={primary}>
            <span className="lg:hidden">Compound catalog</span><span className="hidden lg:inline">Catalog</span>
          </Link>
          <Link prefetch={false} href="/tools" aria-current={pathname === "/tools" ? "page" : tools ? "location" : undefined} className={primary}>
            <span className="lg:hidden">Research tools</span><span className="hidden lg:inline">Tools</span>
          </Link>
          <CompareNav className={primary + " justify-between gap-2 lg:order-last"} />
        </div>
        {groups.map(({ name, links }) => (
          <div key={name} className="relative" onBlur={event => {
            if (panel === name && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setPanel(null);
          }}>
            <button type="button" {...disclosure(name)}
              className={`hidden min-h-11 items-center gap-1 hover:text-nitrogen aria-expanded:text-nitrogen lg:flex ${links.some(([href]) => pathname === href) ? "text-nitrogen underline decoration-2 underline-offset-8" : ""}`}>
              {name}
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" className={panel === name ? "rotate-180" : ""}>
                <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <h2 className="mt-2 border-t border-rule px-5 pt-4 pb-1 text-xs tracking-widest text-muted uppercase sm:mt-0 sm:border-0 sm:pt-2 lg:hidden">{name}</h2>
            <div id={`nav-${name}`} className={`lg:absolute lg:top-full lg:-left-4 lg:w-64 lg:rounded-xl lg:border lg:border-rule lg:bg-paper-raised lg:py-2 lg:shadow-lg ${panel === name ? "" : "lg:hidden"}`}>
              {links.map(([href, label]) => (
                <Link key={href} prefetch={false} href={href} className={row} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center"><CatalogPalette /><Theme /></div>
    </nav>
  );
}
