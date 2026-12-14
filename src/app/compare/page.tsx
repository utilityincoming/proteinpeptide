import { ToolNav } from "@/components/ResearchTools";
import { pageMetadata } from "@/lib/site";
import { GuideLinks } from "@/components/GuideLinks";
import { FeaturedComparisons } from "@/components/FeaturedComparisons";
import { ComparisonDirectory } from "@/components/ComparisonDirectory";
import { indexableComparisonPairs } from "@/lib/compare-pairs";
import type { Metadata } from "next";
import { Comparison, type ComparisonRecord } from "@/components/Comparison";
import { compounds, relatedCompounds } from "@/lib/catalog";
import { CLASS_META, MARKET_META, citedClaims, groupClaimsByTier } from "@/lib/compound";
import { evidenceStatus } from "@/lib/evidence-copy";
import { molecularData } from "@/lib/molecular-data";

export const metadata: Metadata = pageMetadata(
  "Compare compounds",
  "Compare sequences, molecular data, and cited evidence across up to four compound records.",
  "/compare",
);

export default function ComparePage() {
  const pairs = indexableComparisonPairs();
  const groups = Object.values(CLASS_META).map(({ id, label, description }) => ({
    id, label, description,
    entries: pairs.filter(({ first }) => first.molecularClass === id)
      .map(({ first, second, slugs }) => ({ first: first.name, second: second.name, slugs })),
  })).filter(({ entries }) => entries.length > 0);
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
      <ToolNav current="/compare" />
      <h1 className="font-serif text-4xl text-ink">Compare compounds</h1>
      <Comparison records={records} />
      <GuideLinks />
      <FeaturedComparisons />
      <ComparisonDirectory groups={groups} />
    </div>
  );
}
