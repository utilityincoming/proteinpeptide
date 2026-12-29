import { motifMatches, type AtlasIndexEntry, type MotifMatch } from "./atlas-filter";

export type MotifRecord = Pick<AtlasIndexEntry, "slug" | "tracks" | "topologies">;
export type SharedMotif = { query: string; positions: MotifMatch[]; otherRecords: number };
export const motifLengths = [3, 4, 5, 6, 7, 8] as const;

function* windows(entry: MotifRecord, chain: number, size: number) {
  const track = entry.tracks[chain];
  if (!track || !motifLengths.some(length => length === size) || size > track.residues.length) return;
  const residues = track.residues.map(token => token.toUpperCase());
  const circular = entry.tracks.length === 1 && entry.topologies.includes("head_to_tail");
  const limit = circular ? residues.length : residues.length - size + 1;
  for (let start = 0; start < limit; start++) {
    const tokens = Array.from({ length: size }, (_, i) => residues[(start + i) % residues.length]);
    // Preserve the same whole-token, space-separated query contract as atlas search.
    if (tokens.some(token => !token || /\s/.test(token))) continue;
    const query = tokens.join(" ");
    if (query.length > 256) continue;
    const last = start + size - 1;
    yield { query, position: { track: track.name, start: start + 1, end: last % residues.length + 1, wraps: last >= residues.length } };
  }
}

/** Count distinct other catalog records sharing an exact filed sequence window.
 * This is a token inventory, not an alignment, conservation or identity score.
 */
export function sharedMotifs(records: readonly MotifRecord[], sourceSlug: string, chain: number, size: number): SharedMotif[] {
  const source = records.find(entry => entry.slug === sourceSlug);
  if (!source) return [];
  const motifs = new Map<string, SharedMotif>();
  for (const { query, position } of windows(source, chain, size)) {
    const motif = motifs.get(query) ?? { query, positions: [], otherRecords: 0 };
    motif.positions.push(position);
    motifs.set(query, motif);
  }
  if (!motifs.size) return [];
  for (const entry of records) {
    if (entry.slug === sourceSlug) continue;
    const seen = new Set<string>();
    for (let i = 0; i < entry.tracks.length; i++) {
      for (const { query } of windows(entry, i, size)) {
        if (motifs.has(query)) seen.add(query);
      }
    }
    for (const query of seen) motifs.get(query)!.otherRecords++;
  }
  return [...motifs.values()].filter(motif => motif.otherRecords > 0)
    .sort((a, b) => b.otherRecords - a.otherRecords || a.positions[0].start - b.positions[0].start || a.query.localeCompare(b.query, "en"));
}

export function motifOccurrences<T extends MotifRecord>(records: readonly T[], query: string, sourceSlug: string) {
  return records.flatMap(entry => {
    if (entry.slug === sourceSlug) return [];
    const positions = motifMatches(entry, query);
    return positions.length ? [{ entry, positions }] : [];
  });
}
