import Link from "next/link";
import { indexableComparisonPairs } from "@/lib/compare-pairs";
import type { Metadata } from "next";
import { Comparison, type ComparisonRecord } from "@/components/Comparison";
import { compounds, relatedCompounds } from "@/lib/catalog";
import { CLASS_META, MARKET_META, citedClaims, groupClaimsByTier } from "@/lib/compound";
import { evidenceStatus } from "@/lib/evidence-copy";
import { molecularData } from "@/lib/molecular-data";

export const metadata: Metadata = {
  title: "Compare compounds",
  description: "Compare sequences, molecular data, and cited evidence across up to four compound records.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  const pairs = indexableComparisonPairs();
  const records = compounds.map((compound): ComparisonRecord => ({
    slug: compound.slug,
    name: compound.name,
    market: MARKET_META[compound.market].label,
    category: CLASS_META[compound.molecularClass].label,
    status: evidenceStatus(compound),
    molecular: molecularData(compound),
    claims: groupClaimsByTier(citedClaims(compound)).slice(0, 3).map(({ claims }) => {
      const { summary, text, ...claim } = claims[claims.length - 1];
      return { ...claim, text: summary ?? text };
    }),
    related: relatedCompounds(compound, 3).map(({ name, slug, market }) => ({ name, slug, market: MARKET_META[market].label })),
  }));
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <h1 className="font-serif text-4xl text-ink">Compare compounds</h1>
      <Comparison records={records} />
      <section className="mt-10 max-w-4xl border-t border-rule pt-6" aria-labelledby="browse-pairs">
        <h2 id="browse-pairs" className="mb-4 font-serif text-3xl text-ink">Browse comparisons by molecular class</h2>
        {Object.values(CLASS_META).map((group) => {
          const entries = pairs.filter(({ first }) => first.molecularClass === group.id);
          if (!entries.length) return null;
          return (
            <details key={group.id} className="border-b border-rule">
              <summary className="cursor-pointer py-3 font-serif text-xl text-ink">
                {group.label} <span className="ml-2 font-sans text-sm text-muted">{entries.length} {entries.length === 1 ? "pair" : "pairs"}</span>
              </summary>
              <p className="mb-2 text-sm text-muted">{group.description}</p>
              <ul className="grid pb-4 sm:grid-cols-2 sm:gap-x-6">
                {entries.map(({ first, second, slugs }) => (
                  <li key={slugs}>
                    <Link href={`/compare/${slugs}`} prefetch={false} className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">
                      {first.name} vs {second.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </section>
    </div>
  );
}
