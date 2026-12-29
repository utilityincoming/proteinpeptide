import { citedClaims, type Compound } from "./compound";
import type { EvidenceSource } from "./evidence-copy";
import { applyInsulinDelta, structuralEvidence, structuralEvidenceFor } from "./structural-provenance";

export const INSULIN_CHAINS = [
  { name: "Chain A", sequence: "GIVEQCCTSICSLYQLENYCN" },
  { name: "Chain B", sequence: "FVNQHLCGSHLVEALYLVCGERGFFYTPKT" },
];

export const LISPRO_CHAINS = [
  INSULIN_CHAINS[0],
  { name: "Chain B", sequence: INSULIN_CHAINS[1].sequence.slice(0, 27) + "KPT" },
];

// Analog positions are numbered on the mature chains. Keep both the
// parent sequence and the cited substitution available in comparisons.
const analogs: Record<string, { id: string; chains: typeof INSULIN_CHAINS }> = {
  "insulin-lispro": { id: "insulin-lispro-identity", chains: LISPRO_CHAINS },
  "insulin-aspart": {
    id: "aspart-b28",
    chains: [INSULIN_CHAINS[0], { name: "Chain B", sequence: INSULIN_CHAINS[1].sequence.slice(0, 27) + "DKT" }],
  },
  "insulin-glargine": {
    id: "glargine-chain",
    chains: [
      { name: "Chain A", sequence: INSULIN_CHAINS[0].sequence.slice(0, 20) + "G" },
      { name: "Chain B", sequence: INSULIN_CHAINS[1].sequence + "RR" },
    ],
  },
};

export const OXYTOCIN_RESIDUES = [
  ["Cys", "Cysteine"], ["Tyr", "Tyrosine"], ["Ile", "Isoleucine"],
  ["Gln", "Glutamine"], ["Asn", "Asparagine"], ["Cys", "Cysteine"],
  ["Pro", "Proline"], ["Leu", "Leucine"], ["Gly", "Glycine"],
];

export const insulinSequenceSource = {
  tier: "reference",
  source: "RCSB PDB 3I40",
  date: "",
  url: "https://www.rcsb.org/structure/3I40",
} as const;

export const oxytocinSequenceSource = {
  tier: "reference",
  source: "PubChem CID 439302",
  date: "",
  url: "https://pubchem.ncbi.nlm.nih.gov/compound/439302",
} as const;

const aminoAcids: Record<string, string> = {
  Ala: "A", Arg: "R", Asn: "N", Asp: "D", Cys: "C", Gln: "Q", Glu: "E", Gly: "G",
  His: "H", Ile: "I", Leu: "L", Lys: "K", Met: "M", Phe: "F", Pro: "P", Ser: "S",
  Thr: "T", Trp: "W", Tyr: "Y", Val: "V",
};

// Preserve stereochemistry and nonstandard monomers as single residue tokens.
function parseNotation(notation?: string) {
  if (!notation) return;
  const backbone = notation.replace(/^(?:H|Ac)-/, "").replace(/-(?:OH|NH2|NH-Et)$/, "");
  const linear = backbone.replace(/Cyclo\[([^\[\]]+)\]/, "$1");
  const parts = linear.match(/D-2-methyl-Trp|D-2-Nal|D-Ser\(tBu\)|D-His\(Bn\)|D-4-Cl-Phe|D-3-Pal|D-Cit|D-hArg\(Et2\)|hArg\(Et2\)|Hyp\(AEC\)|Tyr\(Bn\)|AzaGly|Phg|deamino-Cys|D-Cys|D-Arg|D-Trp|D-Phe|D-Ala|D-Leu|Thr-ol|pGlu|Ac4c|αMeLeu|β-Nal|[A-Z][a-z]{2}/g);
  if (!parts || parts.join("-") !== linear) return;
  const modified = ["deamino-Cys", "D-Cys", "D-Arg", "Aib", "Ac4c", "D-Ala", "αMeLeu", "Nle", "β-Nal", "D-2-methyl-Trp", "D-2-Nal", "D-Trp", "D-Phe", "D-Leu", "pGlu", "Thr-ol", "D-Ser(tBu)", "D-His(Bn)", "AzaGly", "D-4-Cl-Phe", "D-3-Pal", "D-Cit", "D-hArg(Et2)", "hArg(Et2)", "Hyp(AEC)", "Phg", "Tyr(Bn)"];
  if (!parts.every(part => Object.hasOwn(aminoAcids, part) || modified.includes(part))) return;
  return parts;
}

function sourceDetails(source?: EvidenceSource & { locator?: { url: string } }): EvidenceSource | undefined {
  if (!source) return undefined;
  const { tier, source: name, date, url, placeholder } = source;
  return { tier, source: name, date, url: source.locator?.url ?? url, placeholder };
}

export function identitySources(compound: Compound) {
  return citedClaims(compound).filter(claim =>
    !claim.placeholder && claim.url && (claim.tier === "reference" || claim.identityObservation)
  );
}

// These product records cite a different, native parent-protein precursor.
// Keep their existing numeric field for compatibility, but never call it the product's precursor.
const parentPrecursors: Readonly<Record<string, { claimId: string; label: string }>> = {
  palifermin: { claimId: "palifermin-uniprot", label: "Parent FGF7 precursor" },
  becaplermin: { claimId: "becaplermin-uniprot", label: "Parent PDGF-B precursor" },
};

