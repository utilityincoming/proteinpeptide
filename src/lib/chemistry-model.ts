export const chemistryCategories = {
  intra_disulfide: "Intrachain disulfide links",
  inter_disulfide: "Interchain disulfide links",
  interchain_site: "Filed interchain sites",
  head_to_tail: "Head-to-tail closure",
  side_chain: "Side-chain cyclization",
  conjugation: "Covalently attached groups",
  terminal: "Terminal chemistry and annotations",
  nonstandard: "Nonstandard residue tokens",
  glycosylation: "Filed glycosylation sites",
  phosphorylation: "Filed phosphorylation annotations",
} as const;
export type ChemistryCategory = keyof typeof chemistryCategories;
export type ChemistryPosition = { chain: string; position: number };
export type ChemistryObservation = {
  category: ChemistryCategory; label: string; claimId: string; positions: ChemistryPosition[];
  format: "annotation" | "notation" | "token"; token?: string;
};
export type ChemistrySource = { id: string; source: string; url: string; date: string; checkedOn: string; scope?: string; locator?: { label: string; url: string } };
export type ChemistryRecord = {
  slug: string; name: string; aliases: string[]; family: string; numbering: string; form?: string;
  chainCount: number; residueCount: number; observations: ChemistryObservation[];
  notes: { label: string; claimId: string }[]; sources: ChemistrySource[];
};
export type ChemistryDataset = {
  schemaVersion: 1; recordCount: number; categories: { category: ChemistryCategory; records: number }[]; records: ChemistryRecord[];
};

export function filterChemistry(records: readonly ChemistryRecord[], category: ChemistryCategory | "", family: string, query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return records.filter(record => {
    if (family && record.family !== family) return false;
    const observations = record.observations.filter(item => !category || item.category === category);
    if (category && !observations.length) return false;
    const text = [record.name, record.slug, ...record.aliases, ...observations.flatMap(item => [item.label, item.token ?? ""])].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });
}
