import { citedClaims, type Compound } from "./compound";
import { molecularData } from "./molecular-data";
import { backboneReviews, matchBackboneReview } from "./backbone-reviews";
import { structuralEvidenceFor } from "./structural-provenance";

type Position = readonly [chain: number, residue: number];
type Feature =
  | { kind: "bond"; from: Position; to: Position; label: string; claimId: string }
  | { kind: "ring"; from: Position; to: Position; label: string; claimId: string; closure?: "backbone" }
  | { kind: "marker"; at: Position; residue: string; label: string; claimId: string }
  | { kind: "conjugate"; at: Position; residue: "D-Cys"; attached: "L-Cys"; label: string; claimId: string }
  | { kind: "note"; label: string; claimId: string };

type Architecture = {
  sequenceClaimId: string;
  massClaimId?: string;
  numbering: string;
  features: readonly Feature[];
};

const bond = (from: Position, to: Position, label: string, claimId: string): Feature =>
  ({ kind: "bond", from, to, label, claimId });
const ring = (from: Position, to: Position, label: string, claimId: string): Feature =>
  ({ kind: "ring", from, to, label, claimId });
const backboneRing = (from: Position, to: Position, label: string, claimId: string): Feature =>
  ({ kind: "ring", from, to, label, claimId, closure: "backbone" });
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

// Second cohort: existing checked sequence and structural claims, without new identity assertions.
// Keep the original pilot distinct for the research analytics baseline.
export const architectureExpansion: Readonly<Record<string, Architecture>> = {
  liraglutide: {
    sequenceClaimId: "liraglutide-identity",
    numbering: "Chain positions 1–31; Lys20 corresponds to GLP-1 position 26.",
    features: [marker([0, 20], "K", "Palmitoyl group via glutamic acid linker · Lys20", "liraglutide-identity")],
  },
  retatrutide: {
    sequenceClaimId: "retatrutide-identity",
    numbering: "Filed backbone positions 1–39.",
    features: [
      marker([0, 2], "Aib", "Aib · position 2", "retatrutide-identity"),
      marker([0, 13], "αMeLeu", "α-methylleucine · position 13", "retatrutide-identity"),
      marker([0, 17], "K", "Fatty diacid linker · Lys17 (second adjacent lysine)", "retatrutide-identity"),
      marker([0, 20], "Aib", "Aib · position 20", "retatrutide-identity"),
      marker([0, 39], "S", "C-terminal amide · Ser39", "retatrutide-identity"),
    ],
  },
  mazdutide: {
    sequenceClaimId: "mazdutide-identity",
    numbering: "Filed backbone positions 1–34.",
    features: [
      marker([0, 2], "Aib", "Aib · position 2", "mazdutide-identity"),
      marker([0, 20], "K", "Lipid linker · Lys20", "mazdutide-identity"),
      marker([0, 34], "G", "C-terminal amide · Gly34", "mazdutide-identity"),
    ],
  },
  survodutide: {
    sequenceClaimId: "survodutide-identity",
    numbering: "Filed backbone positions 1–29.",
    features: [
      marker([0, 2], "Ac4c", "Ac4c · position 2", "survodutide-identity"),
      marker([0, 24], "K", "Lipid linker · Lys24", "survodutide-identity"),
      marker([0, 29], "A", "C-terminal amide · Ala29", "survodutide-identity"),
    ],
  },
  cagrilintide: {
    sequenceClaimId: "cagrilintide-identity",
    numbering: "Filed backbone positions 1–37.",
    features: [
      bond([0, 2], [0, 7], "Disulfide · Cys2–Cys7", "cagrilintide-identity"),
      marker([0, 37], "P", "C-terminal amide · Pro37", "cagrilintide-identity"),
    ],
  },
  sermorelin: {
    sequenceClaimId: "sermorelin-sequence", massClaimId: "sermorelin-pubchem",
    numbering: "Growth hormone-releasing factor fragment positions 1–29.",
    features: [marker([0, 29], "R", "C-terminal amide · Arg29", "sermorelin-sequence")],
  },
  tesamorelin: {
    sequenceClaimId: "tesamorelin-sequence",
    numbering: "Filed backbone positions 1–44.",
    features: [
      marker([0, 1], "Y", "N-terminal (3E)-hexenoyl group · Tyr1", "tesamorelin-sequence"),
      marker([0, 44], "L", "C-terminal amide · Leu44", "tesamorelin-sequence"),
    ],
  },
  "cjc-1295": {
    sequenceClaimId: "cjc-1295-sequence", massClaimId: "cjc-1295-pubchem",
    numbering: "Filed 30-residue form carrying the maleimidopropionyl group.",
    features: [
      marker([0, 2], "D-Ala", "D-alanine · position 2", "cjc-1295-sequence"),
      marker([0, 30], "K", "Maleimidopropionyl group · Lys30 side chain", "cjc-1295-sequence"),
    ],
  },
  "aod-9604": {
    sequenceClaimId: "aod-9604-sequence", massClaimId: "aod-9604-pubchem",
    numbering: "Registry backbone positions 1–16; starts with Tyr.",
    features: [bond([0, 7], [0, 14], "Disulfide · Cys7–Cys14", "aod-9604-sequence")],
  },
  "hgh-fragment-176-191": {
    sequenceClaimId: "hgh-fragment-176-191-sequence", massClaimId: "hgh-fragment-176-191-pubchem",
    numbering: "Fragment positions 1–16; corresponds to mature HGH positions 176–191.",
    features: [bond([0, 7], [0, 14], "Disulfide · fragment Cys7–Cys14 (mature HGH Cys182–Cys189)", "hgh-fragment-176-191-sequence")],
  },
  afamelanotide: {
    sequenceClaimId: "afamelanotide-sequence", massClaimId: "afamelanotide-pubchem",
    numbering: "Registry backbone positions 1–13.",
    features: [
      marker([0, 4], "Nle", "Norleucine · position 4", "afamelanotide-sequence"),
      marker([0, 7], "D-Phe", "D-phenylalanine · position 7", "afamelanotide-sequence"),
    ],
  },
  setmelanotide: {
    sequenceClaimId: "setmelanotide-sequence", massClaimId: "setmelanotide-pubchem",
    numbering: "Registry backbone positions 1–8.",
    features: [
      bond([0, 2], [0, 8], "Disulfide · Cys2–Cys8", "setmelanotide-sequence"),
      marker([0, 3], "D-Ala", "D-alanine · position 3", "setmelanotide-sequence"),
      marker([0, 5], "D-Phe", "D-phenylalanine · position 5", "setmelanotide-sequence"),
    ],
  },
  bremelanotide: {
    sequenceClaimId: "bremelanotide-sequence", massClaimId: "bremelanotide-pubchem",
    numbering: "Registry backbone positions 1–7.",
    features: [
      ring([0, 2], [0, 7], "Lactam ring · Asp2–Lys7", "bremelanotide-sequence"),
      marker([0, 7], "K", "Free C-terminal carboxyl group · Lys7", "bremelanotide-sequence"),
    ],
  },
  "melanotan-ii": {
    sequenceClaimId: "melanotan-ii-pubchem", massClaimId: "melanotan-ii-pubchem",
    numbering: "Registry backbone positions 1–7; cyclic segment shown as filed.",
    features: [
      ring([0, 2], [0, 7], "Cyclic segment · Asp2–Lys7", "melanotan-ii-pubchem"),
      marker([0, 7], "K", "C-terminal amide · Lys7", "melanotan-ii-pubchem"),
    ],
  },
  "igf-1-lr3": {
    sequenceClaimId: "lr3-chain-a",
    numbering: "Deposited PDB 3LRI chain A positions 1–83, not a generic product sequence.",
    features: [
      bond([0, 19], [0, 61], "Disulfide · Cys19–Cys61", "lr3-chain-a"),
      bond([0, 31], [0, 74], "Disulfide · Cys31–Cys74", "lr3-chain-a"),
      bond([0, 60], [0, 65], "Disulfide · Cys60–Cys65", "lr3-chain-a"),
      marker([0, 16], "R", "Arg16 replaces Glu at aligned domain position 3", "lr3-variant"),
      marker([0, 52], "C", "Cys52 replaces Pro at aligned domain position 39", "lr3-variant"),
      note("The deposited chain has a 13-residue N-terminal extension.", "lr3-variant"),
    ],
  },
  "igf-1-des": {
    sequenceClaimId: "igf-1-des-sequence",
    numbering: "Des(1–3) chain positions 1–67.",
    features: [
      bond([0, 3], [0, 45], "Disulfide · Cys3–Cys45", "igf-1-des-sequence"),
      bond([0, 15], [0, 58], "Disulfide · Cys15–Cys58", "igf-1-des-sequence"),
      bond([0, 44], [0, 49], "Disulfide · Cys44–Cys49", "igf-1-des-sequence"),
    ],
  },
};

// Third cohort: only already-filed checked structural references. For insulin
// analogs the mature human chains are the baseline; only cited substitutions
// and additions are annotated, not extrapolated disulfide topology.
export const architectureCoverage: Readonly<Record<string, Architecture>> = {
  "insulin-lispro": {
    sequenceClaimId: "insulin-lispro-identity",
    numbering: "Mature human insulin chains with the filed B28/B29 exchange; positions restart on each chain.",
    features: [
      marker([1, 28], "K", "Lys · B28", "insulin-lispro-identity"),
      marker([1, 29], "P", "Pro · B29", "insulin-lispro-identity"),
    ],
  },
  "insulin-aspart": {
    sequenceClaimId: "aspart-b28", massClaimId: "insulin-aspart-mass",
    numbering: "Mature human insulin chains with the filed B28 substitution; positions restart on each chain.",
    features: [marker([1, 28], "D", "Asp · B28", "aspart-b28")],
  },
  "insulin-glargine": {
    sequenceClaimId: "glargine-chain",
    numbering: "Mature human insulin chains with the filed A21 substitution and B-chain extension.",
    features: [
      marker([0, 21], "G", "Gly · A21", "glargine-chain"),
      marker([1, 31], "R", "Arg · B31", "glargine-chain"),
      marker([1, 32], "R", "Arg · B32", "glargine-chain"),
    ],
  },
  ipamorelin: {
    sequenceClaimId: "ipamorelin-pubchem", massClaimId: "ipamorelin-pubchem",
    numbering: "Filed five-residue backbone.",
    features: [
      marker([0, 1], "Aib", "Aib · position 1", "ipamorelin-pubchem"),
      marker([0, 3], "D-2-Nal", "D-2-naphthylalanine · position 3", "ipamorelin-pubchem"),
      marker([0, 4], "D-Phe", "D-phenylalanine · position 4", "ipamorelin-pubchem"),
      marker([0, 5], "K", "C-terminal amide · Lys5", "ipamorelin-pubchem"),
    ],
  },
  "ghrp-2": {
    sequenceClaimId: "ghrp-2-pubchem", massClaimId: "ghrp-2-pubchem",
    numbering: "Filed six-residue backbone.",
    features: [
      marker([0, 1], "D-Ala", "D-alanine · position 1", "ghrp-2-pubchem"),
      marker([0, 2], "D-2-Nal", "D-2-naphthylalanine · position 2", "ghrp-2-pubchem"),
      marker([0, 5], "D-Phe", "D-phenylalanine · position 5", "ghrp-2-pubchem"),
      marker([0, 6], "K", "C-terminal amide · Lys6", "ghrp-2-pubchem"),
    ],
  },
  "ghrp-6": {
    sequenceClaimId: "ghrp-6-sequence", massClaimId: "ghrp-6-pubchem",
    numbering: "Filed six-residue backbone.",
    features: [
      marker([0, 2], "D-Trp", "D-tryptophan · position 2", "ghrp-6-sequence"),
      marker([0, 5], "D-Phe", "D-phenylalanine · position 5", "ghrp-6-sequence"),
      marker([0, 6], "K", "C-terminal amide · Lys6", "ghrp-6-sequence"),
    ],
  },
  hexarelin: {
    sequenceClaimId: "hexarelin-pubchem", massClaimId: "hexarelin-pubchem",
    numbering: "Filed six-residue backbone.",
    features: [
      marker([0, 2], "D-2-methyl-Trp", "D-2-methyltryptophan · position 2", "hexarelin-pubchem"),
      marker([0, 5], "D-Phe", "D-phenylalanine · position 5", "hexarelin-pubchem"),
      marker([0, 6], "K", "C-terminal amide · Lys6", "hexarelin-pubchem"),
    ],
  },
  "kisspeptin-10": {
    sequenceClaimId: "kisspeptin-10-sequence", massClaimId: "kisspeptin-10-pubchem",
    numbering: "Filed ten-residue fragment backbone.",
    features: [marker([0, 10], "F", "C-terminal amide · Phe10", "kisspeptin-10-sequence")],
  },
};

