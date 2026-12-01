import { catalogStubs } from "./catalog-stubs";
import {
  CATALOG_PARTS,
  CLASS_META,
  PART_META,
  type CatalogPart,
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
const filedCompounds: Compound[] = [
  {
    slug: "hgh",
    name: "Human growth hormone",
    aliases: ["HGH", "somatotropin", "somatropin", "GH1"],
    kind: "protein",
    molecularClass: "growth_hormone_family",
    part: "proteins",
    market: "approved",
    overview:
      "Human growth hormone (GH1) is cataloged with its recombinant counterpart, somatropin. The Reference and Clinical citations are placeholders.",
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
        summary: "The cited pediatric label is intended to document growth failure associated with childhood growth hormone deficiency. The wording is pending verification.",
        tier: "clinical",
        text: "Somatropin is approved to treat growth failure in children with growth hormone deficiency.",
        source:
          "Placeholder citation — FDA prescribing information for a somatropin product (pediatric growth hormone deficiency indication). Confirm the specific label, revision date, and URL.",
        date: "2019-06-01",
        placeholder: true,
      },
      {
        id: "hgh-adult-ghd",
        summary: "The cited adult label is intended to document the replacement-therapy indication for adult growth hormone deficiency. The wording is pending verification.",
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
    part: "proteins",
    market: "approved",
    overview:
      "Insulin-like growth factor 1 (IGF1) is a secreted member of the insulin family. The Clinical citation concerns the Increlex approval letter.",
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
        summary: "The FDA letter records the original Increlex indication for long-term treatment of growth failure in children with severe primary IGF-1 deficiency or growth hormone gene deletion with neutralizing antibodies to growth hormone.",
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
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Tesamorelin is a synthetic analog of human growth hormone-releasing factor, filed in the growth hormone family.",
    claims: [
      {
        id: "tesamorelin-identity",
        tier: "reference",
        text: "Tesamorelin is a synthetic analog of human growth hormone-releasing factor: the 44-residue sequence of human GRF with a hexenoyl moiety on the N-terminal tyrosine. It is not growth hormone.",
        source:
          "DailyMed, EGRIFTA WR (tesamorelin), description. Label revised March 2025.",
        date: "2025-03-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=839334d3-8c1d-4c26-9036-2ab524a6ea75",
      },
      {
        id: "tesamorelin-indication",
        summary: "The EGRIFTA WR label records reduction of excess abdominal fat in adults with HIV-associated lipodystrophy as the indication. The label excludes weight-loss management.",
        tier: "clinical",
        text: "EGRIFTA WR is indicated to reduce excess abdominal fat in HIV-infected adults with lipodystrophy. It is not indicated for weight-loss management.",
        source:
          "DailyMed, EGRIFTA WR (tesamorelin), indications and limitations of use. Label revised March 2025. Initial U.S. approval 2010.",
        date: "2025-03-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=839334d3-8c1d-4c26-9036-2ab524a6ea75",
      },
    ],
  },
  {
    slug: "octreotide",
    name: "Octreotide",
    aliases: ["Sandostatin"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Octreotide acetate is a cyclic eight-residue somatostatin analog. The Clinical citation concerns the Sandostatin label.",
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
        summary: "The Sandostatin label records reduction of growth hormone and IGF-1 in acromegaly when surgery, pituitary irradiation, and bromocriptine have failed or cannot be used. See the label for the bromocriptine qualification.",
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
    part: "proteins",
    market: "approved",
    overview:
      "Human insulin is the protein product of INS. Humulin R has a separate Clinical label citation.",
    claims: [
      {
        id: "insulin-uniprot",
        locator: {
          label: "Feature table · Insulin A and B chains and disulfide bonds",
          url: "https://rest.uniprot.org/uniprotkb/P01308.tsv?fields=accession,sequence,ft_peptide,ft_disulfid",
        },
        checkedOn: "2026-11-28",
        scope: "Mature human insulin, UniProtKB P01308",
        tier: "reference",
        text: "Human insulin is the product of INS. The mature hormone is an A chain of 21 residues and a B chain of 30 residues, joined by disulfide bonds.",
        source: "UniProtKB P01308 (INS). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P01308/entry",
      },
      {
        id: "insulin-humulin",
        locator: {
          label: "SPL version 33 · §1 Indications and Usage",
          url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f&version=33#section-1",
        },
        checkedOn: "2026-11-28",
        scope: "Humulin R, U.S. label. Adults and children with diabetes mellitus. Label indication.",
        summary: "The Humulin R label lists glycemic control in adults and children with diabetes mellitus as its indication.",
        tier: "clinical",
        text: "Humulin R is indicated to improve glycemic control in adults and children with diabetes mellitus.",
        source:
          "DailyMed, Humulin R (insulin human), indications. Label revised June 2023. Purple Book BLA 018780 lists an original approval date of 28 October 1982.",
        date: "2023-06-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f",
      },
    ],
  },
  {
    slug: "semaglutide",
    name: "Semaglutide",
    aliases: ["Ozempic", "Wegovy"],
    kind: "peptide",
    molecularClass: "metabolic",
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Semaglutide is filed as a metabolic peptide. Its identity as a GLP-1 analog has a Reference placeholder. The separate Clinical entry cites STEP 1.",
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
        summary: "STEP 1 reported mean body-weight changes of −14.9% with semaglutide plus lifestyle intervention and −2.4% with placebo at 68 weeks under its treatment-policy estimand. Participants were adults with overweight or obesity without diabetes. The cited paper records the study regimen.",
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
    part: "proteins",
    market: "approved",
    overview:
      "Erythropoietin is the secreted glycoprotein product of EPO. The Epogen label has a separate Clinical citation.",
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
        summary: "The Epogen label lists anemia due to chronic kidney disease in patients on or off dialysis, with reduced need for red blood cell transfusion as the stated objective.",
        tier: "clinical",
        text: "Epogen is indicated for anemia due to chronic kidney disease, in patients on dialysis and not on dialysis, to decrease the need for red-blood-cell transfusion.",
        source:
          "FDA label for Epogen (epoetin alfa), section 1.1. Revised April 2024. Initial U.S. approval 1989.",
        date: "2024-04-01",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/103234s5378lbl.pdf",
      },
    ],
  },
  {
    slug: "filgrastim",
    name: "Filgrastim",
    aliases: ["G-CSF", "Neupogen", "CSF3"],
    kind: "protein",
    molecularClass: "hematopoietic",
    part: "proteins",
    market: "approved",
    overview:
      "Filgrastim is cataloged as recombinant granulocyte colony-stimulating factor. The CSF3 protein has a Reference citation. FDA licensure is recorded separately under Clinical.",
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
        summary: "FDA’s original licensure record lists decreased incidence of infection manifesting as febrile neutropenia as the endpoint in patients with nonmyeloid malignancies receiving myelosuppressive anticancer drugs associated with a significant incidence of severe neutropenia with fever.",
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
    part: "proteins",
    market: "reference",
    overview:
      "Epidermal growth factor is the secreted protein product of EGF. The record cites Reference evidence only.",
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
    part: "proteins",
    market: "reference",
    overview:
      "Follistatin is the secreted FST protein. UniProtKB records activin binding.",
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
    part: "proteins",
    market: "approved",
    overview:
      "Interferon alpha-2 is the IFNA2 gene product and a secreted type I interferon. A product-specific Clinical citation is absent.",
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
  ...catalogStubs,
];

export const compounds = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true"
  ? filedCompounds
  : filedCompounds.map((compound) => ({
      ...compound,
      claims: compound.claims.filter((claim) => !claim.placeholder && claim.source.trim()),
      overview: compound.claims.some((claim) => claim.placeholder) ? "" : compound.overview,
    }));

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

/**
 * Other compounds a reader is likely to want next: same molecular class first,
 * then others in the same catalog part. The compound itself is never returned.
 */
export function relatedCompounds(compound: Compound, limit = 6): Compound[] {
  const sameClass = compounds.filter(
    (entry) => entry.slug !== compound.slug && entry.molecularClass === compound.molecularClass,
  );
  if (sameClass.length >= limit) return sameClass.slice(0, limit);

  const seen = new Set(sameClass.map((entry) => entry.slug));
  const samePart = compounds.filter(
    (entry) =>
      entry.slug !== compound.slug &&
      entry.part === compound.part &&
      !seen.has(entry.slug),
  );
  return [...sameClass, ...samePart].slice(0, limit);
}

export function catalogByPart(): {
  meta: (typeof PART_META)[CatalogPart];
  classes: { meta: (typeof CLASS_META)[MolecularClass]; compounds: Compound[] }[];
}[] {
  return CATALOG_PARTS.map((part) => ({
    meta: PART_META[part],
    classes: (Object.keys(CLASS_META) as MolecularClass[])
      .map((id) => ({
        meta: CLASS_META[id],
        compounds: compounds.filter(
          (compound) => compound.part === part && compound.molecularClass === id,
        ),
      }))
      .filter((section) => section.compounds.length > 0),
  }));
}
