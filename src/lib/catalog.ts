import { referenceProteins } from "./reference-proteins";
import { comparisonPeers } from "./featured-pairs";
import { additions, reviewEntry } from "./research";
import { catalogStubs } from "./catalog-stubs";
import {
  CATALOG_PARTS,
  CLASS_META,
  PART_META,
  type CatalogEntry,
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
 */
const entries: CatalogEntry[] = [
  {
    slug: "hgh",
    name: "Human growth hormone",
    aliases: ["HGH", "somatotropin", "somatropin", "GH1"],
    kind: "protein",
    molecularClass: "growth_hormone_family",
    part: "proteins",
    market: "approved",
    overview:
      "Human growth hormone · Mature somatotropin and serum IGF-I in adolescents with GH deficiency.",
    claims: [
      {
        id: "hgh-uniprot-identity",
        tier: "reference",
        text: "UniProtKB P01241 annotates human somatotropin at precursor positions 27–217, a mature chain of 191 residues.",
        source: "UniProtKB P01241, Somatotropin (GH1). Entry version 257.",
        date: "2026-11-04",
        checkedOn: "2026-11-30",
        url: "https://www.uniprot.org/uniprotkb/P01241/entry",
        locator: { label: "Chain annotation · positions 27–217", url: "https://rest.uniprot.org/uniprotkb/P01241.json" },
      },
    ],
  },
  {
    slug: "igf-1",
    lastReviewed: "2026-12-15",
    name: "IGF-1",
    aliases: ["insulin-like growth factor 1", "somatomedin C", "mecasermin"],
    kind: "protein",
    molecularClass: "growth_hormone_family",
    part: "proteins",
    market: "approved",
    overview:
      "Insulin-like growth factor 1 (IGF1) is a secreted member of the insulin family. The record includes an approval letter and a pediatric study of height velocity.",
    claims: [
      {
        id: "igf1-uniprot",
        checkedOn: "2026-12-13",
        scope: "UniProt gene, family, secretion and mature chain at positions 49–118",
        tier: "reference",
        text: "IGF-1 is the product of IGF1, a secreted member of the insulin family. The mature chain is 70 residues.",
        source: "UniProtKB P05019 (IGF1). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P05019/entry",
      },
      {
        id: "igf1-mecasermin",
        checkedOn: "2026-12-13",
        scope: "Original FDA approval letter, page 1",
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
    lastReviewed: "2026-12-14",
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
          "DailyMed, EGRIFTA WR (tesamorelin), description. SPL version 2 effective 29 July 2026.",
        date: "2026-07-29",
        checkedOn: "2026-12-12",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=839334d3-8c1d-4c26-9036-2ab524a6ea75&version=2",
      },
      {
        id: "tesamorelin-indication",
        summary: "The EGRIFTA WR label records reduction of excess abdominal fat in adults with HIV-associated lipodystrophy as the indication. The label excludes weight-loss management.",
        tier: "clinical",
        text: "EGRIFTA WR is indicated to reduce excess abdominal fat in HIV-infected adults with lipodystrophy. It is not indicated for weight-loss management.",
        source:
          "DailyMed, EGRIFTA WR (tesamorelin), indications and limitations of use. SPL version 2 effective 29 July 2026. Initial U.S. approval 2010.",
        date: "2026-07-29",
        checkedOn: "2026-12-12",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=839334d3-8c1d-4c26-9036-2ab524a6ea75&version=2",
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
    lastReviewed: "2026-12-15",
    overview:
      "Octreotide acetate is a cyclic eight-residue somatostatin analog. The Sandostatin injection label covers acromegaly. PROMID studied long-acting octreotide in a different population with metastatic midgut tumors.",
    claims: [
      {
        id: "octreotide-identity",
        highlight: "Octreotide acetate is a cyclic octapeptide that mimics somatostatin.",
        limitation: "The structural description cannot quantify changes in growth hormone levels in people with acromegaly.",
        checkedOn: "2026-12-13",
        scope: "Label description",
        tier: "reference",
        text: "Octreotide acetate is a cyclic octapeptide whose actions mimic somatostatin.",
        source:
          "DailyMed, Sandostatin (octreotide acetate) injection, description. Label revised July 2024.",
        date: "2024-07-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4e2c9856-1836-49f0-9472-4dbeeb408f39",
      },
      {
        id: "octreotide-acromegaly",
        summary: "The Sandostatin label records reduction of growth hormone and IGF-1 in acromegaly when surgery, pituitary irradiation, and bromocriptine have failed or cannot be used. See the label for the bromocriptine qualification.",
        checkedOn: "2026-12-13",
        scope: "Label indications and usage",
        tier: "clinical",
        text: "Sandostatin is indicated to reduce growth hormone and IGF-1 in acromegaly when surgery, pituitary irradiation, and bromocriptine at maximally tolerated doses have failed or cannot be used.",
        source:
          "DailyMed, Sandostatin (octreotide acetate) injection, indications. Label revised July 2024. Initial U.S. approval 21 October 1988 (NDA 019667).",
        date: "2024-07-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4e2c9856-1836-49f0-9472-4dbeeb408f39",
      },
      {
        id: "pmid-19704057",
        tier: "clinical",
        text: "The PROMID interim analysis included 85 patients with well-differentiated metastatic midgut neuroendocrine tumors. Median time to tumor progression was 14.3 months with long-acting octreotide and 6 months with placebo (hazard ratio 0.34, 95% confidence interval 0.20 to 0.59).",
        limitation: "Only 16 deaths had occurred at this analysis. The study could not establish an overall survival benefit.",
        source: "Rinke et al., Journal of Clinical Oncology, PROMID. PMID 19704057.",
        date: "2009-08-24",
        url: "https://pubmed.ncbi.nlm.nih.gov/19704057/",
        scope: "Study abstract",
        checkedOn: "2026-12-13",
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
        highlight: "Disulfide bonds join the 21-residue A chain and 30-residue B chain of mature human insulin.",
        limitation: "The chain lengths alone cannot predict when a particular insulin formulation reaches peak activity.",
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
    lastReviewed: "2026-12-15",
    name: "Semaglutide",
    aliases: ["Ozempic", "Wegovy"],
    kind: "peptide",
    molecularClass: "metabolic",
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Semaglutide · Molecular identity and STEP 1 clinical evidence.",
    claims: [
      {
        id: "semaglutide-step1",
        checkedOn: "2026-12-12",
        limitation: "STEP 1 excluded people with diabetes. Its weight endpoint cannot answer the glycemic question studied in SURPASS-2.",
        summary: "STEP 1 reported mean body-weight changes of −14.9% with semaglutide plus lifestyle intervention and −2.4% with placebo at 68 weeks under its treatment-policy estimand. Participants were adults with overweight or obesity without diabetes. The cited paper records the study regimen.",
        tier: "clinical",
        text: "In adults with overweight or obesity and without diabetes, semaglutide plus lifestyle intervention produced a mean body-weight change of −14.9% at 68 weeks, compared with −2.4% with placebo (treatment-policy estimand, STEP 1).",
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
    lastReviewed: "2026-12-13",
    overview:
      "Erythropoietin is a secreted glycoprotein encoded by EPO. The Epogen label describes epoetin alfa. The CHOIR trial compared two hemoglobin targets in chronic kidney disease.",
    claims: [
      {
        id: "epo-uniprot",
        highlight: "The EPO gene encodes erythropoietin, a secreted glycoprotein that regulates red blood cell production.",
        limitation: "The protein record cannot establish how often people receiving epoetin require transfusions.",
        checkedOn: "2026-12-13",
        scope: "UniProt gene, function and subcellular location",
        tier: "reference",
        text: "Erythropoietin is the product of EPO, a secreted glycoprotein that regulates erythrocyte production.",
        source: "UniProtKB P01588 (EPO). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P01588/entry",
      },
      {
        id: "epo-epoetin",
        summary: "The Epogen label lists anemia due to chronic kidney disease in patients on or off dialysis, with reduced need for red blood cell transfusion as the stated objective.",
        checkedOn: "2026-12-13",
        scope: "Epogen label, section 1.1, PDF page 3",
        tier: "clinical",
        text: "Epogen is indicated for anemia due to chronic kidney disease, in patients on dialysis and not on dialysis, to decrease the need for red-blood-cell transfusion.",
        source:
          "FDA label for Epogen (epoetin alfa), section 1.1. Revised April 2024. Initial U.S. approval 1989.",
        date: "2024-04-01",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/103234s5378lbl.pdf",
      },
      {
        id: "pmid-17108343",
        tier: "clinical",
        text: "In CHOIR, 1,432 patients with chronic kidney disease received epoetin alfa. The primary outcome combined death, heart attack, hospitalization for heart failure without renal replacement therapy, and stroke. The higher hemoglobin target group had 125 events versus 97 in the lower target group (hazard ratio 1.34, 95% confidence interval 1.03 to 1.74).",
        limitation: "Both groups received epoetin alfa. The trial compared hemoglobin targets and cannot estimate the effect of epoetin alfa versus placebo.",
        source: "Singh et al., New England Journal of Medicine, CHOIR. PMID 17108343.",
        date: "2006-11",
        url: "https://pubmed.ncbi.nlm.nih.gov/17108343/",
        locator: { label: "Study abstract", url: "https://pubmed.ncbi.nlm.nih.gov/17108343/#abstract" },
        scope: "Study abstract",
        checkedOn: "2026-12-13",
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
    lastReviewed: "2026-12-13",
    overview:
      "Filgrastim is recombinant granulocyte colony-stimulating factor (G-CSF). A randomized trial studied fever with neutropenia during chemotherapy for small-cell lung cancer.",
    claims: [
      {
        id: "gcsf-uniprot",
        highlight: "The CSF3 gene encodes granulocyte colony-stimulating factor, a cytokine that promotes granulocyte production.",
        limitation: "This description of the endogenous cytokine cannot quantify infection rates during filgrastim treatment.",
        checkedOn: "2026-12-13",
        scope: "UniProt gene, function and subcellular location",
        tier: "reference",
        text: "Granulocyte colony-stimulating factor is the product of CSF3, a secreted cytokine that promotes granulocyte production.",
        source: "UniProtKB P09919 (CSF3). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P09919/entry",
      },
      {
        id: "filgrastim-neutropenia",
        summary: "A 2014 FDA memorandum describes the original 1991 Neupogen indication for patients with nonmyeloid malignancies. It concerned infections manifesting as febrile neutropenia during myelosuppressive chemotherapy associated with a significant incidence of severe neutropenia with fever.",
        checkedOn: "2026-12-13",
        scope: "FDA Exclusivity Board memorandum, PDF page 2",
        tier: "clinical",
        text: "Filgrastim was first licensed to decrease the incidence of infection, as manifested by febrile neutropenia, in patients with nonmyeloid malignancies receiving myelosuppressive anticancer drugs associated with a significant incidence of severe neutropenia with fever.",
        source:
          "FDA memorandum on BLA 103353 (Neupogen): first licensed 20 February 1991, with that original indication.",
        date: "2014-06-26",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2015/125553Orig1s000AdminCorres.pdf",
      },
      {
        id: "pmid-1711156",
        tier: "clinical",
        text: "In a randomized trial of recombinant methionyl G-CSF during chemotherapy for small-cell lung cancer, 199 patients contributed to the efficacy analysis. At least one episode of fever with neutropenia occurred in 40% of the G-CSF group and 77% of the placebo group.",
        limitation: "The trial studied a specific chemotherapy combination. These percentages describe fever with neutropenia rather than all infections.",
        source: "Crawford et al., New England Journal of Medicine. PMID 1711156.",
        date: "1991-07",
        url: "https://pubmed.ncbi.nlm.nih.gov/1711156/",
        locator: { label: "Study abstract", url: "https://pubmed.ncbi.nlm.nih.gov/1711156/#abstract" },
        scope: "Study abstract",
        checkedOn: "2026-12-13",
      },
    ],
  },
  {
    slug: "egf",
    lastReviewed: "2026-12-13",
    name: "Epidermal growth factor",
    aliases: ["EGF"],
    kind: "protein",
    molecularClass: "growth_factors",
    part: "proteins",
    market: "reference",
    overview:
      "The EGF gene encodes a membrane precursor that contains epidermal growth factor. The clinical study concerns recombinant EGF in chronic diabetic foot ulcers.",
    claims: [
      {
        id: "egf-uniprot",
        checkedOn: "2026-12-13",
        scope: "UniProt function, precursor location and EGF chain at positions 971–1023",
        tier: "reference",
        text: "UniProt identifies epidermal growth factor at positions 971–1023 of the membrane precursor encoded by EGF. The growth factor stimulates growth in several epidermal and epithelial tissues.",
        source: "UniProtKB P01133 (EGF). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P01133/entry",
      },
    ],
  },
  {
    slug: "follistatin",
    lastReviewed: "2026-12-13",
    name: "Follistatin",
    aliases: ["FST"],
    kind: "protein",
    molecularClass: "growth_factors",
    part: "proteins",
    market: "reference",
    overview:
      "Follistatin is the secreted FST protein. The record covers activin binding and endogenous secretion during exercise.",
    claims: [
      {
        id: "fst-uniprot",
        checkedOn: "2026-12-13",
        scope: "UniProt gene, function and subcellular location",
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
    lastReviewed: "2026-12-13",
    name: "Interferon alfa",
    aliases: ["IFN-α", "interferon alpha", "IFNA2"],
    kind: "protein",
    molecularClass: "immunomodulators",
    part: "proteins",
    market: "approved",
    overview:
      "Interferon alpha-2 is the IFNA2 gene product and a secreted type I interferon. The clinical study concerns alfa-2b after melanoma surgery.",
    claims: [
      {
        id: "ifna2-uniprot",
        checkedOn: "2026-12-13",
        scope: "UniProt gene, family and subcellular location",
        tier: "reference",
        text: "Interferon alpha-2 is the product of IFNA2, a secreted type I interferon.",
        source: "UniProtKB P01563 (IFNA2). Registry lookup.",
        date: "2026-11-20",
        url: "https://www.uniprot.org/uniprotkb/P01563/entry",
      },
    ],
  },
  ...catalogStubs,
  ...additions,
  ...referenceProteins,
];

const filedCompounds = entries.map(reviewEntry);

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
  const peers = comparisonPeers(compound.slug);
  const sameClass = compounds.filter(
    (entry) => entry.slug !== compound.slug && entry.molecularClass === compound.molecularClass,
  );
  sameClass.sort((a, b) => Number(peers.has(b.slug)) - Number(peers.has(a.slug)));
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