// Fourth cohort: new molecule-specific source passages, not merely existing mass entries.
export const architectureProvenance: Readonly<Record<string, Architecture>> = {
  "insulin-glulisine": {
    sequenceClaimId: "glulisine-backbone", massClaimId: "insulin-glulisine-pubchem",
    numbering: "Mature human insulin chains with B3 and B29 substitutions.",
    features: [
      marker([1, 3], "K", "Lys · B3", "glulisine-backbone"),
      marker([1, 29], "E", "Glu · B29", "glulisine-backbone"),
    ],
  },
  "insulin-detemir": {
    sequenceClaimId: "detemir-backbone", massClaimId: "insulin-detemir-pubchem",
    numbering: "Mature chains A1–A21 and B1–B29; B30 is absent.",
    features: [
      marker([1, 29], "K", "C14 fatty acid · Lys B29", "detemir-backbone"),
      note("Thr B30 omitted.", "detemir-backbone"),
    ],
  },
  "insulin-degludec": {
    sequenceClaimId: "degludec-backbone", massClaimId: "insulin-degludec-pubchem",
    numbering: "Mature chains A1–A21 and B1–B29; B30 is absent.",
    features: [
      marker([1, 29], "K", "C16 diacid via γ-Glu · Lys B29", "degludec-backbone"),
      note("Thr B30 omitted.", "degludec-backbone"),
    ],
  },
  leuprolide: {
    sequenceClaimId: "leuprolide-backbone", massClaimId: "leuprolide-identity",
    numbering: "Free-peptide positions 1–9; acetate excluded.",
    features: [
      marker([0, 1], "pGlu", "Pyroglutamate · position 1", "leuprolide-backbone"),
      marker([0, 6], "D-Leu", "D-leucine · position 6", "leuprolide-backbone"),
      marker([0, 9], "P", "N-ethyl prolinamide · Pro9", "leuprolide-backbone"),
    ],
  },
  triptorelin: {
    sequenceClaimId: "triptorelin-backbone", massClaimId: "triptorelin-pubchem",
    numbering: "Free-peptide positions 1–10; pamoate excluded.",
    features: [
      marker([0, 1], "pGlu", "Pyroglutamate · position 1", "triptorelin-backbone"),
      marker([0, 6], "D-Trp", "D-tryptophan · position 6", "triptorelin-backbone"),
      marker([0, 10], "G", "C-terminal amide · Gly10", "triptorelin-backbone"),
    ],
  },
  octreotide: {
    sequenceClaimId: "octreotide-backbone", massClaimId: "octreotide-backbone",
    numbering: "Free-peptide positions 1–8; threoninol counted as the terminal residue.",
    features: [
      bond([0, 2], [0, 7], "Disulfide · Cys2–Cys7", "octreotide-backbone"),
      marker([0, 1], "D-Phe", "D-phenylalanine · position 1", "octreotide-backbone"),
      marker([0, 4], "D-Trp", "D-tryptophan · position 4", "octreotide-backbone"),
      marker([0, 8], "Thr-ol", "Threoninol · position 8", "octreotide-backbone"),
    ],
  },
  lanreotide: {
    sequenceClaimId: "lanreotide-backbone", massClaimId: "lanreotide-pubchem",
    numbering: "Free-peptide positions 1–8; acetate excluded.",
    features: [
      bond([0, 2], [0, 7], "Disulfide · Cys2–Cys7", "lanreotide-backbone"),
      marker([0, 1], "D-2-Nal", "D-2-naphthylalanine · position 1", "lanreotide-backbone"),
      marker([0, 4], "D-Trp", "D-tryptophan · position 4", "lanreotide-backbone"),
      marker([0, 8], "T", "C-terminal amide · Thr8", "lanreotide-backbone"),
    ],
  },
};

// Fifth cohort: advanced chemistry, fully reviewed against molecule-specific passages.
export const architectureChemistry: Readonly<Record<string, Architecture>> = {
  goserelin: {
    sequenceClaimId: "goserelin-backbone", massClaimId: "goserelin-pubchem",
    numbering: "Free peptide positions 1–10; terminal azaglycine counted as a backbone unit.",
    features: [
      marker([0, 1], "pGlu", "Pyroglutamate · position 1", "goserelin-backbone"),
      marker([0, 6], "D-Ser(tBu)", "O-tert-butyl-D-serine · position 6", "goserelin-backbone"),
      marker([0, 10], "AzaGly", "Azaglycinamide · terminal unit 10", "goserelin-backbone"),
    ],
  },
  histrelin: {
    sequenceClaimId: "histrelin-backbone", massClaimId: "histrelin-pubchem",
    numbering: "Free-peptide positions 1–9; acetate excluded.",
    features: [
      marker([0, 1], "pGlu", "Pyroglutamate · position 1", "histrelin-backbone"),
      marker([0, 6], "D-His(Bn)", "N-benzyl-D-histidine · position 6", "histrelin-backbone"),
      marker([0, 9], "P", "N-ethyl prolinamide · Pro9", "histrelin-backbone"),
    ],
  },
  nafarelin: {
    sequenceClaimId: "nafarelin-backbone", massClaimId: "nafarelin-pubchem",
    numbering: "Free-peptide positions 1–10; acetate and hydrate excluded.",
    features: [
      marker([0, 1], "pGlu", "Pyroglutamate · position 1", "nafarelin-backbone"),
      marker([0, 6], "D-2-Nal", "D-2-naphthylalanine · position 6", "nafarelin-backbone"),
      marker([0, 10], "G", "C-terminal amide · Gly10", "nafarelin-backbone"),
    ],
  },
  cetrorelix: {
    sequenceClaimId: "cetrorelix-backbone", massClaimId: "cetrorelix-pubchem",
    numbering: "Free-peptide positions 1–10; N-acetyl group is not a residue.",
    features: [
      marker([0, 1], "D-2-Nal", "N-acetyl-D-2-naphthylalanine · position 1", "cetrorelix-backbone"),
      marker([0, 2], "D-4-Cl-Phe", "D-4-chlorophenylalanine · position 2", "cetrorelix-backbone"),
      marker([0, 3], "D-3-Pal", "D-3-pyridylalanine · position 3", "cetrorelix-backbone"),
      marker([0, 6], "D-Cit", "D-citrulline · position 6", "cetrorelix-backbone"),
      marker([0, 10], "D-Ala", "D-alaninamide · position 10", "cetrorelix-backbone"),
    ],
  },
  ganirelix: {
    sequenceClaimId: "ganirelix-backbone", massClaimId: "ganirelix-pubchem",
    numbering: "Free-peptide positions 1–10; N-acetyl group is not a residue.",
    features: [
      marker([0, 1], "D-2-Nal", "N-acetyl-D-2-naphthylalanine · position 1", "ganirelix-backbone"),
      marker([0, 2], "D-4-Cl-Phe", "D-4-chlorophenylalanine · position 2", "ganirelix-backbone"),
      marker([0, 3], "D-3-Pal", "D-3-pyridylalanine · position 3", "ganirelix-backbone"),
      marker([0, 6], "D-hArg(Et2)", "N9,N10-diethyl-D-homoarginine · position 6", "ganirelix-backbone"),
      marker([0, 8], "hArg(Et2)", "N9,N10-diethyl-L-homoarginine · position 8", "ganirelix-backbone"),
      marker([0, 10], "D-Ala", "D-alaninamide · position 10", "ganirelix-backbone"),
    ],
  },
  pasireotide: {
    sequenceClaimId: "pasireotide-backbone", massClaimId: "pasireotide-pubchem",
    numbering: "Six circular backbone positions, starting at modified hydroxyproline; no free N- or C-terminus.",
    features: [
      backboneRing([0, 1], [0, 6], "Head-to-tail peptide ring · positions 6–1", "pasireotide-backbone"),
      marker([0, 1], "Hyp(AEC)", "(4R)-hydroxyproline with aminoethyl carbamate · position 1", "pasireotide-backbone"),
      marker([0, 2], "Phg", "L-phenylglycine · position 2", "pasireotide-backbone"),
      marker([0, 3], "D-Trp", "D-tryptophan · position 3", "pasireotide-backbone"),
      marker([0, 5], "Tyr(Bn)", "O-benzyl-L-tyrosine · position 5", "pasireotide-backbone"),
    ],
  },
};

// Sixth cohort: registry-defined named peptides, with molecule-specific terminal chemistry.
function namedPeptide(slug: string, count: number, acetylated = false): Architecture {
  const claimId = slug + "-backbone";
  return {
    sequenceClaimId: claimId, massClaimId: slug + "-pubchem",
    numbering: `Registry-defined peptide positions 1–${count}; counterions excluded.`,
    features: acetylated ? [
      marker([0, 1], "S", "Covalent N-terminal acetyl group · Ser1", claimId),
      note("Free C-terminal carboxyl group; acetate counterion excluded", claimId),
    ] : [
      note("Unblocked N-terminus and free C-terminal carboxyl group", claimId),
    ],
  };
}
export const architectureNamed: Readonly<Record<string, Architecture>> = {
  "thymosin-alpha-1": namedPeptide("thymosin-alpha-1", 28, true),
  "ll-37": namedPeptide("ll-37", 37),
  "mots-c": namedPeptide("mots-c", 16),
  "selank": namedPeptide("selank", 7),
  "semax": namedPeptide("semax", 7),
  "epitalon": namedPeptide("epitalon", 4),
  "dsip": namedPeptide("dsip", 9),
};

