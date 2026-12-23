import { filterKeys } from "./catalog-search";

/**
 * Query parameters that only rearrange a page that already has its own URL.
 * Pages keep their clean canonical. These add a noindex header for crawlers.
 * Keep the URLs crawlable. A robots.txt block would hide the header.
 * The trial directory keeps its search in the fragment, so it has no entry.
 */
export const facetParams: Readonly<Record<string, readonly string[]>> = {
  "/": filterKeys,
  "/explore": [...filterKeys, "kind", "match", "sort", "sequence"],
  "/compare": ["compounds", "ids"],
  "/regulatory": ["q", "market", "source"],
  "/clinical-research": ["q", "compound", "source", "year", "chart", "endpoint", "comparison", "population", "comparator", "duration"],
  "/topics": ["q", "area"],
  "/molecular-reference": ["compound"],
};

export const facetRobots = "noindex, follow";

/** One rule per parameter, because conditions inside a rule all have to match. */
export function facetHeaders() {
  return Object.entries(facetParams).flatMap(([source, keys]) => keys.map(key => ({
    source,
    has: [{ type: "query" as const, key }],
    headers: [{ key: "X-Robots-Tag", value: facetRobots }],
  })));
}
