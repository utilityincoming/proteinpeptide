// Mature human peptides. The terminal amide and disulfide are shown separately.
export const pair = [
  { name: "Oxytocin", sequence: "CYIQNCPLG", color: "#70e1cc", receptor: "OTR", partner: "Gq", pdb: "7RYC" },
  { name: "Arginine vasopressin", sequence: "CYFQNCPRG", color: "#ffad78", receptor: "V2", partner: "Gs", pdb: "7KH0" },
] as const;

export const positions = Array.from(pair[0].sequence, (a, i) => ({
  n: i + 1, a, b: pair[1].sequence[i], different: a !== pair[1].sequence[i],
}));
export const differences = positions.filter(p => p.different);