// Seventh cohort: reviewed therapeutic structures, including separate attached cysteine.
export const architectureTherapeutic: Readonly<Record<string, Architecture>> = {
  abaloparatide: {
    sequenceClaimId: "abaloparatide-backbone", massClaimId: "abaloparatide-pubchem",
    numbering: "Peptide positions 1–34; formulation components and counterions excluded.",
    features: [
      marker([0, 29], "Aib", "α-aminoisobutyric acid · position 29", "abaloparatide-backbone"),
      marker([0, 34], "A", "C-terminal alaninamide · Ala34", "abaloparatide-backbone"),
    ],
  },
  cosyntropin: {
    sequenceClaimId: "cosyntropin-backbone", massClaimId: "cosyntropin-backbone",
    numbering: "Peptide positions 1–24; formulation components and counterions excluded.",
    features: [
      note("Cortrosyn label-defined ACTH(1–24); registry stereochemistry conflicts with the product label", "cosyntropin-backbone"),
    ],
  },
  desmopressin: {
    sequenceClaimId: "desmopressin-backbone", massClaimId: "desmopressin-pubchem",
    numbering: "Nine backbone positions, including the deamino-Cys terminal unit at position 1; acetate excluded.",
    features: [
      bond([0, 1], [0, 6], "Disulfide · 3-mercaptopropionic acid (position 1)–Cys6", "desmopressin-backbone"),
      marker([0, 1], "deamino-Cys", "3-mercaptopropionic acid (deamino-Cys) · position 1", "desmopressin-backbone"),
      marker([0, 8], "D-Arg", "D-arginine · position 8", "desmopressin-backbone"),
      marker([0, 9], "G", "C-terminal glycinamide · Gly9", "desmopressin-backbone"),
    ],
  },
  etelcalcetide: {
    sequenceClaimId: "etelcalcetide-backbone", massClaimId: "etelcalcetide-pubchem",
    numbering: "Seven D-peptide backbone positions; the attached L-cysteine is drawn separately and included in the conjugate mass.",
    features: [
      { kind: "conjugate", at: [0, 1], residue: "D-Cys", attached: "L-Cys", label: "External L-cysteine linked by disulfide to D-Cys1; not an eighth backbone residue", claimId: "etelcalcetide-backbone" },
      marker([0, 1], "D-Cys", "N-acetylated D-cysteine · position 1", "etelcalcetide-backbone"),
      marker([0, 7], "D-Arg", "C-terminal D-argininamide · position 7", "etelcalcetide-backbone"),
      note("All seven backbone positions are D-amino acids; mass includes the linked L-cysteine", "etelcalcetide-backbone"),
    ],
  },
  exenatide: {
    sequenceClaimId: "exenatide-backbone", massClaimId: "exenatide-pubchem",
    numbering: "Peptide positions 1–39; formulation components and counterions excluded.",
    features: [
      marker([0, 39], "S", "C-terminal serinamide · Ser39", "exenatide-backbone"),
    ],
  },
  glucagon: {
    sequenceClaimId: "glucagon-backbone", massClaimId: "glucagon-pubchem",
    numbering: "Peptide positions 1–29; formulation components and counterions excluded.",
    features: [
      note("Unblocked amino and free carboxyl termini", "glucagon-backbone"),
    ],
  },
  linaclotide: {
    sequenceClaimId: "linaclotide-backbone", massClaimId: "linaclotide-pubchem",
    numbering: "Peptide positions 1–14; formulation components and counterions excluded.",
    features: [
      bond([0, 1], [0, 6], "Disulfide · Cys1–Cys6", "linaclotide-backbone"),
      bond([0, 2], [0, 10], "Disulfide · Cys2–Cys10", "linaclotide-backbone"),
      bond([0, 5], [0, 13], "Disulfide · Cys5–Cys13", "linaclotide-backbone"),
    ],
  },
  lixisenatide: {
    sequenceClaimId: "lixisenatide-backbone", massClaimId: "lixisenatide-pubchem",
    numbering: "Peptide positions 1–44; formulation components and counterions excluded.",
    features: [
      note("Six terminal lysines · positions 39–44", "lixisenatide-backbone"),
      marker([0, 44], "K", "C-terminal lysinamide · Lys44", "lixisenatide-backbone"),
    ],
  },
  plecanatide: {
    sequenceClaimId: "plecanatide-backbone", massClaimId: "plecanatide-pubchem",
    numbering: "Peptide positions 1–16; formulation components and counterions excluded.",
    features: [
      bond([0, 4], [0, 12], "Disulfide · Cys4–Cys12", "plecanatide-backbone"),
      bond([0, 7], [0, 15], "Disulfide · Cys7–Cys15", "plecanatide-backbone"),
    ],
  },
  teduglutide: {
    sequenceClaimId: "teduglutide-backbone", massClaimId: "teduglutide-pubchem",
    numbering: "Peptide positions 1–33; formulation components and counterions excluded.",
    features: [
      marker([0, 2], "G", "Glycine · position 2", "teduglutide-backbone"),
      note("Free amino and carboxyl termini", "teduglutide-backbone"),
    ],
  },
  teriparatide: {
    sequenceClaimId: "teriparatide-backbone", massClaimId: "teriparatide-pubchem",
    numbering: "Peptide positions 1–34; formulation components and counterions excluded.",
    features: [
      note("PTH(1–34) fragment; not the complete parent hormone", "teriparatide-backbone"),
    ],
  },
};

// Eighth cohort: canonical mature chains with independently filed sequence boundaries.
export const architectureMature: Readonly<Record<string, Architecture>> = {
  "egf": {
    sequenceClaimId: "egf-mature-backbone",
    numbering: "Mature chain positions 1–53; canonical precursor positions 971–1023.",
    features: [
      bond([0, 6], [0, 20], "Disulfide · Cys6–Cys20", "egf-mature-backbone"),
      bond([0, 14], [0, 31], "Disulfide · Cys14–Cys31", "egf-mature-backbone"),
      bond([0, 33], [0, 42], "Disulfide · Cys33–Cys42", "egf-mature-backbone"),
      note("Mature EGF contains three annotated intrachain disulfides; other EGF-like domains in the precursor are excluded.", "egf-mature-backbone"),
    ],
  },
  "leptin": {
    sequenceClaimId: "leptin-mature-backbone",
    numbering: "Mature chain positions 1–146; canonical precursor positions 22–167.",
    features: [
      bond([0, 96], [0, 146], "Disulfide · Cys96–Cys146", "leptin-mature-disulfide"),
      note("The deposited FASTA supports the mapped mature sequence. Modeled coordinate coverage may differ.", "leptin-mature-backbone"),
    ],
  },
  "parathyroid-hormone": {
    sequenceClaimId: "parathyroid-hormone-mature-backbone",
    numbering: "Mature chain positions 1–84; canonical precursor positions 32–115.",
    features: [
      note("Full mature PTH(1–84), not PTH(1–34) or a recombinant preparation.", "parathyroid-hormone-mature-backbone"),
    ],
  },
  "fgf21": {
    sequenceClaimId: "fgf21-mature-backbone",
    numbering: "Mature chain positions 1–181; canonical precursor positions 29–209.",
    features: [
      note("Full mature native chain; no covalent link annotation is filed here.", "fgf21-mature-backbone"),
    ],
  },
  "prolactin": {
    sequenceClaimId: "prolactin-mature-backbone",
    numbering: "Mature chain positions 1–199; canonical precursor positions 29–227.",
    features: [
      bond([0, 4], [0, 11], "Disulfide · Cys4–Cys11", "prolactin-mature-backbone"),
      bond([0, 58], [0, 174], "Disulfide · Cys58–Cys174", "prolactin-mature-backbone"),
      bond([0, 191], [0, 199], "Disulfide · Cys191–Cys199", "prolactin-mature-backbone"),
      note("Three annotated disulfides. Partial glycosylation and phosphorylation are reported in the entry; no single glycoform, occupancy, or mass is asserted.", "prolactin-mature-backbone"),
    ],
  },
};

// Ninth cohort: mature human neurotrophins; single chains, not biological dimers.
export const architectureNeurotrophic: Readonly<Record<string, Architecture>> = {
  "bdnf": {
    sequenceClaimId: "bdnf-mature-backbone",
    numbering: "Mature chain positions 1–119; canonical precursor positions 129–247.",
    features: [
      bond([0, 13], [0, 80], "Disulfide · Cys13–Cys80", "bdnf-mature-backbone"),
      bond([0, 58], [0, 109], "Disulfide · Cys58–Cys109", "bdnf-mature-backbone"),
      bond([0, 68], [0, 111], "Disulfide · Cys68–Cys111", "bdnf-mature-backbone"),
      note("The source distinguishes proBDNF (19–247) from the mature chain (129–247); it reports monomers and homodimers. Only one mature chain is depicted.", "bdnf-mature-backbone"),
    ],
  },
  "ngf": {
    sequenceClaimId: "ngf-mature-backbone",
    numbering: "Mature chain positions 1–120; canonical precursor positions 122–241.",
    features: [
      bond([0, 15], [0, 80], "Disulfide · Cys15–Cys80", "ngf-mature-backbone"),
      bond([0, 58], [0, 108], "Disulfide · Cys58–Cys108", "ngf-mature-backbone"),
      bond([0, 68], [0, 110], "Disulfide · Cys68–Cys110", "ngf-mature-backbone"),
      note("The mapped human beta-NGF chain excludes the propeptide. UniProt reports a homodimer; the diagram is one chain, not a mouse NGF complex.", "ngf-mature-backbone"),
    ],
  },
  "nt-3": {
    sequenceClaimId: "nt-3-mature-backbone",
    numbering: "Mature chain positions 1–119; canonical precursor positions 139–257.",
    features: [
      bond([0, 14], [0, 79], "Disulfide · Cys14–Cys79", "nt-3-mature-disulfide"),
      bond([0, 57], [0, 108], "Disulfide · Cys57–Cys108", "nt-3-mature-disulfide"),
      bond([0, 67], [0, 110], "Disulfide · Cys67–Cys110", "nt-3-mature-disulfide"),
      note("PDB 1NT3 documents a homodimer; this schematic counts one 119-residue mature chain.", "nt-3-assembly"),
    ],
  },
  "nt-4": {
    sequenceClaimId: "nt-4-mature-backbone",
    numbering: "Mature chain positions 1–130; canonical precursor positions 81–210.",
    features: [
      bond([0, 17], [0, 90], "Disulfide · Cys17–Cys90", "nt-4-mature-backbone"),
      bond([0, 61], [0, 119], "Disulfide · Cys61–Cys119", "nt-4-mature-backbone"),
      bond([0, 78], [0, 121], "Disulfide · Cys78–Cys121", "nt-4-mature-backbone"),
      note("PDB 1B98 documents a homodimer; this schematic counts one 130-residue mature chain.", "nt-4-assembly"),
    ],
  },
};

// Tenth cohort: explicitly mapped FGF chains and intact FGF23 processing sites.
export const architectureFgf: Readonly<Record<string, Architecture>> = {
  fgf1: {
    sequenceClaimId: "fgf1-mature-backbone",
    numbering: "Mapped chain positions 1–140; canonical precursor positions 16–155.",
    features: [
      note("Only the source-defined 140-residue chain is shown.", "fgf1-mature-backbone"),
      note("Heparin-binding region · mature 112–128 (precursor 127–143)", "fgf1-mature-backbone"),
    ],
  },
  fgf2: {
    sequenceClaimId: "fgf2-mature-backbone",
    numbering: "Mapped chain positions 1–146; canonical precursor positions 143–288.",
    features: [
      note("The chain begins at precursor position 143. Alternative starts are excluded.", "fgf2-mature-backbone"),
      note("Heparin-binding region · mature 119–135 (precursor 261–277)", "fgf2-mature-backbone"),
    ],
  },
  fgf23: {
    sequenceClaimId: "fgf23-mature-backbone",
    numbering: "Intact mature chain positions 1–227; canonical precursor positions 25–251.",
    features: [
      bond([0, 71], [0, 89], "Disulfide · Cys71–Cys89 (precursor 95–113)", "fgf23-mature-backbone"),
      marker([0, 155], "R", "Processing site after Arg155 (precursor Arg179); intact backbone retained", "fgf23-mature-backbone"),
      note("Cleaved N-terminal peptide: mature 1–155; C-terminal peptide: mature 156–227. Neither is drawn separately.", "fgf23-mature-backbone"),
      note("Annotated O-glycosylation at Thr147 and Thr154; phosphorylation at Ser156. Site occupancy is unspecified.", "fgf23-mature-backbone"),
    ],
  },
};

