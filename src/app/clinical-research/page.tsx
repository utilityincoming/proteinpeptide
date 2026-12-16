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
      .filter(({ trials }) => trials.some(({ record, chart }) =>
        record.slug === row.slug && chart.claim === row.id))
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
      <details className="mb-3 max-w-3xl font-sans text-sm text-ink-soft">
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
      <Suspense fallback={<p>Loading citations…</p>}><Research rows={rows} /></Suspense>
    </div>
  );
}
