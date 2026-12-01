import { compounds } from "./catalog";
import { hasVerifiedClaims, type Compound } from "./compound";

export function isIndexablePair(a: Compound, b: Compound): boolean {
  return a.molecularClass === b.molecularClass && hasVerifiedClaims(a) && hasVerifiedClaims(b);
}

export function indexableComparisonPairs(): Array<{
  slugA: string;
  slugB: string;
  slugs: string;
}> {
  const sorted = [...compounds].sort((a, b) => a.slug.localeCompare(b.slug));
  const pairs: Array<{ slugA: string; slugB: string; slugs: string }> = [];
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      if (isIndexablePair(sorted[i], sorted[j])) {
        pairs.push({
          slugA: sorted[i].slug,
          slugB: sorted[j].slug,
          slugs: `${sorted[i].slug}-vs-${sorted[j].slug}`,
        });
      }
    }
  }
  return pairs;
}
