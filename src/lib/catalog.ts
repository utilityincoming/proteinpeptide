import {
  CLASS_META,
  type Compound,
  type MolecularClass,
  isStub,
} from "./compound";

/**
 * First-pass catalog.
 *
 * HGH is the only worked monograph, and only at reference and clinical.
 * Its citations are labeled placeholders: the accession and the label family
 * are the records to confirm, not verified quotations.
 * Every other entry is a stub (no cited claims) so the class index has a place
 * to hang the proteins named in the brief.
 */
export const compounds: Compound[] = [
  {
    slug: "hgh",
    name: "Human growth hormone",
    aliases: ["HGH", "somatotropin", "somatropin", "GH1"],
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
    molecularClass: "growth_hormone_family",
    overview: "Catalog entry only. No claims are cited yet.",
    claims: [],
  },
  {
    slug: "insulin",
    name: "Insulin",
    aliases: ["human insulin"],
    molecularClass: "metabolic",
    overview: "Catalog entry only. No claims are cited yet.",
    claims: [],
  },
  {
    slug: "epo",
    name: "Erythropoietin",
    aliases: ["EPO", "epoetin"],
    molecularClass: "hematopoietic",
    overview: "Catalog entry only. No claims are cited yet.",
    claims: [],
  },
  {
    slug: "egf",
    name: "Epidermal growth factor",
    aliases: ["EGF"],
    molecularClass: "growth_factors",
    overview: "Catalog entry only. No claims are cited yet.",
    claims: [],
  },
  {
    slug: "follistatin",
    name: "Follistatin",
    aliases: ["FST"],
    molecularClass: "growth_factors",
    overview:
      "Catalog entry only. Placed with growth factors as an activin-binding protein in that superfamily. No claims are cited yet.",
    claims: [],
  },
  {
    slug: "interferon-alfa",
    name: "Interferon alfa",
    aliases: ["IFN-α", "interferon alpha"],
    molecularClass: "immunomodulators",
    overview: "Catalog entry only. No claims are cited yet.",
    claims: [],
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