// Eleventh cohort: selected mature IGF-binding proteins.
export const architectureIgfbp: Readonly<Record<string, Architecture>> = {
  "igfbp-1": {
    sequenceClaimId: "igfbp-1-mature-backbone",
    numbering: "Mapped chain positions 1–234; precursor positions 26–259.",
    features: [
      bond([0, 5], [0, 32], "Rule-based disulfide · Cys5–Cys32", "igfbp-1-mature-backbone"),
      bond([0, 8], [0, 34], "Rule-based disulfide · Cys8–Cys34", "igfbp-1-mature-backbone"),
      bond([0, 16], [0, 35], "Rule-based disulfide · Cys16–Cys35", "igfbp-1-mature-backbone"),
      bond([0, 23], [0, 38], "Rule-based disulfide · Cys23–Cys38", "igfbp-1-mature-backbone"),
      bond([0, 46], [0, 59], "Rule-based disulfide · Cys46–Cys59", "igfbp-1-mature-backbone"),
      bond([0, 53], [0, 79], "Rule-based disulfide · Cys53–Cys79", "igfbp-1-mature-backbone"),
      bond([0, 151], [0, 181], "Filed disulfide · Cys151–Cys181", "igfbp-1-mature-backbone"),
      bond([0, 192], [0, 203], "Filed disulfide · Cys192–Cys203", "igfbp-1-mature-backbone"),
      bond([0, 205], [0, 226], "Filed disulfide · Cys205–Cys226", "igfbp-1-mature-backbone"),
      note("N-terminal domain 1–82; thyroglobulin type-1 domain 148–226 (PROSITE annotation).", "igfbp-1-mature-backbone"),
      note("RGD cell-attachment motif · 221–223. Phosphorylation sites are documented without assigned occupancy.", "igfbp-1-mature-backbone"),
    ],
  },
  "igfbp-3": {
    sequenceClaimId: "igfbp-3-mature-backbone",
    numbering: "Mapped chain positions 1–264; precursor positions 28–291.",
    features: [
      bond([0, 13], [0, 40], "Filed disulfide · Cys13–Cys40", "igfbp-3-mature-backbone"),
      bond([0, 16], [0, 42], "Filed disulfide · Cys16–Cys42", "igfbp-3-mature-backbone"),
      bond([0, 24], [0, 43], "Filed disulfide · Cys24–Cys43", "igfbp-3-mature-backbone"),
      bond([0, 31], [0, 46], "Filed disulfide · Cys31–Cys46", "igfbp-3-mature-backbone"),
      bond([0, 54], [0, 67], "Filed disulfide · Cys54–Cys67", "igfbp-3-mature-backbone"),
      bond([0, 61], [0, 87], "Filed disulfide · Cys61–Cys87", "igfbp-3-mature-backbone"),
      bond([0, 186], [0, 213], "Filed disulfide · Cys186–Cys213", "igfbp-3-mature-backbone"),
      bond([0, 224], [0, 235], "Filed disulfide · Cys224–Cys235", "igfbp-3-mature-backbone"),
      bond([0, 237], [0, 258], "Filed disulfide · Cys237–Cys258", "igfbp-3-mature-backbone"),
      note("N-terminal domain 9–90; thyroglobulin type-1 domain 183–258 (PROSITE annotation).", "igfbp-3-mature-backbone"),
      note("Predicted IGF-binding region 1–107. N-glycosylation at Asn89, Asn109 and Asn172; no occupancy specified.", "igfbp-3-mature-backbone"),
    ],
  },
};

// Twelfth cohort: globin reference chains and filed ligand sites.
export const architectureGlobin: Readonly<Record<string, Architecture>> = {
  "hemoglobin-alpha": {
    sequenceClaimId: "hemoglobin-alpha-mature-backbone",
    numbering: "Mapped chain positions 1–141; canonical positions 2–142.",
    features: [
      marker([0, 58], "H", "Oxygen-associated His58 (PROSITE annotation)", "hemoglobin-alpha-mature-backbone"),
      marker([0, 87], "H", "Proximal heme iron site · His87 (PROSITE annotation)", "hemoglobin-alpha-mature-backbone"),
      note("Individual reference alpha chain; heme occupancy and tetramer assembly are not drawn.", "hemoglobin-alpha-mature-backbone"),
    ],
  },
  "hemoglobin-beta": {
    sequenceClaimId: "hemoglobin-beta-mature-backbone",
    numbering: "Mapped chain positions 1–146; canonical positions 2–147.",
    features: [
      marker([0, 63], "H", "Distal heme-associated His63", "hemoglobin-beta-mature-backbone"),
      marker([0, 92], "H", "Proximal heme iron site · His92", "hemoglobin-beta-mature-backbone"),
      note("2,3-bisphosphoglycerate contacts: mature positions 1, 2, 82 and 143; tetramer geometry is not drawn.", "hemoglobin-beta-mature-backbone"),
    ],
  },
  "myoglobin": {
    sequenceClaimId: "myoglobin-mature-backbone",
    numbering: "Mapped chain positions 1–153; canonical positions 2–154.",
    features: [
      marker([0, 64], "H", "Oxygen-associated His64 (similarity and PROSITE)", "myoglobin-mature-backbone"),
      marker([0, 93], "H", "Proximal heme iron site · His93 (experimental)", "myoglobin-mature-backbone"),
      note("Heme is a non-polypeptide cofactor; its occupancy is not represented.", "myoglobin-mature-backbone"),
    ],
  },
  "neuroglobin": {
    sequenceClaimId: "neuroglobin-mature-backbone",
    numbering: "Mapped chain positions 1–151; canonical positions 1–151.",
    features: [
      marker([0, 64], "H", "Reversible distal heme iron site · His64", "neuroglobin-mature-backbone"),
      marker([0, 96], "H", "Proximal heme iron site · His96", "neuroglobin-mature-backbone"),
      bond([0, 46], [0, 55], "Redox-sensitive disulfide · Cys46–Cys55", "neuroglobin-mature-backbone"),
      note("The Cys46–Cys55 bridge is redox-sensitive; no fixed redox or ligand state is assigned.", "neuroglobin-mature-backbone"),
    ],
  },
};

// Thirteenth cohort: ferritin chains and antioxidant enzymes.
export const architectureRedox: Readonly<Record<string, Architecture>> = {
  "catalase": {
    sequenceClaimId: "catalase-mature-backbone",
    numbering: "Mapped chain positions 1–526; canonical positions 2–527.",
    features: [
      marker([0, 74], "H", "Catalytic His74", "catalase-mature-backbone"),
      marker([0, 147], "N", "Catalytic Asn147", "catalase-mature-backbone"),
      marker([0, 357], "Y", "Heme axial Tyr357", "catalase-mature-backbone"),
      note("Filed NADP+ contacts (mature): 193, 200, 202, 212, 236, 302, 304, 305.", "catalase-mature-backbone"),
    ],
  },
  "ferritin-heavy": {
    sequenceClaimId: "ferritin-heavy-mature-backbone",
    numbering: "Mapped chain positions 1–183; canonical positions 1–183.",
    features: [
      marker([0, 28], "E", "Filed iron site · Glu28", "ferritin-heavy-mature-backbone"),
      marker([0, 66], "H", "Filed iron site · His66", "ferritin-heavy-mature-backbone"),
      marker([0, 108], "E", "Filed iron site · Glu108", "ferritin-heavy-mature-backbone"),
      marker([0, 142], "Q", "Filed iron site · Gln142", "ferritin-heavy-mature-backbone"),
      note("Glu63 also appears in the filed iron-binding annotations. The source distinguishes a 182-residue N-terminally processed alternative.", "ferritin-heavy-mature-backbone"),
    ],
  },
  "ferritin-light": {
    sequenceClaimId: "ferritin-light-mature-backbone",
    numbering: "Mapped chain positions 1–174; canonical positions 2–175.",
    features: [
      marker([0, 53], "E", "Filed iron site · Glu53", "ferritin-light-mature-backbone"),
      marker([0, 60], "E", "Filed iron site · Glu60", "ferritin-light-mature-backbone"),
      note("Additional iron sites: mature Glu56, Glu57 and Glu63. No cage stoichiometry or iron count is implied.", "ferritin-light-mature-backbone"),
    ],
  },
  "sod1": {
    sequenceClaimId: "sod1-mature-backbone",
    numbering: "Mapped chain positions 1–153; canonical positions 2–154.",
    features: [
      marker([0, 46], "H", "Cu-associated His46", "sod1-mature-backbone"),
      marker([0, 63], "H", "Shared Cu/Zn-associated His63", "sod1-mature-backbone"),
      marker([0, 120], "H", "Cu-associated His120", "sod1-mature-backbone"),
      bond([0, 57], [0, 146], "Filed disulfide · Cys57–Cys146", "sod1-mature-backbone"),
      note("Other filed metal contacts: Cu His48; Zn His71, His80 and Asp83. No metal loading is assigned.", "sod1-mature-backbone"),
    ],
  },
  "sod2": {
    sequenceClaimId: "sod2-mature-backbone",
    numbering: "Mapped chain positions 1–198; canonical positions 25–222.",
    features: [
      marker([0, 26], "H", "Mn-associated His26", "sod2-manganese-sites"),
      marker([0, 74], "H", "Mn-associated His74", "sod2-manganese-sites"),
      marker([0, 159], "D", "Mn-associated Asp159", "sod2-manganese-sites"),
      marker([0, 163], "H", "Mn-associated His163", "sod2-manganese-sites"),
      note("Selected mitochondrial chain excludes positions 1–24. The deposited sequence is complete; modeled coordinates need not cover every residue.", "sod2-mature-backbone"),
    ],
  },
  "sod3": {
    sequenceClaimId: "sod3-mature-backbone",
    numbering: "Mapped chain positions 1–222; canonical positions 19–240.",
    features: [
      marker([0, 96], "H", "Cu-associated His96", "sod3-mature-backbone"),
      marker([0, 113], "H", "Shared Cu/Zn-associated His113", "sod3-mature-backbone"),
      marker([0, 163], "H", "Cu-associated His163", "sod3-mature-backbone"),
      bond([0, 45], [0, 190], "Filed disulfide · Cys45–Cys190", "sod3-mature-backbone"),
      bond([0, 107], [0, 189], "Filed disulfide · Cys107–Cys189", "sod3-mature-backbone"),
      note("Other filed contacts: Cu His98; Zn His121, His124 and Asp127. One selected extracellular chain, not the full assembly.", "sod3-mature-backbone"),
    ],
  },
};

