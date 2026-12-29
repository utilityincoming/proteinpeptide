import type { Compound } from "./compound";
import { architectureFor } from "./molecular-architecture";
import { isReviewedPair, indexableComparisonPairs } from "./compare-pairs";
import { alignTokenPair } from "./sequence-alignment";

// Restrict token comparison to explicitly selected backbone groups; shared
// pharmacology or the broader catalog class alone is not evidence of related sequence.
const groups = [
  ["liraglutide", "semaglutide", "tirzepatide", "retatrutide", "mazdutide", "survodutide"],
  ["sermorelin", "tesamorelin", "cjc-1295"],
  ["hgh", "hgh-fragment-176-191", "aod-9604"],
  ["igf-1", "igf-1-des", "igf-1-lr3"],
  ["bremelanotide", "melanotan-ii"],
  ["ghrp-2", "ghrp-6", "hexarelin", "ipamorelin"],
  ["leuprolide", "triptorelin", "goserelin", "histrelin", "nafarelin"],
  ["cetrorelix", "ganirelix"],
  ["lanreotide", "octreotide"],
  ["exenatide", "lixisenatide"],
  ["parathyroid-hormone", "teriparatide"],
  // The FGF1 subfamily is explicitly related; no alignment for distinct FGF subfamilies.
  ["fgf1", "fgf2"],
  ["igfbp-1", "igfbp-3"],
  ["hemoglobin-alpha", "hemoglobin-beta", "myoglobin", "neuroglobin"],
  ["ferritin-heavy", "ferritin-light"],
  ["sod1", "sod3"],
  ["transferrin", "lactoferrin"],
];

type Residue = { position: number; token: string; chain?: string };
const insulinGroup = ["insulin", "insulin-lispro", "insulin-aspart", "insulin-glargine", "insulin-glulisine", "insulin-detemir", "insulin-degludec"];
type Kind = "match" | "different" | "first_only" | "second_only";
type Column = { kind: Kind; first?: Residue; second?: Residue };
type Difference = { kind: Exclude<Kind, "match">; first: Residue[]; second: Residue[] };

function column(first?: Residue, second?: Residue): Column {
  const kind = !second ? "first_only" : !first ? "second_only" :
    first.token === second.token ? "match" : "different";
  return { kind, first, second };
}

function alignedColumns(first: readonly string[], second: readonly string[]): Column[] {
  const [a, b] = alignTokenPair(first, second);
  let posA = 0, posB = 0;
  return a.map((token, i) => column(token === null ? undefined : { position: ++posA, token },
    b[i] === null ? undefined : { position: ++posB, token: b[i]! }));
}

// Known numbering offsets from the existing HGH fragment and IGF variant claims.
// These map comparison coordinates only; displayed residue positions remain local.
const offsets: Record<string, { start: number; length: number }> = {
  hgh: { start: 1, length: 191 },
  "hgh-fragment-176-191": { start: 176, length: 16 },
  "aod-9604": { start: 176, length: 16 },
  "igf-1": { start: 1, length: 70 },
  "igf-1-des": { start: 4, length: 67 },
  "igf-1-lr3": { start: -12, length: 83 },
  "parathyroid-hormone": { start: 1, length: 84 },
  teriparatide: { start: 1, length: 34 },
};

function coordinateColumns(first: readonly string[], second: readonly string[], a: number, b: number): Column[] {
  const start = Math.min(a, b), end = Math.max(a + first.length, b + second.length);
  function at(sequence: readonly string[], coordinate: number, offset: number) {
    const index = coordinate - offset;
    return index >= 0 && index < sequence.length ? { position: index + 1, token: sequence[index] } : undefined;
  }
  return Array.from({ length: end - start }, (_, i) =>
    column(at(first, start + i, a), at(second, start + i, b)));
}

function compareTokens(first: Compound, second: Compound,
  a: readonly string[], b: readonly string[]) {
  const group = groups.find(group => group.includes(first.slug) && group.includes(second.slug));
  if (!group) return;
  const offsetA = offsets[first.slug], offsetB = offsets[second.slug];
  // Never invent a corrected coordinate mapping if a filed length has changed.
  if ((offsetA || offsetB) && (!offsetA || !offsetB || a.length !== offsetA.length || b.length !== offsetB.length)) return;
  const anchored = !!offsetA && !!offsetB;
  const columns = anchored ? coordinateColumns(a, b, offsetA.start, offsetB.start) : alignedColumns(a, b);
  return summarize(columns, anchored ? (group.includes("hgh") ? "hgh_window" : group.includes("parathyroid-hormone") ? "pth_window" : "igf_domain") : "global");
}


