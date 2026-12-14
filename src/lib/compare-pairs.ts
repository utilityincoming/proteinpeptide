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
