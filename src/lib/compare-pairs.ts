import { comparisonEdit } from "./comparison-evidence";
import { compounds } from "./catalog";
import { hasVerifiedClaims, type Compound } from "./compound";

export function isIndexablePair(a: Compound, b: Compound): boolean {
  return a.slug !== b.slug && a.molecularClass === b.molecularClass && hasVerifiedClaims(a) && hasVerifiedClaims(b);
}

export function indexableComparisonPairs() {
  const sorted = [...compounds].sort((a, b) => a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0);
  const pairs: Array<{ first: Compound; second: Compound; slugs: string }> = [];
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      if (isIndexablePair(sorted[i], sorted[j])) {
        pairs.push({
          first: sorted[i],
          second: sorted[j],
          slugs: `${sorted[i].slug}-vs-${sorted[j].slug}`,
        });
      }
    }
  }
  return pairs;
}

export function latestReview(first: Compound, second: Compound) {
  return [first.lastReviewed, second.lastReviewed].filter(Boolean).sort().at(-1);
}

// Keep one endpoint and rotate the other through eligible classmates.
// Each pair can be reached from its neighbors without a fixed popular shortlist.
export function siblingPairs(first: Compound, second: Compound) {
  return [first, second].flatMap((anchor, i) => {
    const other = i ? first : second;
    const peers = compounds.filter(c => isIndexablePair(anchor, c));
    if (!peers.length) return [];
    const index = peers.findIndex(c => c.slug === other.slug);
    const next = peers[(index + 1) % peers.length];
    if (!next || next.slug === other.slug) return [];
    const [a, b] = anchor.slug < next.slug ? [anchor, next] : [next, anchor];
    return [{ slugs: `${a.slug}-vs-${b.slug}`, label: `${a.name} vs ${b.name}` }];
  });
}

// Advance only for substantive changes shared by comparison pages.
// 050d95c and 0d85aaa added guide links and revised target attribution.
const comparisonContentDate = "2026-12-13";

export function comparisonModified(first: Compound, second: Compound) {
  const reviewed = latestReview(first, second);
  return [reviewed, comparisonContentDate, comparisonEdit(first, second)].filter(Boolean).sort().at(-1)!;
}
