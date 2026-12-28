import { citedClaims, type Claim, type Compound } from "./compound";

type Change = { position: number; from: string; to: string };
type Basis = { kind: "insulin_delta"; changes: readonly Change[] } | { kind: "sequence"; count: number };
type Source = Claim & { checkedOn: string; locator: { label: string; url: string }; scope: string };
type StructuralEvidence = {
  form: string;
  basis: Basis;
  revision: "versioned" | "dated";
  claim: Source;
  massClaimId: string;
  massUrl: string;
  mass: number;
};

const checkedOn = "2026-12-28";

function label(id: string, product: string, setid: string, date: string, section: string, text: string,
  sequence?: string, version?: number): Source {
  const url = version
    ? `https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=${setid}&version=${version}`
    : `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${setid}`;
  return {
    id, tier: "reference", source: `DailyMed, ${product}, ${section}.${version ? ` SPL version ${version}.` : " Dated label."}`,
    date, checkedOn, url, locator: { label: section, url },
    scope: `${section}; molecule-specific chemical identity and backbone`,
    text, ...(sequence ? { sequence } : {}),
  };
}

/**
 * Reviewed transcriptions, not generated sequences or live source assertions.
 * A dated label is not an immutable archive; never invent a verified version.
 * Parent-relative changes use mature insulin B-chain coordinates, not precursor
 * numbering. An empty replacement is a deletion, never a residue.
 */
export const structuralEvidence: Readonly<Record<string, StructuralEvidence>> = {
  "insulin-glulisine": {
    form: "Insulin glulisine, mature modified insulin",
    basis: { kind: "insulin_delta", changes: [{ position: 3, from: "N", to: "K" }, { position: 29, from: "K", to: "E" }] },
    revision: "versioned", massClaimId: "insulin-glulisine-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/168324398", mass: 5823,
    claim: label("glulisine-backbone", "Apidra (insulin glulisine)", "e7af6a7a-8046-4fb4-9979-4ec4230b23aa", "2025-11-25", "Section 11 · Description",
      "Relative to human insulin, the label specifies Lys at B3 instead of Asn and Glu at B29 instead of Lys. It reports 5.823 kDa for insulin glulisine.", undefined, 28),
  },
  "insulin-detemir": {
    form: "Insulin detemir, modified peptide including the B29 lipid",
    basis: { kind: "insulin_delta", changes: [{ position: 30, from: "T", to: "" }] },
    revision: "dated", massClaimId: "insulin-detemir-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/16137271", mass: 5917,
    claim: label("detemir-backbone", "Levemir (insulin detemir)", "82192527-99aa-4b53-8ce9-9173668d309c", "2024-10-09", "Section 11 · Description",
      "The label describes loss of Thr at B30 and attachment of a C14 fatty acid at B29 of human insulin. It reports 5.917 kDa for detemir."),
  },
  "insulin-degludec": {
    form: "Insulin degludec, modified peptide including the B29 lipid linker",
    basis: { kind: "insulin_delta", changes: [{ position: 30, from: "T", to: "" }] },
    revision: "dated", massClaimId: "insulin-degludec-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/118984462", mass: 6104,
    claim: label("degludec-backbone", "Tresiba (insulin degludec)", "84197351-cb71-4282-8217-13103404a2b4", "2023-12-12", "Section 11 · Description",
      "The label specifies deletion of human insulin B30 Thr and a C16 diacid linked through gamma-glutamate to B29 Lys. It reports 6.104 kDa for degludec."),
  },
  leuprolide: {
    form: "Leuprolide free peptide, excluding acetate",
    basis: { kind: "sequence", count: 9 },
    revision: "dated", massClaimId: "leuprolide-identity", massUrl: "https://gsrs.ncats.nih.gov/api/v1/substances/105f0ac9-a55c-4d1e-bdae-9f01145a039a?view=full", mass: 1209.4,
    claim: label("leuprolide-backbone", "Leuprolide acetate injection (Meitheal)", "d6bd26bd-b8d8-4c5a-bc5c-7b8a1efaa584", "2026-04-23", "Description",
      "The chemical name in the label identifies a nine-residue moiety with N-terminal pyroglutamate, D-Leu at position 6 and an N-ethyl prolinamide terminus. Acetate is excluded from this backbone.",
      "pGlu-His-Trp-Ser-Tyr-D-Leu-Leu-Arg-Pro-NH-Et"),
  },
  triptorelin: {
    form: "Triptorelin free peptide, excluding pamoate",
    basis: { kind: "sequence", count: 10 },
    revision: "versioned", massClaimId: "triptorelin-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/25074470", mass: 1311.4,
    claim: label("triptorelin-backbone", "Trelstar (triptorelin pamoate)", "b1b84d62-a369-a4b7-5c41-dd1f553a18f3", "2026-06-30", "Section 11 · Description",
      "The chemical name describes ten residues starting with pyroglutamate, D-Trp at position 6 and glycinamide at the C-terminus. The reported 1699.9 g/mol is the pamoate salt, not the free peptide.",
      "pGlu-His-Trp-Ser-Tyr-D-Trp-Leu-Arg-Pro-Gly-NH2", 20),
  },
  octreotide: {
    form: "Octreotide free peptide, excluding acetate",
    basis: { kind: "sequence", count: 8 },
    revision: "dated", massClaimId: "octreotide-backbone", massUrl: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01962c67-e551-47b6-a276-e1ae1860d2a4", mass: 1019.3,
    claim: label("octreotide-backbone", "Octreotide acetate injection (Meitheal)", "01962c67-e551-47b6-a276-e1ae1860d2a4", "2025-01-16", "Section 11 · Description",
      "The chemical name identifies D-Phe1, D-Trp4, the Cys2–Cys7 disulfide and terminal threoninol. The label states a free-peptide molecular formula C49H66N10O10S2, molecular weight 1019.3 g/mol.",
      "H-D-Phe-Cys-Phe-D-Trp-Lys-Thr-Cys-Thr-ol"),
  },
  lanreotide: {
    form: "Lanreotide free peptide, excluding acetate",
    basis: { kind: "sequence", count: 8 },
    revision: "versioned", massClaimId: "lanreotide-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/6918011", mass: 1096.3,
    claim: label("lanreotide-backbone", "Somatuline Depot (lanreotide acetate)", "6e4a41fd-a753-4362-87ee-8cc56ed3660d", "2024-10-11", "Section 11 · Description",
      "The cyclic eight-residue chemical name identifies D-2-naphthylalanine at position 1, D-Trp4, a Cys2–Cys7 disulfide and terminal threoninamide. The label reports 1096.34 for the base; the filed registry rounds this to 1096.3 g/mol.",
      "H-D-2-Nal-Cys-Tyr-D-Trp-Lys-Val-Cys-Thr-NH2", 16),
  },
};

