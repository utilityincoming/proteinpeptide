import {
  CLASS_META,
  type Compound,
  type MolecularClass,
  isStub,
} from "./compound";

/**
 * Catalog.
 *
 * Protein entries carry registry identity (UniProtKB) so they can be read
 * beside any peptide under the same claim rule. Clinical lines for approved
 * biologics stay labeled placeholders until a specific label is checked.
 * Human growth hormone citations are still placeholders throughout.
 */
export const compounds: Compound[] = [
  {
    slug: "hgh",
    name: "Human growth hormone",
    aliases: ["HGH", "somatotropin", "somatropin", "GH1"],
    kind: "protein",
    molecularClass: "growth_hormone_family",
    overview:
      "Recombinant and pituitary human growth hormone are treated here as one compound page. Somatropin is the recombinant form used in approved products. The claims below are limited to reference identity and clinical use; each citation is still a placeholder pending a checked quotation.",
    claims: [
      {
        id: "hgh-uniprot-identity",
        tier: "reference",
        text: "Human growth hormone is the product of GH1, recorded as a 191-residue secreted protein of the anterior pituitary.",
        source:
          "Placeholder citation — UniProtKB P01241 (somatotropin). Confirm the accession text and revision date before treating this sentence as quoted.",
        date: "2024-01-24",
        url: "https://www.uniprot.org/uniprotkb/P01241/entry",
        placeholder: true,
      },
      {
        id: "hgh-somatropin-name",
        tier: "reference",
        text: "Somatropin is the established name for recombinant human growth hormone with the native 191-amino-acid sequence.",
        source:
          "Placeholder citation — USP / FDA established name for somatropin. Confirm the monograph or label wording and its date.",
        date: "2019-03-01",
        placeholder: true,
      },
      {
        id: "hgh-pediatric-ghd",
        tier: "clinical",
        text: "Somatropin is approved to treat growth failure in children with growth hormone deficiency.",
        source:
          "Placeholder citation — FDA prescribing information for a somatropin product (pediatric growth hormone deficiency indication). Confirm the specific label, revision date, and URL.",
        date: "2019-06-01",
        placeholder: true,
      },
      {
        id: "hgh-adult-ghd",
        tier: "clinical",
        text: "Somatropin is approved as replacement therapy in adults with growth hormone deficiency.",
        source:
          "Placeholder citation — FDA prescribing information for a somatropin product (adult growth hormone deficiency indication). Confirm the specific label, revision date, and URL.",
        date: "2019-06-01",
        placeholder: true,
      },
    ],
  },
  {
    slug: "igf-1",
    name: "IGF-1",
    aliases: ["insulin-like growth factor 1", "somatomedin C", "mecasermin"],
    kind: "protein",
    molecularClass: "growth_hormone_family",
    overview:
      "IGF-1 is recorded here as the protein, with mecasermin named as the recombinant form used in an approved product. The clinical line is still a placeholder.",
    claims: [
      {
        id: "igf1-uniprot",
        tier: "reference",
        text: "IGF-1 is the product of IGF1, a secreted member of the insulin family. The mature chain is 70 residues.",
        source: "UniProtKB P05019 (IGF1). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P05019/entry",
      },
      {
        id: "igf1-mecasermin",
        tier: "clinical",
        text: "Mecasermin, recombinant IGF-1, is approved for growth failure in children with severe primary IGF-1 deficiency.",
        source:
          "Placeholder citation — FDA prescribing information for Increlex (mecasermin). Confirm the indication wording, revision date, and URL.",
        date: "2005-08-30",
        placeholder: true,
      },
    ],
  },
  {
    slug: "tesamorelin",
    name: "Tesamorelin",
    aliases: ["Egrifta"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    overview:
      "Tesamorelin is a synthetic analog of growth-hormone-releasing hormone, filed beside growth hormone rather than as a form of it. The approval line is still a placeholder pending a checked label.",
    claims: [
      {
        id: "tesamorelin-identity",
        tier: "reference",
        text: "Tesamorelin is a synthetic analog of human GHRH, not the growth hormone protein itself.",
        source:
          "Placeholder citation — FDA label for Egrifta (tesamorelin), description of the drug substance. Confirm the wording and URL.",
        date: "2019-07-01",
        placeholder: true,
      },
      {
        id: "tesamorelin-indication",
        tier: "clinical",
        text: "Tesamorelin is approved to reduce excess abdominal fat in adults with HIV-associated lipodystrophy.",
        source:
          "Placeholder citation — FDA prescribing information for Egrifta. Confirm the indication wording, revision date, and URL.",
        date: "2010-11-01",
        placeholder: true,
      },
    ],
  },
  {
    slug: "octreotide",
    name: "Octreotide",
    aliases: ["Sandostatin"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    overview:
      "Octreotide is a synthetic somatostatin analog. It is filed with growth hormone because it suppresses GH release, the opposite action of tesamorelin. Both the identity line and the approval line are still placeholders.",
    claims: [
      {
        id: "octreotide-identity",
        tier: "reference",
        text: "Octreotide is an eight-residue synthetic analog of somatostatin, not a fragment of growth hormone.",
        source:
          "Placeholder citation — FDA label for Sandostatin (octreotide acetate), drug-substance description. Confirm the sequence wording and URL.",
        date: "2019-04-01",
        placeholder: true,
      },
      {
        id: "octreotide-acromegaly",
        tier: "clinical",
        text: "Octreotide is approved for the treatment of acromegaly.",
        source:
          "Placeholder citation — FDA prescribing information for Sandostatin. Confirm the indication wording, revision date, and URL.",
        date: "1988-10-21",
        placeholder: true,
      },
    ],
  },
  {
    slug: "insulin",
    name: "Insulin",
    aliases: ["human insulin", "INS"],
    kind: "protein",
    molecularClass: "metabolic",
    overview:
      "Human insulin is recorded as the protein product of INS. The clinical line names the recombinant drug class and is still a placeholder pending a checked label.",
    claims: [
      {
        id: "insulin-uniprot",
        tier: "reference",
        text: "Human insulin is the product of INS. The mature hormone is an A chain of 21 residues and a B chain of 30 residues, joined by disulfide bonds.",
        source: "UniProtKB P01308 (INS). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P01308/entry",
      },
      {
        id: "insulin-humulin",
        tier: "clinical",
        text: "Recombinant human insulin is approved for the treatment of diabetes mellitus.",
        source:
          "Placeholder citation — FDA approval of Humulin (recombinant human insulin). Confirm the approval document and URL.",
        date: "1982-10-28",
        placeholder: true,
      },
    ],
  },
  {
    slug: "semaglutide",
    name: "Semaglutide",
    aliases: ["Ozempic", "Wegovy"],
    kind: "peptide",
    molecularClass: "metabolic",
    overview:
      "Semaglutide is a modified GLP-1 analog, filed beside insulin as a metabolic peptide. The weight-loss figure is cited to the STEP 1 trial. The chemical description is still a placeholder.",
    claims: [
      {
        id: "semaglutide-identity",
        tier: "reference",
        text: "Semaglutide is a long-acting analog of human GLP-1, modified so that it is not the native peptide.",
        source:
          "Placeholder citation — FDA prescribing information for semaglutide, drug-substance description. Confirm the wording and URL.",
        date: "2021-06-04",
        placeholder: true,
      },
      {
        id: "semaglutide-step1",
        tier: "clinical",
        text: "In adults with obesity, once-weekly semaglutide produced a mean body-weight change of about −14.9% at 68 weeks, compared with about −2.4% on placebo (STEP 1).",
        source: "Wilding et al., 2021, New England Journal of Medicine. STEP 1.",
        date: "2021-03-18",
        url: "https://pubmed.ncbi.nlm.nih.gov/33567185/",
      },
    ],
  },
  {
    slug: "epo",
    name: "Erythropoietin",
    aliases: ["EPO", "epoetin"],
    kind: "protein",
    molecularClass: "hematopoietic",
    overview:
      "Erythropoietin is recorded as the glycoprotein product of EPO. The clinical line for epoetin alfa is still a placeholder.",
    claims: [
      {
        id: "epo-uniprot",
        tier: "reference",
        text: "Erythropoietin is the product of EPO, a secreted glycoprotein that regulates erythrocyte production.",
        source: "UniProtKB P01588 (EPO). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P01588/entry",
      },
      {
        id: "epo-epoetin",
        tier: "clinical",
        text: "Epoetin alfa, recombinant erythropoietin, is approved for anemia associated with chronic kidney disease.",
        source:
          "Placeholder citation — FDA prescribing information for epoetin alfa (Epogen or Procrit). Confirm the indication wording, revision date, and URL.",
        date: "1989-06-01",
        placeholder: true,
      },
    ],
  },
  {
    slug: "filgrastim",
    name: "Filgrastim",
    aliases: ["G-CSF", "Neupogen", "CSF3"],
    kind: "protein",
    molecularClass: "hematopoietic",
    overview:
      "Filgrastim is recombinant G-CSF, filed beside erythropoietin as the neutrophil counterpart. The registry line cites UniProt. The approval line is still a placeholder.",
    claims: [
      {
        id: "gcsf-uniprot",
        tier: "reference",
        text: "Granulocyte colony-stimulating factor is the product of CSF3, a secreted cytokine that drives neutrophil production.",
        source: "UniProtKB P09919 (CSF3). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P09919/entry",
      },
      {
        id: "filgrastim-neutropenia",
        tier: "clinical",
        text: "Filgrastim is approved to reduce the incidence of infection, as manifested by febrile neutropenia, in patients receiving myelosuppressive chemotherapy.",
        source:
          "Placeholder citation — FDA prescribing information for Neupogen (filgrastim). Confirm the indication wording, revision date, and URL.",
        date: "1991-02-20",
        placeholder: true,
      },
    ],
  },
  {
    slug: "egf",
    name: "Epidermal growth factor",
    aliases: ["EGF"],
    kind: "protein",
    molecularClass: "growth_factors",
    overview:
      "Epidermal growth factor is recorded from the registry only. No clinical claim is cited on this entry.",
    claims: [
      {
        id: "egf-uniprot",
        tier: "reference",
        text: "Epidermal growth factor is the product of EGF, a secreted protein that stimulates cell growth.",
        source: "UniProtKB P01133 (EGF). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P01133/entry",
      },
    ],
  },
  {
    slug: "follistatin",
    name: "Follistatin",
    aliases: ["FST"],
    kind: "protein",
    molecularClass: "growth_factors",
    overview:
      "Follistatin is filed with growth factors as an activin-binding protein. The entry is registry identity only.",
    claims: [
      {
        id: "fst-uniprot",
        tier: "reference",
        text: "Follistatin is the product of FST, a secreted protein that binds activin.",
        source: "UniProtKB P19883 (FST). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P19883/entry",
      },
    ],
  },
  {
    slug: "interferon-alfa",
    name: "Interferon alfa",
    aliases: ["IFN-α", "interferon alpha", "IFNA2"],
    kind: "protein",
    molecularClass: "immunomodulators",
    overview:
      "This page records interferon alpha-2, the protein behind the interferon alfa drug names. No clinical claim is cited until a specific label is checked.",
    claims: [
      {
        id: "ifna2-uniprot",
        tier: "reference",
        text: "Interferon alpha-2 is the product of IFNA2, a secreted type I interferon.",
        source: "UniProtKB P01563 (IFNA2). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P01563/entry",
      },
    ],
  },
];

const bySlug = new Map(compounds.map((compound) => [compound.slug, compound]));

export function getCompound(slug: string): Compound | undefined {
  return bySlug.get(slug);
}

export function compoundsInClass(molecularClass: MolecularClass): Compound[] {
  return compounds.filter((compound) => compound.molecularClass === molecularClass);
}

export function catalogByClass(): {
  meta: (typeof CLASS_META)[MolecularClass];
  compounds: Compound[];
}[] {
  return (Object.keys(CLASS_META) as MolecularClass[]).map((id) => ({
    meta: CLASS_META[id],
    compounds: compoundsInClass(id),
  }));
}

export function compoundStatus(compound: Compound): "stub" | "monograph" {
  return isStub(compound) ? "stub" : "monograph";
}
