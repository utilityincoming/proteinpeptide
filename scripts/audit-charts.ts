import { compounds } from "../src/lib/catalog";
import { citedClaims } from "../src/lib/compound";
import { guideCharts } from "../src/lib/guide-charts";
import { guides } from "../src/lib/guides";
import { profileLayout } from "../src/lib/profile-layout";

const profiles = compounds.map(record => {
  const { lead, displayChart: chart, studies, observation } = profileLayout(record);
  const clinical = citedClaims(record).filter(c => c.tier === "clinical" && !c.placeholder);
  const status = chart ? "charted" : !clinical.length ? "noClinicalClaim"
    : lead === "clinical" ? "unplotted" : "structureFirst";
  return { record, status, studies, clinical, observation };
});

// Count papers once across profiles, including comparator records.
const plotted = new Set(profiles.flatMap(({ studies, observation }) => observation ? [observation.chart.publicationId] : studies.map(({ chart }) => chart.publicationId)));
const papers = new Map<string, { slug: string; claim: string; text: string; limitation: string; guides: string[] }[]>();
for (const { record, status, clinical } of profiles) {
  if (status !== "unplotted") continue;
  const paths = guides.filter(g => g.comparisons.some(({ first, second }) =>
    first.slug === record.slug || second.slug === record.slug
  )).map(g => g.path);
  for (const claim of clinical) {
    const pmid = claim.url?.match(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/$/)?.[1];
    if (!pmid || !claim.checkedOn || !claim.limitation || plotted.has(pmid)) continue;
    const rows = papers.get(pmid) ?? [];
    rows.push({ slug: record.slug, claim: claim.id, text: claim.text, limitation: claim.limitation, guides: paths });
    papers.set(pmid, rows);
  }
}

console.log(JSON.stringify({
  profiles: profiles.length,
  coverage: Object.fromEntries(["charted", "unplotted", "structureFirst", "noClinicalClaim"]
    .map(status => [status, profiles.filter(p => p.status === status).length])),
  profileCharts: profiles.filter(p => p.observation).length,
  plottedPapers: plotted.size,
  guideChartLinks: guideCharts.length,
  reviewPapers: papers.size,
  reviewProfiles: new Set([...papers.values()].flat().map(row => row.slug)).size,
  papers: Object.fromEntries(papers),
}, null, 2));
