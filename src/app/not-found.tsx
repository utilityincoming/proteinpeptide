import Link from "next/link";
import { Mark } from "@/components/Mark";

const destinations = [
  { href: "/#record", title: "Compound catalog", blurb: "Search proteins and peptides by name or brand." },
  { href: "/#basics", title: "Protein and peptide basics", blurb: "How amino acid chains form peptides and proteins." },
  { href: "/glossary", title: "Illustrated glossary", blurb: "Residue, peptide bond, evidence tier, and more." },
  { href: "/method", title: "How we cite claims", blurb: "Evidence tiers, source dates, and catalog labels." },
] as const;

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <p className="flex items-center gap-2 font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
        <Mark className="h-5 w-5 shrink-0" />
        Error 404
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        This page isn&rsquo;t in the catalog
      </h1>
      <p className="mt-4 max-w-xl text-[1.075rem] leading-relaxed text-ink-soft">
        The address may be mistyped, or the record may never have existed. A
        compound lives at <code className="font-mono text-sm text-ink">/compounds/&lt;name&gt;</code>
        &mdash; try searching the catalog instead.
      </p>

      <nav aria-label="Suggested pages" className="mt-8 grid gap-3 sm:grid-cols-2">
        {destinations.map((destination) => (
          <Link
            key={destination.href}
            href={destination.href}
            className="group rounded-xl border border-rule bg-paper-raised p-4 transition-colors hover:border-nitrogen"
          >
            <span className="font-serif text-xl text-ink group-hover:text-nitrogen">
              {destination.title}
            </span>
            <span className="mt-1 block font-sans text-sm leading-relaxed text-muted">
              {destination.blurb}
            </span>
          </Link>
        ))}
      </nav>

      <p className="mt-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-sans text-sm font-semibold text-paper transition-colors hover:bg-nitrogen"
        >
          Back to the home page
        </Link>
      </p>
    </div>
  );
}
