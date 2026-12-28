import { citedClaims, type Compound } from "./compound";
import { molecularData } from "./molecular-data";

type Position = readonly [chain: number, residue: number];
type Feature =
  | { kind: "bond"; from: Position; to: Position; label: string; claimId: string }
  | { kind: "marker"; at: Position; residue: string; label: string; claimId: string }
  | { kind: "note"; label: string; claimId: string };

type Architecture = {
  sequenceClaimId: string;
  massClaimId?: string;
  numbering: string;
  features: readonly Feature[];
};

const bond = (from: Position, to: Position, label: string, claimId: string): Feature =>
  ({ kind: "bond", from, to, label, claimId });
const marker = (at: Position, residue: string, label: string, claimId: string): Feature =>
  ({ kind: "marker", at, residue, label, claimId });
const note = (label: string, claimId: string): Feature => ({ kind: "note", label, claimId });

// Positions are one-based within each displayed mature chain; chain indices are zero-based.
// Only annotate features supported by a filed claim. No inferred folding or coordination geometry.
export const architecturePilot: Readonly<Record<string, Architecture>> = {
  hgh: {
    sequenceClaimId: "hgh-mature-sequence", massClaimId: "hgh-mass",
    numbering: "Mature chain positions 1–191; precursor positions 27–217.",
    features: [
      bond([0, 53], [0, 165], "Disulfide · Cys53–Cys165", "hgh-disulfide"),
      bond([0, 182], [0, 189], "Disulfide · Cys182–Cys189", "hgh-disulfide"),
    ],
  },
  "igf-1": {
    sequenceClaimId: "igf1-mature-sequence", massClaimId: "igf1-mass",
    numbering: "Mature wild-type IGF-1 chain positions 1–70.",
    features: [
      bond([0, 6], [0, 48], "Disulfide · Cys6–Cys48", "igf1-disulfide"),
      bond([0, 18], [0, 61], "Disulfide · Cys18–Cys61", "igf1-disulfide"),
      bond([0, 47], [0, 52], "Disulfide · Cys47–Cys52", "igf1-disulfide"),
    ],
  },
  insulin: {
    sequenceClaimId: "insulin-uniprot", massClaimId: "insulin-mass",
    numbering: "Mature human insulin; positions restart on each chain.",
    features: [
      bond([0, 6], [0, 11], "Disulfide · A6–A11", "insulin-uniprot"),
      bond([0, 7], [1, 7], "Disulfide · A7–B7", "insulin-uniprot"),
      bond([0, 20], [1, 19], "Disulfide · A20–B19", "insulin-uniprot"),
    ],
  },
  oxytocin: {
    sequenceClaimId: "oxytocin-architecture", massClaimId: "oxytocin-architecture",
    numbering: "Mature nonapeptide positions 1–9.",
    features: [
      bond([0, 1], [0, 6], "Disulfide · Cys1–Cys6", "oxytocin-architecture"),
      marker([0, 9], "G", "C-terminal amide · Gly9", "oxytocin-architecture"),
    ],
  },
  semaglutide: {
    sequenceClaimId: "semaglutide-identity", massClaimId: "semaglutide-mass",
    numbering: "Chain positions 1–31; Lys20 corresponds to GLP-1 position 26.",
    features: [
      marker([0, 2], "Aib", "Aib · position 2", "semaglutide-identity"),
      marker([0, 20], "K", "C18 fatty diacid linker · Lys20", "semaglutide-identity"),
    ],
  },
  tirzepatide: {
    sequenceClaimId: "tirzepatide-identity", massClaimId: "tirzepatide-mass",
    numbering: "Chain positions 1–39.",
    features: [
      marker([0, 2], "Aib", "Aib · position 2", "tirzepatide-mass"),
      marker([0, 13], "Aib", "Aib · position 13", "tirzepatide-mass"),
      marker([0, 20], "K", "C20 fatty diacid linker · Lys20", "tirzepatide-identity"),
      marker([0, 39], "S", "C-terminal amide · Ser39", "tirzepatide-identity"),
    ],
  },
  "bpc-157": {
    sequenceClaimId: "bpc-157-pubchem", massClaimId: "bpc-157-pubchem",
    numbering: "Registry backbone positions 1–15.",
    features: [note("Filed linear backbone", "bpc-157-pubchem")],
  },
  "ghk-cu": {
    sequenceClaimId: "ghk-cu-identity",
    numbering: "Ligand backbone positions 1–3; copper is not a residue.",
    features: [note("Copper(II) complex with glycyl-histidyl-lysine; coordination geometry is not depicted.", "ghk-cu-identity")],
  },
};

// Fail closed if a feature loses its cited claim or no longer matches the sequence.
export function architectureFor(compound: Compound) {
  const spec = architecturePilot[compound.slug];
  if (!spec) return;
  const molecular = molecularData(compound);
  const tracks = molecular.chains.length
    ? molecular.chains.map(({ name, sequence }) => ({ name, residues: [...sequence] }))
    : molecular.tokens ? [{ name: "Sequence", residues: molecular.tokens }] : [];
  const claims = citedClaims(compound).filter(c => c.tier === "reference" && !c.placeholder && c.url);
  const source = (id: string) => claims.find(c => c.id === id);
  const sequenceClaim = source(spec.sequenceClaimId);
  const massClaim = spec.massClaimId ? source(spec.massClaimId) : undefined;
  const residue = ([chain, position]: Position) => tracks[chain]?.residues[position - 1];
  if (!tracks.length || !sequenceClaim || !molecular.sequenceSource ||
      tracks.reduce((sum, track) => sum + track.residues.length, 0) !== molecular.count ||
      (spec.massClaimId && (!massClaim || molecular.weight === undefined ||
        molecular.weightSource?.url !== (massClaim.locator?.url ?? massClaim.url)))) return;
  for (const feature of spec.features) {
    if (!source(feature.claimId)) return;
    if (feature.kind === "bond" && (residue(feature.from) !== "C" || residue(feature.to) !== "C")) return;
    if (feature.kind === "marker" && residue(feature.at) !== feature.residue) return;
  }
  return { ...spec, tracks, molecular, sequenceClaim, massClaim };
}
