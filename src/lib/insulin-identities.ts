export const insulinIdentities = {
  insulin: {
    form: "Mature human insulin, with A and B chains",
    identifier: "UniProtKB P01308",
    url: "https://www.uniprot.org/uniprotkb/P01308/entry",
    numbering: "A1–A21 and B1–B30 are mature-chain positions. In the UniProt precursor record, they correspond to positions 90–110 and 25–54, respectively.",
    terms: "Human insulin is a molecule name. INS is the gene symbol. Humulin R is the product cited in the clinical entry.",
    claimId: "insulin-uniprot",
  },
  "insulin-lispro": {
    form: "Mature insulin lispro, with A and B chains",
    identifier: "UNII GFX7QIS1II",
    url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132438",
    numbering: "A1–A21 and B1–B30 are mature-chain positions. Positions B28 and B29 are lysine and proline, respectively.",
    terms: "Insulin lispro is the molecule name. Humalog is the product cited in this record.",
    claimId: "insulin-lispro-identity",
  },
} as const;