export const architectureCarrier: Readonly<Record<string, Architecture>> = {
  "albumin": {
    sequenceClaimId: "albumin-mature-backbone",
    numbering: "Mapped chain positions 1–585; canonical positions 25–609.",
    features: [
      bond([0, 53], [0, 62], "Filed disulfide · Cys53–Cys62", "albumin-mature-backbone"),
      bond([0, 75], [0, 91], "Filed disulfide · Cys75–Cys91", "albumin-mature-backbone"),
      bond([0, 90], [0, 101], "Filed disulfide · Cys90–Cys101", "albumin-mature-backbone"),
      bond([0, 124], [0, 169], "Filed disulfide · Cys124–Cys169", "albumin-mature-backbone"),
      bond([0, 168], [0, 177], "Filed disulfide · Cys168–Cys177", "albumin-mature-backbone"),
      bond([0, 200], [0, 246], "Filed disulfide · Cys200–Cys246", "albumin-mature-backbone"),
      bond([0, 245], [0, 253], "Filed disulfide · Cys245–Cys253", "albumin-mature-backbone"),
      bond([0, 265], [0, 279], "Filed disulfide · Cys265–Cys279", "albumin-mature-backbone"),
      bond([0, 278], [0, 289], "Filed disulfide · Cys278–Cys289", "albumin-mature-backbone"),
      bond([0, 316], [0, 361], "Filed disulfide · Cys316–Cys361", "albumin-mature-backbone"),
      bond([0, 360], [0, 369], "Filed disulfide · Cys360–Cys369", "albumin-mature-backbone"),
      bond([0, 392], [0, 438], "Filed disulfide · Cys392–Cys438", "albumin-mature-backbone"),
      bond([0, 437], [0, 448], "Filed disulfide · Cys437–Cys448", "albumin-mature-backbone"),
      bond([0, 461], [0, 477], "Filed disulfide · Cys461–Cys477", "albumin-mature-backbone"),
      bond([0, 476], [0, 487], "Filed disulfide · Cys476–Cys487", "albumin-mature-backbone"),
      bond([0, 514], [0, 559], "Filed disulfide · Cys514–Cys559", "albumin-mature-backbone"),
      bond([0, 558], [0, 567], "Filed disulfide · Cys558–Cys567", "albumin-mature-backbone"),
      marker([0, 67], "H", "Zn-associated · His67", "albumin-mature-backbone"),
      marker([0, 240], "K", "Bilirubin contact · Lys240", "albumin-mature-backbone"),
      marker([0, 247], "H", "Zn-associated · His247", "albumin-mature-backbone"),
      marker([0, 249], "D", "Zn-associated · Asp249", "albumin-mature-backbone"),
      note("Seventeen filed intrachain disulfides; Cys34 is outside these bridges.", "albumin-mature-backbone"),
      note("No ligand occupancy or modified albumin form is assigned.", "albumin-mature-backbone"),
    ],
  },
  "apoa1": {
    sequenceClaimId: "apoa1-mature-backbone",
    numbering: "Mapped chain positions 1–243; canonical positions 25–267.",
    features: [
      note("Selected full mature chain; excludes the propeptide and shorter 242-residue alternative.", "apoa1-mature-backbone"),
      note("Ten approximate tandem repeats are annotated in the entry.", "apoa1-mature-backbone"),
    ],
  },
  "apoe": {
    sequenceClaimId: "apoe-mature-backbone",
    numbering: "Mapped chain positions 1–299; canonical positions 19–317.",
    features: [
      marker([0, 112], "C", "Canonical allele-site · Cys112", "apoe-mature-backbone"),
      marker([0, 158], "R", "Canonical allele-site · Arg158", "apoe-mature-backbone"),
      note("Filed receptor-binding region: mature 140–150.", "apoe-mature-backbone"),
      note("Filed lipid-associated region: mature 192–272.", "apoe-mature-backbone"),
    ],
  },
  "lactoferrin": {
    sequenceClaimId: "lactoferrin-mature-backbone",
    numbering: "Mapped chain positions 1–691; canonical positions 20–710.",
    features: [
      bond([0, 9], [0, 45], "Filed disulfide · Cys9–Cys45", "lactoferrin-mature-backbone"),
      bond([0, 19], [0, 36], "Filed disulfide · Cys19–Cys36", "lactoferrin-mature-backbone"),
      bond([0, 115], [0, 198], "Filed disulfide · Cys115–Cys198", "lactoferrin-mature-backbone"),
      bond([0, 157], [0, 173], "Filed disulfide · Cys157–Cys173", "lactoferrin-mature-backbone"),
      bond([0, 170], [0, 181], "Filed disulfide · Cys170–Cys181", "lactoferrin-mature-backbone"),
      bond([0, 231], [0, 245], "Filed disulfide · Cys231–Cys245", "lactoferrin-mature-backbone"),
      bond([0, 348], [0, 380], "Filed disulfide · Cys348–Cys380", "lactoferrin-mature-backbone"),
      bond([0, 358], [0, 371], "Filed disulfide · Cys358–Cys371", "lactoferrin-mature-backbone"),
      bond([0, 405], [0, 686], "Filed disulfide · Cys405–Cys686", "lactoferrin-mature-backbone"),
      bond([0, 427], [0, 649], "Filed disulfide · Cys427–Cys649", "lactoferrin-mature-backbone"),
      bond([0, 459], [0, 534], "Filed disulfide · Cys459–Cys534", "lactoferrin-mature-backbone"),
      bond([0, 483], [0, 677], "Filed disulfide · Cys483–Cys677", "lactoferrin-mature-backbone"),
      bond([0, 493], [0, 507], "Filed disulfide · Cys493–Cys507", "lactoferrin-mature-backbone"),
      bond([0, 504], [0, 517], "Filed disulfide · Cys504–Cys517", "lactoferrin-mature-backbone"),
      bond([0, 575], [0, 589], "Filed disulfide · Cys575–Cys589", "lactoferrin-mature-backbone"),
      bond([0, 627], [0, 632], "Filed disulfide · Cys627–Cys632", "lactoferrin-mature-backbone"),
      marker([0, 60], "D", "Fe-associated · Asp60", "lactoferrin-mature-backbone"),
      marker([0, 92], "Y", "Fe-associated · Tyr92", "lactoferrin-mature-backbone"),
      marker([0, 192], "Y", "Fe-associated · Tyr192", "lactoferrin-mature-backbone"),
      marker([0, 253], "H", "Fe-associated · His253", "lactoferrin-mature-backbone"),
      marker([0, 395], "D", "Fe-associated · Asp395", "lactoferrin-mature-backbone"),
      marker([0, 435], "Y", "Fe-associated · Tyr435", "lactoferrin-mature-backbone"),
      marker([0, 528], "Y", "Fe-associated · Tyr528", "lactoferrin-mature-backbone"),
      marker([0, 597], "H", "Fe-associated · His597", "lactoferrin-mature-backbone"),
      note("Sixteen filed intrachain disulfides; iron contacts do not imply metal occupancy.", "lactoferrin-mature-backbone"),
      note("Selected intact lactoferrin, not the lactoferricin fragment.", "lactoferrin-mature-backbone"),
    ],
  },
  "tbg": {
    sequenceClaimId: "tbg-mature-backbone",
    numbering: "Mapped chain positions 1–395; canonical positions 21–415.",
    features: [
      marker([0, 273], "N", "Thyroxine contact · Asn273", "tbg-mature-backbone"),
      marker([0, 378], "R", "Thyroxine contact · Arg378", "tbg-mature-backbone"),
      note("Selected mature carrier chain; no glycoform or thyroxine occupancy assigned.", "tbg-mature-backbone"),
    ],
  },
  "transferrin": {
    sequenceClaimId: "transferrin-mature-backbone",
    numbering: "Mapped chain positions 1–679; canonical positions 20–698.",
    features: [
      bond([0, 9], [0, 48], "Filed disulfide · Cys9–Cys48", "transferrin-mature-backbone"),
      bond([0, 19], [0, 39], "Filed disulfide · Cys19–Cys39", "transferrin-mature-backbone"),
      bond([0, 118], [0, 194], "Filed disulfide · Cys118–Cys194", "transferrin-mature-backbone"),
      bond([0, 137], [0, 331], "Filed disulfide · Cys137–Cys331", "transferrin-mature-backbone"),
      bond([0, 158], [0, 174], "Filed disulfide · Cys158–Cys174", "transferrin-mature-backbone"),
      bond([0, 161], [0, 179], "Filed disulfide · Cys161–Cys179", "transferrin-mature-backbone"),
      bond([0, 171], [0, 177], "Filed disulfide · Cys171–Cys177", "transferrin-mature-backbone"),
      bond([0, 227], [0, 241], "Filed disulfide · Cys227–Cys241", "transferrin-mature-backbone"),
      bond([0, 339], [0, 596], "Filed disulfide · Cys339–Cys596", "transferrin-mature-backbone"),
      bond([0, 345], [0, 377], "Filed disulfide · Cys345–Cys377", "transferrin-mature-backbone"),
      bond([0, 355], [0, 368], "Filed disulfide · Cys355–Cys368", "transferrin-mature-backbone"),
      bond([0, 402], [0, 674], "Filed disulfide · Cys402–Cys674", "transferrin-mature-backbone"),
      bond([0, 418], [0, 637], "Filed disulfide · Cys418–Cys637", "transferrin-mature-backbone"),
      bond([0, 450], [0, 523], "Filed disulfide · Cys450–Cys523", "transferrin-mature-backbone"),
      bond([0, 474], [0, 665], "Filed disulfide · Cys474–Cys665", "transferrin-mature-backbone"),
      bond([0, 484], [0, 498], "Filed disulfide · Cys484–Cys498", "transferrin-mature-backbone"),
      bond([0, 495], [0, 506], "Filed disulfide · Cys495–Cys506", "transferrin-mature-backbone"),
      bond([0, 563], [0, 577], "Filed disulfide · Cys563–Cys577", "transferrin-mature-backbone"),
      bond([0, 615], [0, 620], "Filed disulfide · Cys615–Cys620", "transferrin-mature-backbone"),
      marker([0, 63], "D", "Fe-associated · Asp63", "transferrin-mature-backbone"),
      marker([0, 95], "Y", "Fe-associated · Tyr95", "transferrin-mature-backbone"),
      marker([0, 188], "Y", "Fe-associated · Tyr188", "transferrin-mature-backbone"),
      marker([0, 249], "H", "Fe-associated · His249", "transferrin-mature-backbone"),
      marker([0, 392], "D", "Fe-associated · Asp392", "transferrin-mature-backbone"),
      marker([0, 426], "Y", "Fe-associated · Tyr426", "transferrin-mature-backbone"),
      marker([0, 517], "Y", "Fe-associated · Tyr517", "transferrin-mature-backbone"),
      marker([0, 585], "H", "Fe-associated · His585", "transferrin-mature-backbone"),
      note("Nineteen filed intrachain disulfides; selected ferric iron contacts.", "transferrin-mature-backbone"),
      note("Iron occupancy, carbonate binding state and glycoform are not assigned.", "transferrin-mature-backbone"),
    ],
  },
  "transthyretin": {
    sequenceClaimId: "transthyretin-mature-backbone",
    numbering: "Mapped chain positions 1–127; canonical positions 21–147.",
    features: [
      marker([0, 15], "K", "Thyroxine contact · Lys15", "transthyretin-mature-backbone"),
      marker([0, 54], "E", "Thyroxine contact · Glu54", "transthyretin-mature-backbone"),
      marker([0, 117], "S", "Thyroxine contact · Ser117", "transthyretin-mature-backbone"),
      note("Single mature subunit; native tetramer geometry is not represented.", "transthyretin-mature-backbone"),
    ],
  },
};

export const architectureHematopoietic: Readonly<Record<string, Architecture>> = {
  "gm-csf": {
    sequenceClaimId: "gm-csf-mature-backbone",
    numbering: "Mapped chain positions 1–127; canonical positions 18–144.",
    features: [
      bond([0, 54], [0, 96], "Filed disulfide · Cys54–Cys96", "gm-csf-mature-backbone"),
      bond([0, 88], [0, 121], "Filed disulfide · Cys88–Cys121", "gm-csf-mature-backbone"),
      note("Human mature GM-CSF; not a product-specific recombinant form.", "gm-csf-mature-backbone"),
    ],
  },
  "il-3": {
    sequenceClaimId: "il-3-mature-backbone",
    numbering: "Mapped chain positions 1–133; canonical positions 20–152.",
    features: [
      bond([0, 16], [0, 84], "Filed disulfide · Cys16–Cys84", "il-3-mature-backbone"),
      note("FDA-defined human IL-3 subunit; no glycoform or product mass assigned.", "il-3-mature-backbone"),
    ],
  },
  "kit-ligand": {
    sequenceClaimId: "kit-ligand-mature-backbone",
    numbering: "Mapped chain positions 1–248; canonical positions 26–273.",
    features: [
      bond([0, 4], [0, 89], "Filed disulfide · Cys4–Cys89", "kit-ligand-mature-backbone"),
      bond([0, 43], [0, 138], "Filed disulfide · Cys43–Cys138", "kit-ligand-mature-backbone"),
      note("Soluble chain: mature positions 1–165; not drawn separately.", "kit-ligand-mature-backbone"),
      note("Extracellular 1–189; transmembrane 190–212; cytoplasmic 213–248.", "kit-ligand-mature-backbone"),
      note("Selected full membrane-associated chain, not an isolated soluble product.", "kit-ligand-mature-backbone"),
    ],
  },
  "thrombopoietin": {
    sequenceClaimId: "thrombopoietin-mature-backbone",
    numbering: "Mapped chain positions 1–332; canonical positions 22–353.",
    features: [
      bond([0, 7], [0, 151], "Filed disulfide · Cys7–Cys151", "thrombopoietin-mature-backbone"),
      bond([0, 29], [0, 85], "Filed disulfide · Cys29–Cys85", "thrombopoietin-mature-backbone"),
      note("Registry disordered-region annotation: mature 236–332.", "thrombopoietin-mature-backbone"),
      note("Intact human thrombopoietin; not an agonist peptide or specified glycoform.", "thrombopoietin-mature-backbone"),
    ],
  },
};

