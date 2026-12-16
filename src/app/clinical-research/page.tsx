import { trials } from "@/lib/trial-charts";
import { clinicalComparisons } from "@/components/ClinicalStudyComparison";
import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ToolNav } from "@/components/ResearchTools";
import Link from "next/link";
import { Suspense } from "react";
import { compounds } from "@/lib/catalog";
import { clinicalClaims } from "@/lib/clinical-research";
import { pageMetadata } from "@/lib/site";
import { Research } from "./Research";

export const metadata = pageMetadata(
  "Clinical research directory",
  "Search cited human studies and regulatory clinical records by trial, compound, finding, PMID, source and year. Follow each claim to its original citation.",
  "/clinical-research",
);

export default function ClinicalResearch() {
  const studies = clinicalComparisons();
  const rows = clinicalClaims(compounds).map(row => ({
    ...row,
    comparisons: row.chart ? studies
      .filter(({ trials, headToHead }) => headToHead?.chart.pmid === row.chart?.pmid ||
        trials.some(({ chart }) => chart.pmid === row.chart?.pmid))
      .map(({ slugs, first, second }) => ({
        href: `/compare/${slugs}#clinical-studies`,
        label: `Compare ${first.name} and ${second.name} studies`,
      })) : [],
  }));
  return (
    <div className="mx-auto max-w-5xl px-5 py-5 sm:px-8 sm:py-10">
      <ToolNav current="/clinical-research" />
      <ToolJsonLd metadata={metadata} />
      <h1 className="mt-3 font-serif text-3xl text-ink sm:text-5xl">Clinical research directory</h1>
      <p className="mt-3 max-w-3xl text-ink-soft">
        Search {rows.length} <Link className="text-nitrogen underline" href="/method#evidence-tiers">clinical claims</Link> across {new Set(rows.map(r => r.slug)).size} compounds in the catalog.
      </p>
      <details className="mb-3 max-w-3xl text-sm text-ink-soft">
        <summary className="min-h-11 py-3 font-semibold text-nitrogen">How claims and sources relate</summary>
        <p className="pb-3">
          The directory includes human studies and regulatory records. Dates refer to the source.
          One paper can support several claims, as in the records for{" "}
          <Link href="/compounds/semaglutide#claim-pmid-34170647" className="text-nitrogen underline">semaglutide</Link> and{" "}
          <Link href="/compounds/tirzepatide#claim-pmid-34170647" className="text-nitrogen underline">tirzepatide</Link>.
          A chart link appears only beside the claim it illustrates. Study comparisons show
          populations, endpoints and limitations side by side. Some trials measured different outcomes.
        </p>
      </details>
      <details className="mb-5 rounded-xl border border-rule bg-paper-raised px-4">
        <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">Browse all {trials.length} trial records</summary>
        <ul className="grid gap-x-5 pb-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...trials].sort((a,b) => a.trial.localeCompare(b.trial, "en")).map(chart => (
            <li key={chart.pmid}><Link prefetch={false} href={chart.path} className="block min-h-11 border-t border-rule py-2 text-nitrogen hover:underline">
              {chart.trial}<span className="block text-sm text-muted">{chart.title}</span>
            </Link></li>
          ))}
        </ul>
      </details>
      <Suspense fallback={<p>Loading citations…</p>}><Research rows={rows} /></Suspense>
    </div>
  );
}
