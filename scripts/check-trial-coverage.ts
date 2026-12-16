// Audit the published projection, including records without clinical evidence.
import { clinicalReviews } from "../src/lib/clinical-review";
import { compounds } from "../src/lib/catalog";
import { clinicalClaims, chartEndpoints } from "../src/lib/clinical-research";
import { trials } from "../src/lib/trial-charts";

const rows = clinicalClaims(compounds);
const issues: string[] = [];
for (const trial of trials) {
  const matches = rows.filter(row => row.chart?.publicationId === trial.publicationId);
  const groups = chartEndpoints.filter(group => group.publicationIds.includes(trial.publicationId));
  if (groups.length !== 1) issues.push(`${trial.trial}: expected one chart endpoint`);
  for (const slug of trial.arms) {
    if (!matches.some(row => row.slug === slug)) issues.push(`${trial.trial}: missing checked intervention on ${slug}`);
  }
  if (matches.length !== trial.arms.length) issues.push(`${trial.trial}: intervention count mismatch`);
}
const coverage = compounds.map(({ slug }) => {
  const claims = rows.filter(r => r.slug === slug);
  const plotted = claims.filter(r => r.chart);
  return {
    slug, clinicalClaims: claims.length,
    trialPages: plotted.map(row => row.chart!.path),
    // Uncharted sources may be labels, ancillary findings or non-comparable outcomes.
    uncharted: claims.filter(r => !r.chart).map(row => ({ id: row.id, source: row.href, review: clinicalReviews[row.id] })),
  };
});
console.log(JSON.stringify({
  total: coverage.length, clinical: coverage.filter(r => r.clinicalClaims).length,
  charted: coverage.filter(r => r.trialPages.length).length, trials: trials.length,
  issues, coverage,
}, null, 2));
if (issues.length) process.exitCode = 1;
