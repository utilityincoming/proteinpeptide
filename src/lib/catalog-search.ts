import { registryMatcher, type RegistryIdentifier } from "./registry-identifiers";
import { joinIdentifiers } from "./search-text";
import type { MassBasis } from "./mass-basis";
import type { CatalogPart, SubstanceKind, EvidenceTier, MarketLabel, MolecularClass } from "./compound";

export type SearchEntry = {
  slug: string;
  kind: SubstanceKind;
  part: CatalogPart;
  name: string;
  evidence: string;
  text: string;
  names: string[];
  sequences: string[];
  registryIdentifiers?: RegistryIdentifier[];
  tiers: EvidenceTier[];
  market: MarketLabel;
  category: MolecularClass;
  weight?: number;
  count?: number;
  massBasis: MassBasis;
  /** At least one named, non-placeholder citation. */
  verified: boolean;
  hasChart: boolean;
  chartTrial?: string;
};

export const emptyFilters = { q: "", tier: "", market: "", category: "", minWeight: "", maxWeight: "", massBasis: "", residues: "", minResidues: "", maxResidues: "", cited: "", chart: "" };
export type Filters = typeof emptyFilters;
export const filterKeys = Object.keys(emptyFilters).filter(
  (key): key is keyof Filters => Object.hasOwn(emptyFilters, key),
);

export function readFilters(params: URLSearchParams): Filters {
  const filters = { ...emptyFilters };
  for (const key of filterKeys) filters[key] = params.get(key) ?? "";
  filters.cited = filters.cited === "1" ? "1" : "";
  filters.chart = filters.chart === "1" ? "1" : "";
  return filters;
}

export function searchCatalog(entries: SearchEntry[], filters: Filters): SearchEntry[] {
  const terms = joinIdentifiers(filters.q.toLowerCase()).trim().split(/\s+/).filter(Boolean);
  const matchRegistry = registryMatcher(entries, filters.q);
  return entries.filter((entry) =>
    (!filters.tier || entry.tiers.some((tier) => tier === filters.tier)) &&
    (!filters.market || entry.market === filters.market) &&
    (!filters.category || entry.category === filters.category) &&
    (!filters.minWeight || (entry.weight !== undefined && entry.weight >= Number(filters.minWeight))) &&
    (!filters.maxWeight || (entry.weight !== undefined && entry.weight <= Number(filters.maxWeight))) &&
    (!filters.massBasis || entry.massBasis === filters.massBasis) &&
    (!filters.residues || entry.count === Number(filters.residues)) &&
    (!filters.minResidues || (entry.count !== undefined && entry.count >= Number(filters.minResidues))) &&
    (!filters.maxResidues || (entry.count !== undefined && entry.count <= Number(filters.maxResidues))) &&
    (!filters.cited || entry.verified) &&
    (!filters.chart || entry.hasChart) &&
    (matchRegistry ? matchRegistry(entry) : terms.every((term) => entry.text.includes(term) ||
      (/\d/.test(term) && joinIdentifiers(entry.text).includes(term)) ||
      entry.sequences.some((sequence) => sequence.includes(term.replace(/-/g, "")) && /[a-z]/.test(term)))),
  );
}

/** Records a mass or residue range hides because the value is missing from them. */
export function hiddenByRange(entries: SearchEntry[], filters: Filters) {
  const mass = Boolean(filters.minWeight || filters.maxWeight);
  const count = Boolean(filters.residues || filters.minResidues || filters.maxResidues);
  const others = searchCatalog(entries, { ...filters, minWeight: "", maxWeight: "", residues: "", minResidues: "", maxResidues: "" });
  return {
    mass: mass ? others.filter(entry => entry.weight === undefined).length : 0,
    count: count ? others.filter(entry => entry.count === undefined).length : 0,
  };
}
