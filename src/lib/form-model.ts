export const formBases = {
  mature_chain: "Mapped mature chain",
  reviewed_chains: "Reviewed insulin chains",
  registry_chains: "Registry-defined chains",
  insulin_delta: "Mature insulin chain edits",
  sequence: "Filed sequence notation",
  cyclic_sequence: "Closed backbone notation",
  cysteine_conjugate: "Cysteine-conjugated backbone",
  earlier_reference: "Other filed backbone reference",
} as const;
export type FormBasis = keyof typeof formBases;
export type FormSource = { claimId: string; label: string; url: string; date: string; checkedOn: string; scope?: string; locator?: { label: string; url: string } };
export type FormRow = {
  slug: string; name: string; aliases: string[]; family: string;
  form?: string; basis: FormBasis; numbering: string;
  chains: { name: string; residues: number }[]; residueCount: number; sequenceSource: FormSource;
  precursor?: { count: number; kind: "parent_protein" | "mapped_precursor" | "reported_precursor"; label: string; source: FormSource };
  mapping?: { start: number; end: number; precursorCount: number; source: FormSource };
  insulinEdits?: { position: number; from: string; to: string }[];
  attachedGroup?: string;
  mass?: { value: number; source: FormSource };
  notes: { label: string; source: FormSource }[];
};
export type FormRelationship = {
  from: string; to: string; label: string; summary: string;
  sources: { slug: string; source: FormSource }[]; comparisonPath?: string;
};
export type FormDataset = {
  schemaVersion: 1; recordCount: number;
  bases: { basis: FormBasis; records: number }[];
  records: FormRow[]; relationships: FormRelationship[];
};

export function filterForms(rows: readonly FormRow[], basis: FormBasis | "", family: string, query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return rows.filter(row => (!basis || row.basis === basis) && (!family || row.family === family) &&
    terms.every(term => [row.name, row.slug, ...row.aliases, row.form ?? "", row.numbering, row.precursor?.label ?? ""].join(" ").toLowerCase().includes(term)));
}

export function formRelationship(relationships: readonly FormRelationship[], first: string, second: string) {
  return relationships.find(item => (item.from === first && item.to === second) || (item.from === second && item.to === first));
}
