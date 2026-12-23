import { featuredPairs } from "./featured-pairs";
import { comparisonEdit } from "./comparison-evidence";
import { compounds } from "./catalog";
import { hasVerifiedClaims, type Compound } from "./compound";

export function comparisonPair(a: Compound, b: Compound) {
  const [first, second] = a.slug < b.slug ? [a, b] : [b, a];
  const slugs = `${first.slug}-vs-${second.slug}`;
  const reviewed = first.slug !== second.slug && first.molecularClass === second.molecularClass &&
    hasVerifiedClaims(first) && hasVerifiedClaims(second) && Object.hasOwn(featuredPairs, slugs);
  const tier: "core" | "derived" = reviewed ? "core" : "derived";
  return { first, second, slugs, tier };
}

export function isIndexablePair(a: Compound, b: Compound): boolean {
  return comparisonPair(a, b).tier === "core";
}

// The catalog is fixed for a deployment. Reuse the same ordered core list
// across static params, class hubs, chart links and sitemap generation.
let corePairs: readonly ReturnType<typeof comparisonPair>[] | undefined;

export function indexableComparisonPairs() {
  if (corePairs) return corePairs;
  const sorted = [...compounds].sort((a, b) => a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0);
  const pairs = [];
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      const pair = comparisonPair(sorted[i], sorted[j]);
      if (pair.tier === "core") pairs.push(pair);
    }
  }
  corePairs = Object.freeze(pairs);
  return corePairs;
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
// Show the attribute differences, trial endpoints and evidence caveats side by side.
const comparisonContentDate = "2026-12-23";

export function comparisonModified(first: Compound, second: Compound) {
  const reviewed = latestReview(first, second);
  return [reviewed, comparisonContentDate, comparisonEdit(first, second)].filter(Boolean).sort().at(-1)!;
}
