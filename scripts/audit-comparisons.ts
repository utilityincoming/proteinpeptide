import { indexableComparisonPairs, reviewedComparisonPairs } from "../src/lib/compare-pairs";
import { comparisonDescription, comparisonFinding } from "../src/lib/comparison-evidence";
import { featuredPairs } from "../src/lib/featured-pairs";

// Cover every reviewed page, including those kept out of search.
// Count the evidence prose only. Navigation, names and table values can mask reuse.
const rows = reviewedComparisonPairs().map(({ slugs, first, second }) => {
  const answer = featuredPairs[slugs]?.answer;
  const paragraphs = answer ? [answer] : [first, second].flatMap(record => {
    const finding = comparisonFinding(record);
    if (!finding) throw new Error("Missing finding for " + slugs);
    const { claim, identity } = finding;
    return [claim.summary ?? claim.text, ...(identity ? [identity.summary ?? identity.text] : [])];
  });
  return { slugs, category: first.molecularClass, dedicated: !!answer, paragraphs,
    description: comparisonDescription(first, second) };
});

const counts = new Map<string, number>();
for (const row of rows) {
  for (const text of new Set(row.paragraphs)) counts.set(text, (counts.get(text) ?? 0) + 1);
}
const groups = Object.groupBy(rows, row => row.category);
console.log(JSON.stringify({
  total: rows.length,
  indexable: indexableComparisonPairs().length,
  dedicated: rows.filter(row => row.dedicated).length,
  uniqueDescriptions: new Set(rows.map(row => row.description)).size,
  uniqueEvidenceBlocks: new Set(rows.map(row => JSON.stringify(row.paragraphs))).size,
  byClass: Object.fromEntries(Object.entries(groups).map(([name, group = []]) => [name, {
    total: group.length, separate: group.filter(row => !row.dedicated).length,
  }])),
  allParagraphsReused: rows.filter(row => row.paragraphs.every(text => counts.get(text)! > 1))
    .map(row => row.slugs),
}, null, 2));
