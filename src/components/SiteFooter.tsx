import { Cited } from "@/components/Cited";
import { CopyrightYear } from "./CopyrightYear";
import Link from "next/link";
import { Lockup } from "@/components/Mark";

const groups = [
  {
    label: "Explore",
    links: [
      { href: "/#record", label: "Compound catalog" },
      { href: "/classes", label: "Molecular classes" },
      { href: "/basics", label: "Protein & peptide basics" },
      { href: "/complete-proteins", label: "Complete proteins" },
      { href: "/glossary", label: "Illustrated glossary" },
    ],
  },
  {
    label: "Research",
    links: [
      { href: "/explore", label: "Compound explorer" },
      { href: "/compare", label: "Compare compounds" },
      { href: "/clinical-research", label: "Clinical research" },
      { href: "/molecular-reference", label: "Molecular reference" },
    ],
  },
  {
    label: "Evidence & Trust",
    links: [
      { href: "/method", label: "Evidence methodology" },
      { href: "/method#evidence-tiers", label: "Evidence tiers" },
      { href: "/null-results", label: "Conflicts and null results" },
      { href: "/sources", label: "Citation sources" },
      { href: "/trust", label: "Editorial standards" },
      { href: "/brand", label: "Brand guidelines" },
    ],
  },
] as const;

const linkStyle = "inline-flex min-h-11 items-center py-1 text-ink-soft underline-offset-4 hover:text-nitrogen hover:underline focus-visible:text-nitrogen focus-visible:underline lg:min-h-9";

export function SiteFooter() {
  return (
    <footer data-nosnippet="" className="border-t border-rule bg-footer-wash max-lg:[content-visibility:auto] max-lg:[contain-intrinsic-height:auto_550px]">
      <div className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 lg:pt-10">
        <div className="grid gap-7 pb-6 lg:grid-cols-[1fr_2.55fr] lg:gap-12 lg:pb-8">
          <div>
            <Lockup />
            <p className="mt-2 max-w-md text-balance text-base leading-relaxed text-ink-soft">
              An illustrated guide to proteins, peptides and the evidence behind them.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 [&>div:last-child]:col-span-2 [&>div:last-child_ul]:grid-cols-2 sm:[&>div:last-child]:col-span-1 gap-x-4 gap-y-5 text-[0.9375rem] leading-snug sm:grid-cols-3 sm:gap-6 lg:pt-3">
            {groups.map(({ label, links }) => (
              <div key={label}>
                <h2 className="font-semibold text-ink">{label}</h2>
                <ul className="mt-2 grid gap-x-4 sm:block">
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link prefetch={false} href={href} className={linkStyle}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="border-y border-rule py-4 text-sm leading-relaxed text-muted">
          <Cited disclaimer>For reference and education. The catalog does not provide medical advice.</Cited>
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-6 py-3 text-sm">
          <span className="text-muted">© <CopyrightYear buildYear={new Date().getUTCFullYear()} /> Protein Peptide</span>
          <div className="order-first flex w-full flex-wrap gap-x-5 sm:order-none sm:ml-auto sm:w-auto">
            <Link prefetch={false} href="/story" className={linkStyle}>Research history</Link>
            <Link prefetch={false} href="/trust#publication-history" className={linkStyle}>Publication history</Link>
          </div>
          <a href="#content" className={linkStyle}>Back to top<span aria-hidden="true" className="ml-1.5">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
