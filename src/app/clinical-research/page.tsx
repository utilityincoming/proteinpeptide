import { trials } from "@/lib/trial-charts";
import { clinicalComparisons } from "@/components/ClinicalStudyComparison";
import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ToolNav } from "@/components/ResearchTools";
import Link from "next/link";
import { Suspense } from "react";
import { compounds } from "@/lib/catalog";
import { chartEndpoints, clinicalClaims } from "@/lib/clinical-research";
import { pageMetadata } from "@/lib/site";
import { Research } from "./Research";

export const metadata = pageMetadata(
  "Clinical research directory",
  "Search cited human studies and regulatory clinical records by trial, compound, finding, PMID, source and year. Follow each claim to its original citation.",
  "/clinical-research",
);

function ChartDirectory({ rows }: { rows: ReturnType<typeof clinicalClaims> }) {
  const profileCharts = rows.flatMap(({ name, chart }) =>
    chart?.profileOnly ? [{ name, trial: chart.title, path: chart.path, endpoint: chart.endpoint }] : []);
  const groups = chartEndpoints.map(({ id, label, publicationIds }) => ({
    id, label,
    studies: [
      ...profileCharts.filter(chart => chart.endpoint === id),
      ...trials.filter(chart => publicationIds.includes(chart.publicationId)).map(chart => ({
        path: chart.path, trial: chart.trial,
        name: chart.arms.map(slug => compounds.find(c => c.slug === slug)!.name).join(" vs "),
      })),
    ].sort((a, b) => a.name.localeCompare(b.name, "en")),
  })).filter(group => group.studies.length).sort((a, b) => a.label.localeCompare(b.label, "en"));
  const count = groups.reduce((total, group) => total + group.studies.length, 0);
  if (!count) return null;

  return (
    <details id="clinical-charts" className="mb-5 rounded-xl border border-rule bg-paper-raised text-sm">
      <summary className="min-h-11 cursor-pointer rounded-xl px-4 py-3 font-semibold text-nitrogen">
        Browse all {count} clinical charts by endpoint
      </summary>
      <nav aria-label="Clinical charts by endpoint" className="border-t border-rule px-4 pt-4 sm:columns-2 sm:gap-8">
        {groups.map(({ id, label, studies }) => (
          <section key={id} className="break-inside-avoid pb-4">
            <h2 className="border-b border-rule pb-2 font-serif text-lg text-ink">{label}</h2>
            <ul>
              {studies.map(({ path, name, trial }) => (
                <li key={path}>
                  <Link href={path} prefetch={false}
                    className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 py-2 text-nitrogen hover:underline">
                    <span className="font-semibold underline underline-offset-4">{name}</span>
                    <span className="text-ink-soft">{trial}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </details>
  );
}

export default function ClinicalResearch() {
  const studies = clinicalComparisons();
  const rows = clinicalClaims(compounds).map(row => ({
    ...row,
    comparisons: row.chart ? studies
      .filter(({ trials, headToHead }) => headToHead?.chart.publicationId === row.chart?.publicationId ||
        trials.some(({ chart }) => chart.publicationId === row.chart?.publicationId))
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
          A chart link appears only beside the claim it illustrates. Profile charts include measurements of naturally occurring proteins and peptides. Study comparisons show
          populations, endpoints and limitations side by side. Some trials measured different outcomes.
        </p>
      </details>
      <ChartDirectory rows={rows} />
      <Suspense fallback={<p>Loading citations…</p>}><Research rows={rows} /></Suspense>
    </div>
  );
}
