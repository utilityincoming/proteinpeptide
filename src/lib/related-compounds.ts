import { compounds, compoundsInClass } from "./catalog";
import { comparisonPair, isIndexablePair } from "./compare-pairs";
import type { Compound } from "./compound";
import { guides } from "./guides";

export function relatedCompounds(compound: Compound, limit = 6): Compound[] {
  const direct = new Set<string>();
  const shared = new Set<string>();
  for (const guide of guides) {
    const pairs = guide.comparisons.filter(({ first, second }) =>
      first.slug === compound.slug || second.slug === compound.slug);
    if (!pairs.length) continue;
    for (const { key } of pairs) direct.add(key);
    for (const { first, second } of guide.comparisons) shared.add(first.slug).add(second.slug);
  }

  // Start after this record so ties don't always promote the first six in a class.
  const family = compoundsInClass(compound.molecularClass).sort((a, b) => a.slug.localeCompare(b.slug));
  const index = family.findIndex(entry => entry.slug === compound.slug);
  const peers = [...family.slice(index + 1), ...family.slice(0, index)];
  const ranked = peers.map(entry => {
    const pair = comparisonPair(compound, entry);
    const priority = direct.has(pair.slugs) ? 0 : shared.has(entry.slug) ? 1 : isIndexablePair(compound, entry) ? 2 : 3;
    return { entry, priority };
  });
  ranked.sort((a, b) => a.priority - b.priority);
  const related = ranked.map(({ entry }) => entry);
  if (related.length >= limit) return related.slice(0, limit);

  const nearby = compounds.filter(entry =>
    entry.part === compound.part && entry.molecularClass !== compound.molecularClass);
  return [...related, ...nearby].slice(0, limit);
}
