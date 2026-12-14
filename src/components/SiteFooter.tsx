import Link from "next/link";
import { Mark } from "@/components/Mark";

const groups = [
  {
    label: "Explore",
    links: [
      { href: "/#record", label: "Compound catalog" },
      { href: "/tools", label: "Research tools" },
      { href: "/classes", label: "Molecular classes" },
      { href: "/basics", label: "Protein and peptide basics" },
      { href: "/story", label: "History of peptide research" },
      { href: "/glossary", label: "Illustrated glossary" },
    ],
  },
  {
    label: "Evidence",
    links: [
      { href: "/method", label: "How we cite claims" },
      { href: "/method#evidence-tiers", label: "Evidence tiers" },
      { href: "/sources", label: "Citation sources" },
      { href: "/trust", label: "Editorial standards" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-nitrogen-wash/45">
      <div className="mx-auto w-full max-w-5xl px-5 pt-8 sm:px-8 sm:pt-10">
        <div className="grid gap-7 pb-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-8">
          <div>
            <Link prefetch={false} href="/" className="inline-flex items-center gap-2 font-serif text-xl text-ink">
              <Mark className="size-6 shrink-0" />
              Protein Peptide
            </Link>
            <p className="mt-2 max-w-xs font-sans text-base leading-relaxed text-ink-soft">
              An illustrated guide to proteins and peptides, with a catalog that
              links claims to their sources.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-4">
            {groups.map(({ label, links }) => (
              <div key={label}>
                <h2 className="font-sans text-sm font-semibold text-ink">{label}</h2>
                <ul className="mt-1">
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link prefetch={false}
                        href={href}
                        className="inline-flex min-h-11 items-center py-1 font-sans text-sm leading-snug text-nitrogen underline decoration-nitrogen/30 underline-offset-4 hover:decoration-nitrogen"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="border-t border-rule py-4 font-sans text-sm text-muted">
          For reference and education. The catalog does not provide dosing or medical advice.
        </p>
      </div>
    </footer>
  );
}
