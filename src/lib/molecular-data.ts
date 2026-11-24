import { citedClaims, type Compound } from "./compound";

export const INSULIN_CHAINS = [
  { name: "Chain A", sequence: "GIVEQCCTSICSLYQLENYCN" },
  { name: "Chain B", sequence: "FVNQHLCGSHLVEALYLVCGERGFFYTPKA" },
];

export const OXYTOCIN_RESIDUES = [
  ["Cys", "Cysteine"], ["Tyr", "Tyrosine"], ["Ile", "Isoleucine"],
  ["Gln", "Glutamine"], ["Asn", "Asparagine"], ["Cys", "Cysteine"],
  ["Pro", "Proline"], ["Leu", "Leucine"], ["Gly", "Glycine"],
];

const aminoAcids: Record<string, string> = {
  Ala: "A", Arg: "R", Asn: "N", Asp: "D", Cys: "C", Gln: "Q", Glu: "E", Gly: "G",
  His: "H", Ile: "I", Leu: "L", Lys: "K", Met: "M", Phe: "F", Pro: "P", Ser: "S",
  Thr: "T", Trp: "W", Tyr: "Y", Val: "V",
};

export function molecularData(compound: Compound) {
  const claims = citedClaims(compound).filter((claim) => claim.tier === "reference" && !claim.placeholder);
  const registry = claims.find((claim) => /molecular weight|sequence recorded there/i.test(claim.text));
  const text = registry?.text ?? "";
  const formula = text.match(/molecular formula ([A-Za-z0-9]+),/)?.[1];
  const mass = text.match(/molecular weight ([\d.]+) g\/mol/)?.[1];
  const notation = compound.slug === "oxytocin"
    ? OXYTOCIN_RESIDUES.map(([symbol]) => symbol).join("-")
    : text.match(/The sequence recorded there is ([^.]+)\./)?.[1];
  const residues = notation?.replace(/^H-|-(?:OH|NH2)$/g, "").split("-") ?? [];
  // A modified residue or bond notation stays in its original form.
  const standard = residues.length > 0 && residues.every((residue) => Object.hasOwn(aminoAcids, residue));
  const chains = compound.slug === "insulin" ? INSULIN_CHAINS
    : standard ? [{ name: "Sequence", sequence: residues.map((residue) => aminoAcids[residue]).join("") }]
    : [];
  const explicitCount = claims.map((claim) => claim.text.match(/\b(\d+)(?:-(?:amino-acid|residue) (?:sequence|secreted protein)| residues\.)/)?.[1]).find(Boolean);
  const count = chains.length ? chains.reduce((sum, chain) => sum + chain.sequence.length, 0)
    : explicitCount ? Number(explicitCount) : undefined;
  return { formula, weight: mass === undefined ? undefined : Number(mass), notation, chains, count };
}
