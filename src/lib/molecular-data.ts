import { citedClaims, type Compound } from "./compound";
import type { EvidenceSource } from "./evidence-copy";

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

// Match complete monomers longest first so e.g. Thr-ol cannot split into Thr and a suffix.
const monomers = [
  ...Object.keys(aminoAcids), "Aib", "Ac4c", "D-Ala", "αMeLeu", "Nle", "β-Nal",
  "D-2-methyl-Trp", "D-2-Nal", "D-Trp", "D-Phe", "D-4-ClPhe", "D-3-Pal", "D-Cit",
  "D-hArg(Et2)", "hArg(Et2)", "pGlu", "D-Leu", "D-His(Bzl)", "D-Ser(tBu)", "Azgly",
  "Mpa", "D-Arg", "D-Cys", "Thr-ol", "Pro(4-Aec)", "Phg", "Tyr(Bzl)",
].sort((a,b) => b.length - a.length);

function parseNotation(notation?: string) {
  if (!notation) return;
  let remaining = notation.replace(/^(?:H|Ac)-/, "").replace(/-(?:OH|NH2|NHEt)$/, "")
    .replace(/Cyclo\[([^\[\]]+)\]/, "$1");
  const tokens: string[] = [];
  while (remaining) {
    const token = monomers.find(t => remaining === t || remaining.startsWith(t + "-"));
    if (!token) return;
    tokens.push(aminoAcids[token] ?? token);
    remaining = remaining.slice(token.length + 1);
  }
  return tokens;
}

function sourceDetails(source?: EvidenceSource & { locator?: { url: string } }): EvidenceSource | undefined {
  if (!source) return undefined;
  const { tier, source: name, date, url, placeholder } = source;
  return { tier, source: name, date, url: source.locator?.url ?? url, placeholder };
}

export function molecularData(compound: Compound) {
  const claims = citedClaims(compound).filter((claim) => claim.tier === "reference" && !claim.placeholder);
  const registry = claims.find((claim) => /molecular weight|sequence recorded there/i.test(claim.text));
  const text = registry?.text ?? "";
  const formula = text.match(/molecular formula ([A-Za-z0-9]+),/)?.[1];
  const mass = text.match(/molecular weight ([\d.]+) g\/mol/)?.[1];
  const sequenceClaim = claims.find((claim) => claim.sequence);
  const notation = sequenceClaim?.sequence ?? (compound.slug === "oxytocin"
    ? OXYTOCIN_RESIDUES.map(([symbol]) => symbol).join("-")
    : text.match(/The sequence recorded there is ([^.]+)\./)?.[1]);
  const residues = notation?.replace(/^H-|-(?:OH|NH2)$/g, "").split("-") ?? [];
  // A modified residue or bond notation stays in its original form.
  const standard = residues.length > 0 && residues.every((residue) => Object.hasOwn(aminoAcids, residue));
  const analog = analogs[compound.slug];
  const chainClaim = claims.find(claim => claim.chains?.length);
  const chains = chainClaim?.chains ?? (compound.slug === "insulin" ? INSULIN_CHAINS
    : analog ? analog.chains
    : standard ? [{ name: "Sequence", sequence: residues.map((residue) => aminoAcids[residue]).join("") }]
    : []);
  const sequenceSource = chainClaim ?? (compound.slug === "insulin" ? claims.find((claim) => claim.id === "insulin-uniprot")
    : analog ? claims.find((claim) => claim.id === analog.id)
    : compound.slug === "oxytocin" ? sequenceClaim ?? oxytocinSequenceSource
    : notation ? sequenceClaim ?? registry : undefined);
  const countPattern = /\b(\d+)(?:-(?:amino-acid|residue) (?:sequence|secreted protein)| residues\.)/;
  const tokens = parseNotation(notation);
  const countSource = chains.length || tokens?.length
    ? sequenceSource
    : claims.find((claim) => countPattern.test(claim.text));
  const explicitCount = countSource && "text" in countSource ? countSource.text.match(countPattern)?.[1] : undefined;
  const count = chains.length ? chains.reduce((sum, chain) => sum + chain.sequence.length, 0)
    : tokens?.length ?? (explicitCount ? Number(explicitCount) : undefined);
  return {
    formula, weight: mass === undefined ? undefined : Number(mass), notation, chains, count, tokens,
    formulaSource: formula ? sourceDetails(registry) : undefined,
    weightSource: mass ? sourceDetails(registry) : undefined,
    sequenceSource: sourceDetails(sequenceSource),
    countBasis: chains.length || tokens?.length ? "Counted from sequence" : "Reported in reference",
    countSource: sourceDetails(countSource),
  };
}
