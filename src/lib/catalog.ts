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
      "IGF-1 is recorded here as the protein. The mecasermin line quotes the 30 August 2005 FDA approval letter for Increlex.",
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
        text: "Increlex (mecasermin) was approved for the long-term treatment of growth failure in children with severe primary IGF-1 deficiency, or with growth hormone gene deletion who have developed neutralizing antibodies to growth hormone.",
        source:
          "FDA approval letter for NDA 021839, Increlex (mecasermin), 30 August 2005.",
        date: "2005-08-30",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2005/021839ltr.pdf",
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
      "Octreotide is a synthetic somatostatin analog. It is filed with growth hormone because it suppresses GH release, the opposite action of tesamorelin. The identity and acromegaly lines cite the July 2024 Sandostatin label.",
    claims: [
      {
        id: "octreotide-identity",
        tier: "reference",
        text: "Octreotide acetate is a cyclic octapeptide whose actions mimic somatostatin. It is not a fragment of growth hormone.",
        source:
          "DailyMed, Sandostatin (octreotide acetate) injection, description. Label revised July 2024.",
        date: "2024-07-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4e2c9856-1836-49f0-9472-4dbeeb408f39",
      },
      {
        id: "octreotide-acromegaly",
        tier: "clinical",
        text: "Sandostatin is indicated to reduce growth hormone and IGF-1 in acromegaly when surgery, pituitary irradiation, and bromocriptine at maximally tolerated doses have failed or cannot be used.",
        source:
          "DailyMed, Sandostatin (octreotide acetate) injection, indications. Label revised July 2024. Initial U.S. approval 21 October 1988 (NDA 019667).",
        date: "2024-07-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4e2c9856-1836-49f0-9472-4dbeeb408f39",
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
        text: "In adults with overweight or obesity and without diabetes, once-weekly semaglutide 2.4 mg plus lifestyle intervention produced a mean body-weight change of −14.9% at 68 weeks, compared with −2.4% with placebo (treatment-policy estimand, STEP 1).",
        source:
          "Wilding et al., New England Journal of Medicine. Published online 10 February 2021. PMID 33567185.",
        date: "2021-02-10",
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
      "Filgrastim is recombinant G-CSF, filed beside erythropoietin as the neutrophil counterpart. The registry line cites UniProt. The neutropenia line quotes FDA’s account of the 20 February 1991 licensure.",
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
        text: "Filgrastim was first licensed to decrease the incidence of infection, as manifested by febrile neutropenia, in patients with nonmyeloid malignancies receiving myelosuppressive anticancer drugs associated with a significant incidence of severe neutropenia with fever.",
        source:
          "FDA memorandum on BLA 103353 (Neupogen): first licensed 20 February 1991, with that original indication.",
        date: "1991-02-20",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2015/125553Orig1s000AdminCorres.pdf",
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