// These four source-reviewed neurotrophins share three mapped disulfides.
// Compare between their six ordered cysteines, rather than allowing a global
// scoring tie to align a structurally corresponding cysteine to another residue.
const neurotrophinGroup = ["bdnf", "ngf", "nt-3", "nt-4"];
type ResolvedArchitecture = NonNullable<ReturnType<typeof architectureFor>>;
function neurotrophinAnchors(a: ResolvedArchitecture) {
  if (a.cohort !== "neurotrophic" || a.tracks.length !== 1) return;
  const residues = a.tracks[0].residues;
  const anchors = residues.flatMap((token, index) => token === "C" ? [index + 1] : []);
  if (anchors.length !== 6) return;
  const bonds = a.features.filter(feature => feature.kind === "bond");
  if (bonds.length !== 3 || bonds.some(bond => bond.from[0] !== 0 || bond.to[0] !== 0)) return;
  const ordinalPairs = bonds.map(bond => [anchors.indexOf(bond.from[1]), anchors.indexOf(bond.to[1])].sort((x,y) => x-y).join("-")).sort();
  if (ordinalPairs.join(",") !== "0-3,1-4,2-5") return;
  return anchors;
}
function compareNeurotrophinCystines(a: ResolvedArchitecture, b: ResolvedArchitecture) {
  const anchorsA = neurotrophinAnchors(a), anchorsB = neurotrophinAnchors(b);
  if (!anchorsA || !anchorsB) return;
  const residuesA = a.tracks[0].residues, residuesB = b.tracks[0].residues;
  const columns: Column[] = [];
  let previousA = 0, previousB = 0;
  for (let i = 0; i <= anchorsA.length; i++) {
    const endA = anchorsA[i] ?? residuesA.length + 1;
    const endB = anchorsB[i] ?? residuesB.length + 1;
    for (const c of alignedColumns(residuesA.slice(previousA, endA - 1), residuesB.slice(previousB, endB - 1))) {
      columns.push(column(c.first ? {...c.first, position: c.first.position + previousA} : undefined,
        c.second ? {...c.second, position: c.second.position + previousB} : undefined));
    }
    if (i < anchorsA.length) columns.push(column({position: endA, token: "C"}, {position: endB, token: "C"}));
    previousA = endA;
    previousB = endB;
  }
  return summarize(columns, "neurotrophin_cystines");
}

function summarize(columns: Column[], method: "hgh_window" | "igf_domain" | "pth_window" | "neurotrophin_cystines" | "global" | "insulin_chains") {
  const counts: Record<Kind, number> = { match: 0, different: 0, first_only: 0, second_only: 0 };
  const differences: Difference[] = [];
  let previous: Column | undefined;
  for (const c of columns) {
    counts[c.kind]++;
    if (c.kind !== "match") {
      // Collapse consecutive one-sided stretches, but keep each changed token explicit.
      const tail = differences.at(-1);
      if (c.kind !== "different" && previous?.kind === c.kind && tail?.kind === c.kind &&
          (previous.first?.chain ?? previous.second?.chain) === (c.first?.chain ?? c.second?.chain)) {
        if (c.first) tail.first.push(c.first);
        if (c.second) tail.second.push(c.second);
      } else {
        differences.push({ kind: c.kind, first: c.first ? [c.first] : [], second: c.second ? [c.second] : [] });
      }
    }
    previous = c;
  }
  return { method, columns, counts, differences };
}

// Insulin analogs share mature chain coordinates, not a concatenated chain.
// Keep the A/B boundary explicit and place the glargine extension at B31–32.
function compareInsulin(first: Compound, second: Compound,
  a: NonNullable<ReturnType<typeof architectureFor>>["tracks"],
  b: NonNullable<ReturnType<typeof architectureFor>>["tracks"]) {
  if (!insulinGroup.includes(first.slug) || !insulinGroup.includes(second.slug)) return;
  const valid = (slug: string, tracks: typeof a) => tracks.length === 2 &&
    tracks[0].name === "Chain A" && tracks[0].residues.length === 21 &&
    tracks[1].name === "Chain B" && tracks[1].residues.length === (slug === "insulin-glargine" ? 32 : ["insulin-detemir", "insulin-degludec"].includes(slug) ? 29 : 30);
  if (!valid(first.slug, a) || !valid(second.slug, b)) return;
  const columns = a.flatMap((track, i) => coordinateColumns(track.residues, b[i].residues, 1, 1)
    .map(c => column(c.first ? { ...c.first, chain: track.name } : undefined,
      c.second ? { ...c.second, chain: track.name } : undefined)));
  return summarize(columns, "insulin_chains");
}

export function comparativeArchitecture(first: Compound, second: Compound) {
  if (!isReviewedPair(first, second)) return;
  const a = architectureFor(first), b = architectureFor(second);
  if (!a || !b) return;
  const alignment = neurotrophinGroup.includes(first.slug) && neurotrophinGroup.includes(second.slug)
    ? compareNeurotrophinCystines(a, b)
    : a.tracks.length === 1 && b.tracks.length === 1
    ? compareTokens(first, second, a.tracks[0].residues, b.tracks[0].residues)
    : compareInsulin(first, second, a.tracks, b.tracks);
  return { first: a, second: b, alignment };
}

/** Atlas links use the existing indexed subset; no additional pair becomes indexable. */
export function atlasComparisonPairs() {
  return indexableComparisonPairs().filter(({ first, second }) => !!comparativeArchitecture(first, second));
}

/** Relationship links are directed views of existing indexed comparisons, not inferred homology. */
export function atlasRelatedComparisons(pairs = atlasComparisonPairs()) {
  const related = new Map<string, { name: string; slug: string; pair: string; aligned: boolean }[]>();
  for (const { first, second, slugs } of pairs) {
    const comparison = comparativeArchitecture(first, second);
    if (!comparison) continue;
    for (const [record, other] of [[first, second], [second, first]]) {
      const links = related.get(record.slug) ?? [];
      links.push({ name: other.name, slug: other.slug, pair: slugs, aligned: !!comparison.alignment });
      related.set(record.slug, links);
    }
  }
  for (const links of related.values()) links.sort((a, b) => Number(b.aligned) - Number(a.aligned) || a.name.localeCompare(b.name, "en"));
  return related;
}
