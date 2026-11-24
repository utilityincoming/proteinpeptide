import type { EvidenceTier, MarketLabel, MolecularClass } from "./compound";

export type SearchEntry = {
  slug: string;
  name: string;
  evidence: string;
  text: string;
  names: string[];
  sequences: string[];
  tiers: EvidenceTier[];
  market: MarketLabel;
  category: MolecularClass;
  weight?: number;
  count?: number;
};

export const emptyFilters = { q: "", tier: "", market: "", category: "", minWeight: "", maxWeight: "", residues: "" };
export type Filters = typeof emptyFilters;
export const filterKeys = Object.keys(emptyFilters) as (keyof Filters)[];

export function readFilters(params: URLSearchParams): Filters {
  return Object.fromEntries(filterKeys.map((key) => [key, params.get(key) ?? ""])) as Filters;
}

export function searchCatalog(entries: SearchEntry[], filters: Filters): SearchEntry[] {
  const terms = filters.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return entries.filter((entry) =>
    (!filters.tier || entry.tiers.some((tier) => tier === filters.tier)) &&
    (!filters.market || entry.market === filters.market) &&
    (!filters.category || entry.category === filters.category) &&
    (!filters.minWeight || (entry.weight !== undefined && entry.weight >= Number(filters.minWeight))) &&
    (!filters.maxWeight || (entry.weight !== undefined && entry.weight <= Number(filters.maxWeight))) &&
    (!filters.residues || entry.count === Number(filters.residues)) &&
    terms.every((term) => entry.text.includes(term) ||
      entry.sequences.some((sequence) => sequence.includes(term.replace(/-/g, "")) && /[a-z]/.test(term))),
  );
}