export function molecularData(compound: Compound) {
  const claims = citedClaims(compound).filter((claim) => claim.tier === "reference" && !claim.placeholder);
  const filed = structuralEvidenceFor(compound);
  // Use the verified form-specific mass claim when an older registry record conflicts with the product label.
  const registry = (filed ? claims.find(claim => claim.id === filed.massClaimId && /molecular weight/i.test(claim.text)) : undefined) ?? claims.find((claim) => /molecular weight|sequence recorded there/i.test(claim.text));
  const text = (filed?.basis.kind === "mature_chain" || filed?.basis.kind === "registry_chains") ? "" : registry?.text ?? "";
  const formula = text.match(/molecular formula ([A-Za-z0-9]+),/)?.[1];
  const mass = text.match(/molecular weight ([\d.]+) g\/mol/)?.[1];
  // A separately checked molecule-specific registry/label passage takes precedence over older notation-only claims.
  const sequenceClaim = (filed?.claim.sequence ? claims.find(claim => claim.id === filed.claim.id) : undefined) ?? claims.find((claim) => claim.sequence &&
    (claim.id !== structuralEvidence[compound.slug]?.claim.id || filed));
  const notation = sequenceClaim?.sequence ?? (compound.slug === "oxytocin"
    ? OXYTOCIN_RESIDUES.map(([symbol]) => symbol).join("-")
    : text.match(/The sequence recorded there is ([^.]+)\./)?.[1]);
  // A chemically attached L-cysteine is not a sequential peptide residue. Only the exact filed conjugate may be split.
  const attached = filed?.basis.kind === "cysteine_conjugate" ? "." + filed.basis.attached : undefined;
  const backboneNotation = attached && notation?.endsWith(attached) ? notation.slice(0, -attached.length) : notation;
  const residues = backboneNotation?.replace(/^H-|-(?:OH|NH2)$/g, "").split("-") ?? [];
  // A modified residue or bond notation stays in its original form.
  const standard = residues.length > 0 && residues.every((residue) => Object.hasOwn(aminoAcids, residue));
  const delta = filed?.basis.kind === "insulin_delta" ? applyInsulinDelta(INSULIN_CHAINS[1].sequence, filed.basis.changes) : undefined;
  const analog = delta && filed ? { id: filed.claim.id, chains: [INSULIN_CHAINS[0], { name: "Chain B", sequence: delta }] } : analogs[compound.slug];
  const chains = filed?.basis.kind === "registry_chains" ? filed.basis.chains.map(chain => ({ ...chain }))
    : compound.slug === "insulin" ? INSULIN_CHAINS
    : analog ? analog.chains
    : standard ? [{ name: "Sequence", sequence: residues.map((residue) => aminoAcids[residue]).join("") }]
    : [];
  const sequenceSource = compound.slug === "insulin" ? claims.find((claim) => claim.id === "insulin-uniprot")
    : analog ? claims.find((claim) => claim.id === analog.id)
    : compound.slug === "oxytocin" ? sequenceClaim ?? oxytocinSequenceSource
    : notation ? sequenceClaim ?? registry : undefined;
  // A registry precursor can differ from the molecule named on the page.
  const precursorClaim = claims.find(c => /precursor length (\d+) amino acids/i.test(c.text));
  const precursorCount = precursorClaim?.text.match(/precursor length (\d+) amino acids/i)?.[1];
  const parent = parentPrecursors[compound.slug];
  const isParent = !!parent && parent.claimId === precursorClaim?.id;
  const precursorReference = precursorClaim && precursorCount && precursorClaim.checkedOn && precursorClaim.url ? {
    count: Number(precursorCount),
    kind: isParent ? "parent_protein" as const : filed?.basis.kind === "mature_chain" ? "mapped_precursor" as const : "reported_precursor" as const,
    label: isParent ? parent.label : "Registry precursor",
    claimId: precursorClaim.id,
    source: sourceDetails(precursorClaim)!,
  } : undefined;
  const countPattern = /\b(\d+)(?:-(?:amino-acid|residue) (?:sequence|secreted protein|erythropoiesis-stimulating protein)| residues\.)/;
  const residueLabels = parseNotation(backboneNotation);
  const tokens = residueLabels?.map(part => aminoAcids[part] ?? part);
  const countSource = chains.length || tokens?.length
    ? sequenceSource
    : claims.find((claim) => countPattern.test(claim.text));
  const explicitCount = countSource && "text" in countSource ? countSource.text.match(countPattern)?.[1] : undefined;
  const count = chains.length ? chains.reduce((sum, chain) => sum + chain.sequence.length, 0)
    : tokens?.length ?? (explicitCount ? Number(explicitCount) : undefined);
  return {
    precursorCount: precursorCount ? Number(precursorCount) : undefined, precursorReference,
    formula, weight: mass === undefined ? undefined : Number(mass), notation, chains, count, tokens, residueLabels,
    formulaSource: formula ? sourceDetails(registry) : undefined,
    weightSource: mass ? sourceDetails(registry) : undefined,
    sequenceSource: sourceDetails(sequenceSource),
    countBasis: attached && tokens?.length ? "Counted from peptide backbone; attached L-cysteine excluded" : chains.length || tokens?.length ? "Counted from sequence"
      : countSource && "text" in countSource && countSource.text.includes("a span of ")
        ? "Calculated from chain positions" : "Reported in reference",
    countSource: sourceDetails(countSource),
  };
}
