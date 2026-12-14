import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ToolNav } from "@/components/ResearchTools";
import { pageMetadata } from "@/lib/site";
import { GuideLinks } from "@/components/GuideLinks";
import { FeaturedComparisons } from "@/components/FeaturedComparisons";
import { ComparisonDirectory } from "@/components/ComparisonDirectory";
import { indexableComparisonPairs } from "@/lib/compare-pairs";
import { Comparison } from "@/components/Comparison";
import { compounds } from "@/lib/catalog";
import { CLASS_META } from "@/lib/compound";

export const metadata = pageMetadata(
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
  const records = compounds.map(({ slug, name }) => ({ slug, name }));
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <ToolNav current="/compare" />
      <ToolJsonLd metadata={metadata} />
      <h1 className="font-serif text-4xl text-ink">Compare compounds</h1>
      <Comparison records={records} />
      <GuideLinks />
      <FeaturedComparisons />
      <ComparisonDirectory groups={groups} />
    </div>
  );
}