export const architectureCardiac: Readonly<Record<string, Architecture>> = {
  "cardiac-troponin-i": {
    sequenceClaimId: "cardiac-troponin-i-mature-backbone",
    numbering: "Mapped chain positions 1–209; canonical positions 2–210.",
    features: [
      marker([0, 1], "A", "N-acetyl site (experimental) · Ala1", "cardiac-troponin-i-mature-backbone"),
      marker([0, 22], "S", "Phosphorylation site (experimental) · Ser22", "cardiac-troponin-i-mature-backbone"),
      marker([0, 23], "S", "Phosphorylation site (experimental) · Ser23", "cardiac-troponin-i-mature-backbone"),
      marker([0, 79], "C", "Filed TnI–TnT interaction site · Cys79", "cardiac-troponin-i-mature-backbone"),
      marker([0, 96], "C", "Filed TnI–TnT interaction site · Cys96", "cardiac-troponin-i-mature-backbone"),
      note("Mature positions 31–78: filed troponin C interaction region.", "cardiac-troponin-i-mature-backbone"),
      note("Mature positions 128–148: filed troponin C and actin interaction region.", "cardiac-troponin-i-mature-backbone"),
      note("Selected modification sites do not specify phosphorylation or acetylation occupancy.", "cardiac-troponin-i-mature-backbone"),
    ],
  },
  "cardiac-troponin-t": {
    sequenceClaimId: "cardiac-troponin-t-mature-backbone",
    numbering: "Mapped chain positions 1–297; canonical positions 2–298.",
    features: [
      marker([0, 1], "S", "Acetylation/phosphorylation annotations (by similarity) · Ser1", "cardiac-troponin-t-mature-backbone"),
      marker([0, 203], "T", "Phosphorylation annotation (by similarity) · Thr203", "cardiac-troponin-t-mature-backbone"),
      marker([0, 207], "S", "Phosphorylation annotation (by similarity) · Ser207", "cardiac-troponin-t-mature-backbone"),
      marker([0, 212], "T", "Phosphorylation annotation (by similarity) · Thr212", "cardiac-troponin-t-mature-backbone"),
      marker([0, 293], "T", "Phosphorylation annotation (by similarity) · Thr293", "cardiac-troponin-t-mature-backbone"),
      note("Selected canonical chain; alternative splice forms have different sequences.", "cardiac-troponin-t-mature-backbone"),
      note("All displayed modification annotations are inferred by similarity in the source.", "cardiac-troponin-t-mature-backbone"),
      note("No assigned phosphorylation occupancy, acetylation occupancy or troponin complex mass.", "cardiac-troponin-t-mature-backbone"),
    ],
  },
};

export const architectureRegulatory: Readonly<Record<string, Architecture>> = {
  "amh": {
    sequenceClaimId: "amh-mature-backbone",
    numbering: "Mapped chain positions 1–109; canonical positions 452–560.",
    features: [
      bond([0, 11], [0, 75], "Filed disulfide · Cys11–Cys75", "amh-mature-backbone"),
      bond([0, 37], [0, 106], "Filed disulfide · Cys37–Cys106", "amh-mature-backbone"),
      bond([0, 41], [0, 108], "Filed disulfide · Cys41–Cys108", "amh-mature-backbone"),
      marker([0, 74], "C", "Filed interchain site · Cys74", "amh-mature-backbone"),
      note("The selected C-terminal chain excludes the prodomain and does not render the dimer.", "amh-mature-backbone"),
    ],
  },
  "renin": {
    sequenceClaimId: "renin-mature-backbone",
    numbering: "Mapped chain positions 1–340; canonical positions 67–406.",
    features: [
      bond([0, 51], [0, 58], "Filed disulfide · Cys51–Cys58", "renin-mature-backbone"),
      bond([0, 217], [0, 221], "Filed disulfide · Cys217–Cys221", "renin-mature-backbone"),
      bond([0, 259], [0, 296], "Filed disulfide · Cys259–Cys296", "renin-mature-backbone"),
      marker([0, 5], "N", "Filed glycosylation site · Asn5", "renin-mature-backbone"),
      marker([0, 75], "N", "Filed glycosylation site · Asn75", "renin-mature-backbone"),
      note("Selected chain excludes preprorenin processing segments; glycan occupancy is not assigned.", "renin-mature-backbone"),
    ],
  },
};

