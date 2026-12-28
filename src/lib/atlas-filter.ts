import { normalizeSearch } from "./search-text";

export const atlasBackbones = { single: "One displayed chain", multiple: "Multiple displayed chains" } as const;
export const atlasFeatures = {
  bond: "Disulfides",
  ring: "Cyclic links",
  marker: "Marked residues or modifications",
  note: "Structural notes",
} as const;

export type AtlasBackbone = keyof typeof atlasBackbones;
export type AtlasFeature = keyof typeof atlasFeatures;
export type AtlasIndexEntry = {
  slug: string;
  family: string;
  backbone: AtlasBackbone;
  features: AtlasFeature[];
  terms: string;
};
export type AtlasFilters = { query: string; family: string; backbone: string; feature: string };
export const emptyAtlasFilters: AtlasFilters = { query: "", family: "", backbone: "", feature: "" };

export function filterAtlas<T extends AtlasIndexEntry>(entries: readonly T[], filters: AtlasFilters): T[] {
  const query = normalizeSearch(filters.query).split(/\s+/).filter(Boolean);
  return entries.filter(entry =>
    (!filters.family || entry.family === filters.family) &&
    (!filters.backbone || entry.backbone === filters.backbone) &&
    (!filters.feature || entry.features.some(feature => feature === filters.feature)) &&
    query.every(term => entry.terms.includes(term)));
}
