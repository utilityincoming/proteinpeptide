import { registryMatcher, type RegistryIdentifier } from "./registry-identifiers";
import { normalizeSearch } from "./search-text";

export const atlasBackbones = { single: "One displayed chain", multiple: "Multiple displayed chains" } as const;
export const atlasFeatures = {
  bond: "Backbone disulfide links",
  conjugate: "Disulfide-linked external moiety",
  ring: "Cyclic links",
  marker: "Marked residues or modifications",
  note: "Structural notes",
} as const;
export const atlasTopologies = {
  head_to_tail: "Head-to-tail ring",
  side_chain: "Side-chain cyclic link",
  intra_disulfide: "Intrachain disulfide",
  inter_disulfide: "Interchain disulfide",
  external_disulfide: "External disulfide conjugate",
  unannotated: "No filed closure annotation",
} as const;
export const atlasProvenance = {
  versioned: "Versioned product label",
  dated: "Dated product label",
  registry: "Registry lookup",
  reference: "Other filed reference",
} as const;

export type AtlasBackbone = keyof typeof atlasBackbones;
export type AtlasFeature = keyof typeof atlasFeatures;
export type AtlasTopology = keyof typeof atlasTopologies;
export type AtlasProvenance = keyof typeof atlasProvenance;
export type AtlasTrack = { name: string; residues: readonly string[] };
export type AtlasIndexEntry = {
  slug: string;
  family: string;
  backbone: AtlasBackbone;
  features: AtlasFeature[];
  topologies: AtlasTopology[];
  provenance: AtlasProvenance;
  tracks: AtlasTrack[];
  terms: string;
  registryIdentifiers?: RegistryIdentifier[];
};
export type AtlasFilters = { query: string; family: string; backbone: string; feature: string; topology: string; provenance: string; motif: string };
export const emptyAtlasFilters: AtlasFilters = { query: "", family: "", backbone: "", feature: "", topology: "", provenance: "", motif: "" };

export type MotifMatch = { track: string; start: number; end: number; wraps: boolean };
/** Exact contiguous filed tokens, never substrings, across separate chains or inferred bonds. */
export function motifMatches(entry: Pick<AtlasIndexEntry, "tracks" | "topologies">, query: string): MotifMatch[] {
  const tokens = query.trim().toUpperCase().split(/\s+/).filter(Boolean);
  if (!tokens.length || query.length > 256) return [];
  const circular = entry.topologies.includes("head_to_tail") && entry.tracks.length === 1;
  return entry.tracks.flatMap(track => {
    const residues = track.residues.map(token => token.toUpperCase());
    const length = residues.length;
    // A motif cannot traverse any position twice, even in a closed backbone.
    if (tokens.length > length) return [];
    const limit = circular ? length : length - tokens.length + 1;
    const matches: MotifMatch[] = [];
    for (let i = 0; i < limit; i++) {
      if (tokens.every((token, j) => token === residues[(i + j) % length])) {
        const end = i + tokens.length - 1;
        matches.push({ track: track.name, start: i + 1, end: end % length + 1, wraps: end >= length });
      }
    }
    return matches;
  });
}

export function filterAtlas<T extends AtlasIndexEntry>(entries: readonly T[], filters: AtlasFilters): T[] {
  const query = normalizeSearch(filters.query).split(/\s+/).filter(Boolean);
  const matchRegistry = registryMatcher(entries, filters.query);
  return entries.filter(entry =>
    (!filters.family || entry.family === filters.family) &&
    (!filters.backbone || entry.backbone === filters.backbone) &&
    (!filters.feature || entry.features.some(feature => feature === filters.feature)) &&
    (!filters.topology || entry.topologies.some(topology => topology === filters.topology)) &&
    (!filters.provenance || entry.provenance === filters.provenance) &&
    (!filters.motif.trim() || motifMatches(entry, filters.motif).length > 0) &&
    (matchRegistry ? matchRegistry(entry) : query.every(term => entry.terms.includes(term))));
}