/** Claims are filed from the same reviewed manifest rather than copied twice. */
export function structuralClaims(slug: string): Source[] {
  const entry = structuralEvidence[slug];
  return entry ? [entry.claim] : [];
}

/** Reject changed or missing passage evidence; the existing review date is not a substitute. */
export function structuralEvidenceFor(compound: Compound) {
  const entry = structuralEvidence[compound.slug];
  if (!entry) return;
  const expected = entry.claim;
  const claim = citedClaims(compound).find(c => c.id === expected.id);
  if (!claim || claim.placeholder || claim.tier !== "reference" ||
      claim.source !== expected.source || claim.date !== expected.date || claim.checkedOn !== expected.checkedOn ||
      claim.url !== expected.url || claim.locator?.url !== expected.locator.url ||
      claim.locator?.label !== expected.locator.label || claim.scope !== expected.scope ||
      claim.sequence !== expected.sequence || claim.text !== expected.text) return;
  return entry;
}

export const insulinParentClaim = "insulin-uniprot";

/** Apply an explicitly filed delta only to its expected mature B chain. */
export function applyInsulinDelta(sequence: string, changes: readonly Change[]) {
  const positions = new Set<number>();
  if (sequence.length !== 30 || !changes.length) return;
  for (const { position, from, to } of changes) {
    if (!Number.isInteger(position) || positions.has(position) || sequence[position - 1] !== from ||
      !/^[ACDEFGHIKLMNPQRSTVWY]?$/.test(to) || from === to) return;
    positions.add(position);
  }
  const residues = [...sequence];
  for (const { position, to } of changes) residues[position - 1] = to;
  return residues.join("");
}

/** A bounded editorial queue, not claims of absent scientific evidence. */
export const structuralReviewQueue = {
  goserelin: "Verify modified terminal group and full sequence.",
  histrelin: "Verify nonstandard residue and C-terminal modification.",
  nafarelin: "Verify complete sequence and residue stereochemistry.",
  cetrorelix: "File full sequence with explicit nonstandard token definitions.",
  ganirelix: "File full sequence with explicit nonstandard token definitions.",
  pasireotide: "Verify cyclic backbone, unusual side chains and ring closure before rendering.",
} as const;
