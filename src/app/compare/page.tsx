import { itemList } from "@/lib/item-list";
import Link from "next/link";
import { clinicalComparisons } from "@/components/ClinicalStudyComparison";
import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ToolNav } from "@/components/ResearchTools";
import { pageMetadata } from "@/lib/site";
import { GuideLinks } from "@/components/GuideLinks";
import { FeaturedComparisons } from "@/components/FeaturedComparisons";
import { ComparisonDirectory } from "@/components/ComparisonDirectory";
import { indexableComparisonPairs } from "@/lib/compare-pairs";
import { SignalStory } from "@/components/SignalStory";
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
  const studies = clinicalComparisons(pairs);
  const groups = Object.values(CLASS_META).map(({ id, label, description }) => ({
    id, label, description,
    entries: pairs.filter(({ first }) => first.molecularClass === id)
      .map(({ first, second, slugs }) => ({ first: first.name, second: second.name, slugs })),
  })).filter(({ entries }) => entries.length > 0);
  const records = compounds.map(({ slug, name, aliases }) => ({ slug, name, aliases }));
  return (
    <div className="mx-auto max-w-7xl px-5 pt-6 pb-10 sm:px-8">
      <ToolNav current="/compare" />
      <ToolJsonLd metadata={metadata} list={itemList("Clinical comparisons", studies.map(({ first, second, slugs }) => ({
        title: `${first.name} vs ${second.name}`, path: `/compare/${slugs}`,
      })))} />
      <h1 className="font-serif text-4xl text-ink">Compare compounds</h1>
      <Comparison records={records}><SignalStory /></Comparison>
      <section id="clinical-comparisons" aria-labelledby="clinical-title" className="mt-8 scroll-mt-24">
        <h2 id="clinical-title" className="font-serif text-3xl">Clinical comparisons</h2>
        <p className="mt-2 text-ink-soft">Compare study populations, follow-up and endpoints. Each page explains which findings come from direct comparisons.</p>
        <ul className="mt-4 divide-y divide-rule rounded-xl border border-rule bg-paper-raised">
          {studies.map(({ slugs, first, second, pair, trials, context }) => (
            <li key={slugs}>
              <Link href={`/compare/${slugs}#clinical-studies`} prefetch={false}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-4 py-4 hover:bg-nitrogen-wash sm:grid-cols-[1.3fr_1fr_auto] sm:px-5">
                <span>
                  <span className="block font-serif text-xl text-nitrogen group-hover:underline">{first.name} vs {second.name}</span>
                  <span className="text-sm text-ink-soft">{pair.focus}</span>
                </span>
                <span className="col-start-1 text-sm font-semibold text-reference sm:col-start-auto">
                  {trials.map(t => t.chart.trial).join(" · ")}
                  <span data-study-context="" className="mt-1 block font-normal text-ink">{context}</span>
                </span>
                <span aria-hidden="true" className="col-start-2 row-span-2 row-start-1 text-nitrogen sm:col-start-3 sm:row-span-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/clinical-research?comparison=1" prefetch={false}
          className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-nitrogen hover:underline">
          Search these studies by endpoint, compound or year →
        </Link>
      </section>
      <GuideLinks />
      <FeaturedComparisons />
      <ComparisonDirectory groups={groups} />
    </div>
  );
}