export const architectureIdentity: Readonly<Record<string, Architecture>> = {
  "calcitonin": {
    sequenceClaimId: "calcitonin-backbone",
    massClaimId: "calcitonin-pubchem",
    numbering: "Salmon calcitonin; positions 1–32.",
    features: [
      bond([0, 1], [0, 7], "Filed disulfide · Cys1–Cys7", "calcitonin-backbone"),
      note("Salmon sequence and C-terminal prolinamide; not human calcitonin.", "calcitonin-backbone"),
    ],
  },
  "tb-500": {
    sequenceClaimId: "tb-500-backbone",
    massClaimId: "tb-500-pubchem",
    numbering: "Registry fragment positions 1–7.",
    features: [
      marker([0, 1], "L", "N-acetyl site · Leu1", "tb-500-backbone"),
      note("Seven-residue fragment, not full-length thymosin beta-4.", "tb-500-backbone"),
    ],
  },
  "humanin": {
    sequenceClaimId: "humanin-backbone",
    numbering: "Registry reference positions 1–24.",
    features: [
      note("Defined reference sequence; no endogenous assembly is asserted.", "humanin-backbone"),
      note("Original report's correction limits the reading-frame interpretation.", "humanin-correction"),
    ],
  },
  "shlp2": {
    sequenceClaimId: "shlp2-backbone",
    numbering: "Registry reference positions 1–26.",
    features: [
      note("Defined reference sequence; no native proteoform or assembly is asserted.", "shlp2-backbone"),
    ],
  },
  "filgrastim": {
    sequenceClaimId: "filgrastim-backbone",
    numbering: "Recombinant chain positions 1–175.",
    features: [
      bond([0, 37], [0, 43], "Filed disulfide · Cys37–Cys43", "filgrastim-backbone"),
      bond([0, 65], [0, 75], "Filed disulfide · Cys65–Cys75", "filgrastim-backbone"),
      marker([0, 1], "M", "Recombinant N-terminal methionine · Met1", "filgrastim-backbone"),
      note("Registry-defined recombinant chain; no formulation mass assigned.", "filgrastim-backbone"),
    ],
  },
  "follistatin": {
    sequenceClaimId: "follistatin-mature-backbone",
    numbering: "Mapped chain positions 1–315; canonical positions 30–344.",
    features: [
      bond([0, 3], [0, 26], "Filed disulfide · Cys3–Cys26", "follistatin-mature-backbone"),
      bond([0, 13], [0, 59], "Filed disulfide · Cys13–Cys59", "follistatin-mature-backbone"),
      bond([0, 27], [0, 62], "Filed disulfide · Cys27–Cys62", "follistatin-mature-backbone"),
      bond([0, 66], [0, 77], "Filed disulfide · Cys66–Cys77", "follistatin-mature-backbone"),
      bond([0, 71], [0, 87], "Filed disulfide · Cys71–Cys87", "follistatin-mature-backbone"),
      bond([0, 89], [0, 121], "Filed disulfide · Cys89–Cys121", "follistatin-mature-backbone"),
      bond([0, 93], [0, 114], "Filed disulfide · Cys93–Cys114", "follistatin-mature-backbone"),
      bond([0, 103], [0, 135], "Filed disulfide · Cys103–Cys135", "follistatin-mature-backbone"),
      bond([0, 139], [0, 150], "Filed disulfide · Cys139–Cys150", "follistatin-mature-backbone"),
      bond([0, 144], [0, 160], "Filed disulfide · Cys144–Cys160", "follistatin-mature-backbone"),
      bond([0, 163], [0, 196], "Filed disulfide · Cys163–Cys196", "follistatin-mature-backbone"),
      bond([0, 167], [0, 189], "Filed disulfide · Cys167–Cys189", "follistatin-mature-backbone"),
      bond([0, 178], [0, 210], "Filed disulfide · Cys178–Cys210", "follistatin-mature-backbone"),
      bond([0, 216], [0, 227], "Filed disulfide · Cys216–Cys227", "follistatin-mature-backbone"),
      bond([0, 221], [0, 238], "Filed disulfide · Cys221–Cys238", "follistatin-mature-backbone"),
      bond([0, 241], [0, 273], "Filed disulfide · Cys241–Cys273", "follistatin-mature-backbone"),
      bond([0, 245], [0, 266], "Filed disulfide · Cys245–Cys266", "follistatin-mature-backbone"),
      bond([0, 255], [0, 287], "Filed disulfide · Cys255–Cys287", "follistatin-mature-backbone"),
      marker([0, 95], "N", "Predicted glycosylation site · Asn95", "follistatin-mature-backbone"),
      marker([0, 259], "N", "Predicted glycosylation site · Asn259", "follistatin-mature-backbone"),
      note("Selected FS315; alternative FS288 lacks mature positions 289–315.", "follistatin-mature-backbone"),
      note("No glycan occupancy or activin-bound assembly is assigned.", "follistatin-mature-backbone"),
    ],
  },
  "becaplermin": {
    sequenceClaimId: "becaplermin-backbone",
    numbering: "Positions restart on each of the 2 subunits (1–109).",
    features: [
      bond([0, 16], [0, 60], "Filed disulfide · A16–A60", "becaplermin-backbone"),
      bond([0, 43], [1, 52], "Filed disulfide · A43–B52", "becaplermin-backbone"),
      bond([0, 49], [0, 97], "Filed disulfide · A49–A97", "becaplermin-backbone"),
      bond([0, 52], [1, 43], "Filed disulfide · A52–B43", "becaplermin-backbone"),
      bond([0, 53], [0, 99], "Filed disulfide · A53–A99", "becaplermin-backbone"),
      bond([1, 16], [1, 60], "Filed disulfide · B16–B60", "becaplermin-backbone"),
      bond([1, 49], [1, 97], "Filed disulfide · B49–B97", "becaplermin-backbone"),
      bond([1, 53], [1, 99], "Filed disulfide · B53–B99", "becaplermin-backbone"),

      note("Two identical 109-residue recombinant subunits and eight filed disulfide links; not a 241-residue precursor. No formulation-specific mass assigned.", "becaplermin-backbone"),
    ],
  },
  "dulaglutide": {
    sequenceClaimId: "dulaglutide-backbone",
    numbering: "Positions restart on each of the 2 subunits (1–275).",
    features: [
      bond([0, 55], [1, 55], "Filed disulfide · A55–B55", "dulaglutide-backbone"),
      bond([0, 58], [1, 58], "Filed disulfide · A58–B58", "dulaglutide-backbone"),
      bond([0, 90], [0, 150], "Filed disulfide · A90–A150", "dulaglutide-backbone"),
      bond([1, 90], [1, 150], "Filed disulfide · B90–B150", "dulaglutide-backbone"),
      bond([0, 196], [0, 254], "Filed disulfide · A196–A254", "dulaglutide-backbone"),
      bond([1, 196], [1, 254], "Filed disulfide · B196–B254", "dulaglutide-backbone"),

      note("Two identical 275-residue fusion chains and six filed disulfide links from historical registry version 26. No measured glycoform or product-specific mass assigned.", "dulaglutide-backbone"),
    ],
  },
  "epo": {
    sequenceClaimId: "epo-backbone",
    numbering: "Selected recombinant chain positions 1–165",
    features: [
      bond([0, 7], [0, 161], "Filed disulfide · Cys7–Cys161", "epo-backbone"),
      bond([0, 29], [0, 33], "Filed disulfide · Cys29–Cys33", "epo-backbone"),
      marker([0, 24], "N", "Filed N-linked site · Asn24", "epo-backbone"),
      marker([0, 38], "N", "Filed N-linked site · Asn38", "epo-backbone"),
      marker([0, 83], "N", "Filed N-linked site · Asn83", "epo-backbone"),
      marker([0, 126], "S", "Filed O-linked site · Ser126", "epo-backbone"),
      note("The registry lists one 165-residue recombinant subunit, two disulfide links, three N-linked sites and one O-linked site. No native proteoform or glycan occupancy assigned.", "epo-backbone"),
    ],
  },
  "adiponectin": {
    sequenceClaimId: "adiponectin-mature-backbone",
    numbering: "Mapped chain positions 1–226; canonical positions 19–244.",
    features: [
      marker([0, 18], "C", "Interchain disulfide site (MMW/HMW) · Cys18", "adiponectin-mature-backbone"),
      marker([0, 3], "T", "Filed O-linked site · Thr3", "adiponectin-mature-backbone"),
      marker([0, 4], "T", "Filed O-linked site · Thr4", "adiponectin-mature-backbone"),
      marker([0, 47], "K", "Filed partial O-linked hydroxylysine site · Lys47", "adiponectin-mature-backbone"),
      marker([0, 50], "K", "Filed partial O-linked hydroxylysine site · Lys50", "adiponectin-mature-backbone"),
      marker([0, 59], "K", "Filed partial O-linked hydroxylysine site · Lys59", "adiponectin-mature-backbone"),
      marker([0, 83], "K", "Filed partial O-linked hydroxylysine site · Lys83", "adiponectin-mature-backbone"),
      note("Selected canonical adiponectin subunit, not a trimer, hexamer or higher oligomer. Interchain Cys36 in precursor coordinates is marked without assigning a partner. The cited glycosylation sites do not assign occupancy.", "adiponectin-mature-backbone"),
    ],
  },
  "angiotensinogen": {
    sequenceClaimId: "angiotensinogen-mature-backbone",
    numbering: "Mapped chain positions 1–452; canonical positions 25–476.",
    features: [
      bond([0, 18], [0, 138], "Filed disulfide · Cys18–Cys138", "angiotensinogen-mature-backbone"),
      marker([0, 14], "N", "Filed N-linked site · Asn14", "angiotensinogen-mature-backbone"),
      marker([0, 137], "N", "Filed N-linked site · Asn137", "angiotensinogen-mature-backbone"),
      marker([0, 271], "N", "Filed N-linked site · Asn271", "angiotensinogen-mature-backbone"),
      marker([0, 295], "N", "Filed N-linked site · Asn295", "angiotensinogen-mature-backbone"),
      note("Selected current canonical 476-residue precursor version 4; mature chain 452 residues. Angiotensin I occupies mature positions 1–10; shorter angiotensin peptides are not drawn as separate chains. No glycoform is assigned.", "angiotensinogen-mature-backbone"),
    ],
  },
  "mitochondrial-ferritin": {
    sequenceClaimId: "mitochondrial-ferritin-mature-backbone",
    numbering: "Mapped chain positions 1–193; canonical positions 50–242.",
    features: [
      marker([0, 38], "E", "Filed iron-associated site · Glu38", "mitochondrial-ferritin-mature-backbone"),
      marker([0, 73], "E", "Filed iron-associated site (two ligand labels) · Glu73", "mitochondrial-ferritin-mature-backbone"),
      marker([0, 76], "H", "Filed iron-associated site · His76", "mitochondrial-ferritin-mature-backbone"),
      marker([0, 118], "E", "Filed iron-associated site · Glu118", "mitochondrial-ferritin-mature-backbone"),
      marker([0, 152], "Q", "Filed iron-associated site · Gln152", "mitochondrial-ferritin-mature-backbone"),
      note("Selected mitochondrial ferritin subunit. Transit peptide 1–49 is a predicted boundary in the source. Iron-associated sites are separately filed, without assigning occupancy or the 24-subunit particle.", "mitochondrial-ferritin-mature-backbone"),
    ],
  },
  "plgf": {
    sequenceClaimId: "plgf-mature-backbone",
    numbering: "Mapped chain positions 1–203; canonical positions 19–221.",
    features: [
      bond([0, 34], [0, 76], "Filed disulfide · Cys34–Cys76", "plgf-mature-backbone"),
      bond([0, 65], [0, 110], "Filed disulfide · Cys65–Cys110", "plgf-mature-backbone"),
      bond([0, 69], [0, 112], "Filed disulfide · Cys69–Cys112", "plgf-mature-backbone"),
      marker([0, 59], "C", "Filed interchain disulfide site · Cys59", "plgf-mature-backbone"),
      marker([0, 68], "C", "Filed interchain disulfide site · Cys68", "plgf-mature-backbone"),
      marker([0, 15], "N", "Predicted N-linked site · Asn15", "plgf-mature-backbone"),
      marker([0, 83], "N", "Predicted N-linked site · Asn83", "plgf-mature-backbone"),
      note("Selected canonical placenta growth factor chain; alternate splice forms differ. UniProt files three intrachain links and two interchain sites without explicit experimental evidence codes on those bond annotations. N-linked sites are predicted, not measured occupancy.", "plgf-mature-backbone"),
    ],
  },
  "resistin": {
    sequenceClaimId: "resistin-mature-backbone",
    numbering: "Mapped chain positions 1–90; canonical positions 19–108.",
    features: [
      bond([0, 33], [0, 86], "Disulfide (by similarity) · Cys33–Cys86", "resistin-mature-backbone"),
      bond([0, 45], [0, 85], "Disulfide (by similarity) · Cys45–Cys85", "resistin-mature-backbone"),
      bond([0, 54], [0, 71], "Disulfide (by similarity) · Cys54–Cys71", "resistin-mature-backbone"),
      bond([0, 56], [0, 73], "Disulfide (by similarity) · Cys56–Cys73", "resistin-mature-backbone"),
      bond([0, 60], [0, 75], "Disulfide (by similarity) · Cys60–Cys75", "resistin-mature-backbone"),
      marker([0, 4], "C", "Interchain disulfide site (by similarity) · Cys4", "resistin-mature-backbone"),
      note("Selected canonical human resistin chain. All six disulfide annotations are inferred by similarity to mouse UniProtKB Q99P87, not direct human structural evidence. No oligomeric geometry is drawn.", "resistin-mature-backbone"),
    ],
  },
  "shbg": {
    sequenceClaimId: "shbg-mature-backbone",
    numbering: "Mapped chain positions 1–373; canonical positions 30–402.",
    features: [
      bond([0, 164], [0, 188], "Filed disulfide · Cys164–Cys188", "shbg-mature-backbone"),
      bond([0, 333], [0, 361], "Filed disulfide · Cys333–Cys361", "shbg-mature-backbone"),
      marker([0, 7], "T", "Filed O-linked site · Thr7", "shbg-mature-backbone"),
      marker([0, 351], "N", "Filed N-linked site · Asn351", "shbg-mature-backbone"),
      marker([0, 367], "N", "Filed N-linked site · Asn367", "shbg-mature-backbone"),
      note("Selected canonical SHBG subunit; not the dimer. The two disulfides and three glycosylation sites carry experimental references in UniProt. No steroid occupancy or glycoform is assigned.", "shbg-mature-backbone"),
    ],
  },
  "vegf-b": {
    sequenceClaimId: "vegf-b-mature-backbone",
    numbering: "Mapped chain positions 1–186; canonical positions 22–207.",
    features: [
      bond([0, 26], [0, 68], "Filed disulfide · Cys26–Cys68", "vegf-b-mature-backbone"),
      bond([0, 57], [0, 101], "Filed disulfide · Cys57–Cys101", "vegf-b-mature-backbone"),
      bond([0, 61], [0, 103], "Filed disulfide · Cys61–Cys103", "vegf-b-mature-backbone"),
      marker([0, 51], "C", "Filed interchain disulfide site · Cys51", "vegf-b-mature-backbone"),
      marker([0, 60], "C", "Filed interchain disulfide site · Cys60", "vegf-b-mature-backbone"),
      note("Selected canonical VEGF-B186 subunit, not VEGF-B167 or the dimer. UniProt and FDA GSRS UNII JG1FEF9A4V agree on the 186-residue subunit and three intrachain and two interchain sites.", "vegf-b-mature-backbone"),
    ],
  },
  "vitamin-d-binding-protein": {
    sequenceClaimId: "vitamin-d-binding-protein-mature-backbone",
    numbering: "Mapped chain positions 1–458; canonical positions 17–474.",
    features: [
      bond([0, 13], [0, 59], "Filed disulfide · Cys13–Cys59", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 58], [0, 67], "Filed disulfide · Cys58–Cys67", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 80], [0, 96], "Filed disulfide · Cys80–Cys96", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 95], [0, 106], "Filed disulfide · Cys95–Cys106", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 129], [0, 174], "Filed disulfide · Cys129–Cys174", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 173], [0, 182], "Filed disulfide · Cys173–Cys182", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 204], [0, 250], "Filed disulfide · Cys204–Cys250", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 249], [0, 257], "Filed disulfide · Cys249–Cys257", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 270], [0, 284], "Filed disulfide · Cys270–Cys284", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 283], [0, 295], "Filed disulfide · Cys283–Cys295", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 319], [0, 360], "Filed disulfide · Cys319–Cys360", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 359], [0, 368], "Filed disulfide · Cys359–Cys368", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 391], [0, 437], "Filed disulfide · Cys391–Cys437", "vitamin-d-binding-protein-mature-backbone"),
      bond([0, 436], [0, 446], "Filed disulfide · Cys436–Cys446", "vitamin-d-binding-protein-mature-backbone"),
      note("Selected canonical vitamin D-binding protein chain. Fourteen filed disulfide annotations are shown as registry annotations, not all individually experimentally established; the source provides a PROSITE rule for 74–83. Vitamin D or actin occupancy is not assigned.", "vitamin-d-binding-protein-mature-backbone"),
    ],
  },
  "interferon-alfa": {
    sequenceClaimId: "interferon-alfa-mature-backbone",
    numbering: "Mapped chain positions 1–165; canonical positions 24–188.",
    features: [
      bond([0, 1], [0, 98], "Filed disulfide · Cys1–Cys98", "interferon-alfa-mature-backbone"),
      bond([0, 29], [0, 138], "Filed disulfide · Cys29–Cys138", "interferon-alfa-mature-backbone"),
      marker([0, 106], "T", "Filed O-linked site · Thr106", "interferon-alfa-mature-backbone"),
      note("Selected canonical human IFNA2 chain, not the entire interferon-alfa family or a named recombinant or PEG-conjugated product. Two experimentally referenced disulfides and one O-linked site are filed.", "interferon-alfa-mature-backbone"),
    ],
  },
  "interferon-beta": {
    sequenceClaimId: "interferon-beta-mature-backbone",
    numbering: "Mapped chain positions 1–166; canonical positions 22–187.",
    features: [
      bond([0, 31], [0, 141], "Filed disulfide · Cys31–Cys141", "interferon-beta-mature-backbone"),
      marker([0, 80], "N", "Filed N-linked site · Asn80", "interferon-beta-mature-backbone"),
      note("Selected canonical human IFNB1 chain; not a blanket representation of all recombinant interferon-beta products. The disulfide and N-linked site carry experimental references; no measured glycoform is assigned.", "interferon-beta-mature-backbone"),
    ],
  },
  "darbepoetin": {
    sequenceClaimId: "darbepoetin-backbone",
    numbering: "Registry chain positions 1–165.",
    features: [
      bond([0, 7], [0, 161], "Filed disulfide · Cys7–Cys161", "darbepoetin-backbone"),
      bond([0, 29], [0, 33], "Filed disulfide · Cys29–Cys33", "darbepoetin-backbone"),
      marker([0, 24], "N", "Filed N-linked site · Asn24", "darbepoetin-backbone"),
      marker([0, 30], "N", "Filed N-linked site · Asn30", "darbepoetin-backbone"),
      marker([0, 38], "N", "Filed N-linked site · Asn38", "darbepoetin-backbone"),
      marker([0, 83], "N", "Filed N-linked site · Asn83", "darbepoetin-backbone"),
      marker([0, 88], "N", "Filed N-linked site · Asn88", "darbepoetin-backbone"),
      marker([0, 126], "S", "Filed O-linked site · Ser126", "darbepoetin-backbone"),
      note("Registry-defined darbepoetin alfa chain; five filed N-linked sites and one O-linked site, two disulfides. The five backbone substitutions relative to epoetin are explicitly specified by the registry. No glycan occupancy or formulation mass assigned.", "darbepoetin-backbone"),
    ],
  },
  "pegfilgrastim": {
    sequenceClaimId: "pegfilgrastim-backbone",
    numbering: "Registry chain positions 1–175.",
    features: [
      bond([0, 37], [0, 43], "Filed disulfide · Cys37–Cys43", "pegfilgrastim-backbone"),
      bond([0, 65], [0, 75], "Filed disulfide · Cys65–Cys75", "pegfilgrastim-backbone"),
      marker([0, 1], "M", "Filed N-terminal PEG attachment · Met1", "pegfilgrastim-attachment"),
      note("Registry-defined pegfilgrastim protein component; the two filed disulfides and 175-residue backbone are distinguished from the polymer. Neulasta label describes attachment at the N-terminal methionine. PEG is not counted as a residue, and no polymer or formulation mass is assigned.", "pegfilgrastim-backbone"),
    ],
  },
  "palifermin": {
    sequenceClaimId: "palifermin-backbone",
    numbering: "Registry chain positions 1–140.",
    features: [
      note("Registry-defined 140-residue palifermin backbone, corresponding to 24–163 of mature FGF7. FDA GSRS version 15 files no disulfide table; no bond is inferred or asserted absent. The registry's sequence starts with serine; no extra initiating methionine is inferred.", "palifermin-backbone"),
    ],
  },
  "relaxin-1": {
    sequenceClaimId: "relaxin-1-backbone",
    numbering: "A chain positions 1–23 (precursor 163–185); B chain positions 1–31 (precursor 23–53). Boundaries annotated by similarity.",
    features: [
      bond([0, 10], [1, 13], "Disulfide (by similarity) · A10–B13", "relaxin-1-backbone"),
      bond([0, 23], [1, 25], "Disulfide (by similarity) · A23–B25", "relaxin-1-backbone"),
      bond([0, 9], [0, 14], "Disulfide (by similarity) · A9–A14", "relaxin-1-backbone"),
      note("Selected canonical human relaxin-1 A and B chains, precursor positions 163–185 and 23–53, respectively. UniProt files all processing boundaries and three disulfides by similarity; not measured native human connectivity or human relaxin-2.", "relaxin-1-backbone"),
    ],
  },
};

