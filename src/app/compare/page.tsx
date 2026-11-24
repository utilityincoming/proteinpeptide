import type { Metadata } from "next";
import { Comparison, type ComparisonRecord } from "@/components/Comparison";
import { compoundStatus, compounds, relatedCompounds } from "@/lib/catalog";
import { CLASS_META, MARKET_META, citedClaims, groupClaimsByTier } from "@/lib/compound";
import { molecularData } from "@/lib/molecular-data";

export const metadata: Metadata = {
  title: "Compare compounds",
  description: "Compare sequences, molecular data, and cited evidence across up to four compound records.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  const records = compounds.map((compound): ComparisonRecord => ({
    slug: compound.slug,
    name: compound.name,
    market: MARKET_META[compound.market].label,
    category: CLASS_META[compound.molecularClass].label,
    status: compoundStatus(compound),
    molecular: molecularData(compound),
    claims: groupClaimsByTier(citedClaims(compound)).map(({ claims }) => claims[claims.length - 1]).slice(0, 3),
    related: relatedCompounds(compound, 3).map(({ name, slug }) => ({ name, slug })),
  }));
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <h1 className="font-serif text-4xl text-ink">Compare compounds</h1>
      <Comparison records={records} />
    </div>
  );
}