export function architectureEdited(slug: string) {
  return (Object.hasOwn(architectureExpansion, slug) || Object.hasOwn(architectureCoverage, slug) || Object.hasOwn(architectureProvenance, slug) || Object.hasOwn(architectureChemistry, slug) || Object.hasOwn(architectureNamed, slug) || Object.hasOwn(architectureTherapeutic, slug) || Object.hasOwn(architectureMature, slug) || Object.hasOwn(architectureNeurotrophic, slug) || Object.hasOwn(architectureFgf, slug) || Object.hasOwn(architectureIgfbp, slug) || Object.hasOwn(architectureGlobin, slug) || Object.hasOwn(architectureRedox, slug) || Object.hasOwn(architectureCarrier, slug) || Object.hasOwn(architectureHematopoietic, slug) || Object.hasOwn(architectureCardiac, slug) || Object.hasOwn(architectureRegulatory, slug) || Object.hasOwn(architectureIdentity, slug)) ? "2026-12-28" : undefined;
}

// Fail closed if a feature loses its cited claim or no longer matches the sequence.
export function architectureFor(compound: Compound) {
  const spec = architecturePilot[compound.slug] ?? architectureExpansion[compound.slug] ?? architectureCoverage[compound.slug] ?? architectureProvenance[compound.slug] ?? architectureChemistry[compound.slug] ?? architectureNamed[compound.slug] ?? architectureTherapeutic[compound.slug] ?? architectureMature[compound.slug] ?? architectureNeurotrophic[compound.slug] ?? architectureFgf[compound.slug] ?? architectureIgfbp[compound.slug] ?? architectureGlobin[compound.slug] ?? architectureRedox[compound.slug] ?? architectureCarrier[compound.slug] ?? architectureHematopoietic[compound.slug] ?? architectureCardiac[compound.slug] ?? architectureRegulatory[compound.slug] ?? architectureIdentity[compound.slug];
  if (!spec) return;
  const provenance = structuralEvidenceFor(compound);
  if ((Object.hasOwn(architectureProvenance, compound.slug) || Object.hasOwn(architectureChemistry, compound.slug) || Object.hasOwn(architectureNamed, compound.slug) || Object.hasOwn(architectureTherapeutic, compound.slug) || Object.hasOwn(architectureMature, compound.slug) || Object.hasOwn(architectureNeurotrophic, compound.slug) || Object.hasOwn(architectureFgf, compound.slug) || Object.hasOwn(architectureIgfbp, compound.slug) || Object.hasOwn(architectureGlobin, compound.slug) || Object.hasOwn(architectureRedox, compound.slug) || Object.hasOwn(architectureCarrier, compound.slug) || Object.hasOwn(architectureHematopoietic, compound.slug) || Object.hasOwn(architectureCardiac, compound.slug) || Object.hasOwn(architectureRegulatory, compound.slug) || Object.hasOwn(architectureIdentity, compound.slug)) && (!provenance ||
    provenance.claim.id !== spec.sequenceClaimId || provenance.massClaimId !== spec.massClaimId)) return;
  const molecular = molecularData(compound);
  const tracks = molecular.chains.length
    ? molecular.chains.map(({ name, sequence }) => ({ name, residues: [...sequence] }))
    : molecular.tokens ? [{ name: "Sequence", residues: molecular.tokens }] : [];
  const claims = citedClaims(compound).filter(c => c.tier === "reference" && !c.placeholder && c.url && c.checkedOn);
  const source = (id: string) => claims.find(c => c.id === id);
  const sequenceClaim = source(spec.sequenceClaimId);
  const massClaim = spec.massClaimId ? source(spec.massClaimId) : undefined;
  const residue = ([chain, position]: Position) => tracks[chain]?.residues[position - 1];
  if (!tracks.length || !sequenceClaim || molecular.sequenceSource?.url !== (sequenceClaim.locator?.url ?? sequenceClaim.url) ||
      (molecular.notation && sequenceClaim.sequence !== molecular.notation && !sequenceClaim.text.includes(molecular.notation)) ||
      tracks.reduce((sum, track) => sum + track.residues.length, 0) !== molecular.count ||
      (spec.massClaimId && (!massClaim || molecular.weight === undefined ||
        molecular.weightSource?.url !== (massClaim.locator?.url ?? massClaim.url) ||
        Number(massClaim.text.match(/molecular weight ([\d.]+) g\/mol/)?.[1]) !== molecular.weight))) return;
  const basis = provenance?.basis;
  if (provenance && basis && (molecular.weight !== provenance.mass || molecular.weightSource?.url !== provenance.massUrl ||
    (basis.kind === "insulin_delta" ? tracks.length !== 2 || tracks[0].residues.length !== 21 || tracks[1].residues.length !== 30 - basis.changes.filter(c => !c.to).length
      : basis.kind === "registry_chains" ? molecular.count !== basis.count || tracks.length !== basis.chains.length || tracks.some((track, index) => track.name !== basis.chains[index].name || track.residues.join("") !== basis.chains[index].sequence)
      : tracks.length !== 1 || molecular.count !== basis.count))) return;
  const backboneClosure = spec.features.filter(f => f.kind === "ring" && f.closure === "backbone");
  if ((provenance?.basis.kind === "cyclic_sequence") !== (backboneClosure.length === 1)) return;
  const conjugates = spec.features.filter(f => f.kind === "conjugate");
  if ((provenance?.basis.kind === "cysteine_conjugate") !== (conjugates.length === 1)) return;
  for (const feature of spec.features) {
    if (!source(feature.claimId)) return;
    if (feature.kind === "bond" && (![ "C", "deamino-Cys" ].includes(residue(feature.from) ?? "") || ![ "C", "deamino-Cys" ].includes(residue(feature.to) ?? ""))) return;
    if (feature.kind === "conjugate" && (provenance?.basis.kind !== "cysteine_conjugate" || !molecular.notation?.endsWith("." + provenance.basis.attached) ||
      feature.at[0] !== 0 || feature.at[1] !== 1 || residue(feature.at) !== feature.residue || feature.attached !== "L-Cys")) return;
    if (feature.kind === "ring") {
      if (feature.closure === "backbone") {
        if (provenance?.basis.kind !== "cyclic_sequence" || !molecular.notation?.startsWith("Cyclo[") ||
          !molecular.notation.endsWith("]") || feature.from[0] !== 0 || feature.to[0] !== 0 ||
          feature.from[1] !== 1 || feature.to[1] !== tracks[0].residues.length) return;
      } else if (feature.from[0] !== feature.to[0] ||
        residue(feature.from) !== "D" || residue(feature.to) !== "K" || !molecular.notation?.includes("Cyclo[")) return;
    }
    if (feature.kind === "marker" && residue(feature.at) !== feature.residue) return;
  }
  // Resolve the earlier cohorts only after the existing chain, feature and mass checks.
  const review = matchBackboneReview(compound.slug, sequenceClaim, massClaim, molecular.weight, tracks);
  if (Object.hasOwn(backboneReviews, compound.slug) && (!review || provenance)) return;
  return { ...spec, cohort: Object.hasOwn(architecturePilot, compound.slug) ? "pilot" as const : Object.hasOwn(architectureExpansion, compound.slug) ? "expansion" as const : Object.hasOwn(architectureCoverage, compound.slug) ? "coverage" as const : Object.hasOwn(architectureProvenance, compound.slug) ? "provenance" as const : Object.hasOwn(architectureChemistry, compound.slug) ? "chemistry" as const : Object.hasOwn(architectureNamed, compound.slug) ? "named" as const : Object.hasOwn(architectureTherapeutic, compound.slug) ? "therapeutic" as const : Object.hasOwn(architectureMature, compound.slug) ? "mature" as const : Object.hasOwn(architectureNeurotrophic, compound.slug) ? "neurotrophic" as const : Object.hasOwn(architectureFgf, compound.slug) ? "fgf" as const : Object.hasOwn(architectureIgfbp, compound.slug) ? "igfbp" as const : Object.hasOwn(architectureGlobin, compound.slug) ? "globin" as const : Object.hasOwn(architectureRedox, compound.slug) ? "redox" as const : Object.hasOwn(architectureCarrier, compound.slug) ? "carrier" as const : Object.hasOwn(architectureHematopoietic, compound.slug) ? "hematopoietic" as const : Object.hasOwn(architectureCardiac, compound.slug) ? "cardiac" as const : Object.hasOwn(architectureRegulatory, compound.slug) ? "regulatory" as const : "identity" as const, provenance: provenance ?? review, tracks, molecular, sequenceClaim, massClaim };
}
