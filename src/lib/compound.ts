/**
 * Compound record for proteinpeptide.com.
 *
 * Tier is provenance (where a claim came from). Date is freshness (when that
 * source was issued). The two do not collapse: a 2019 clinical citation
 * outranks a 2024 community report, and both remain visible.
 *
 * Tier names match Evidence Tier Schema 0.1.1
 * (https://americanpeptide.org/standards/evidence-tier/0.1.1).
 */

export const EVIDENCE_TIERS = [
  "reference",
  "clinical",
  "preclinical",
  "third_party",
  "vendor_reported",
  "community",
] as const;

export type EvidenceTier = (typeof EVIDENCE_TIERS)[number];

export const MOLECULAR_CLASSES = [
  "growth_hormone_family",
  "metabolic",
  "hematopoietic",
  "growth_factors",
  "immunomodulators",
  "reproductive",
  "endocrine",
  "melanocortin",
  "named",
] as const;

/** How the homepage groups the catalog. Not a rank and not a provenance tier. */
export const CATALOG_PARTS = [
  "proteins",
  "prescribed_peptides",
  "research_peptides",
] as const;

export type CatalogPart = (typeof CATALOG_PARTS)[number];

/**
 * A filing label for the row. It is not a cited claim.
 * `reference` means the molecule is on the record without being filed as a
 * routine US prescription.
 */
export const MARKET_LABELS = [
  "approved",
  "discontinued",
  "research_use_only",
  "reference",
] as const;

export type MarketLabel = (typeof MARKET_LABELS)[number];

export type MolecularClass = (typeof MOLECULAR_CLASSES)[number];

/** Protein and peptide entries use the same claim rule. The kind is identity, not rank. */
export type SubstanceKind = "protein" | "peptide";

export const SUBSTANCE_KIND_LABEL: Record<SubstanceKind, string> = {
  protein: "Protein",
  peptide: "Peptide",
};

export type Claim = {
  id: string;
  text: string;
  tier: EvidenceTier;
  /** Named source. A claim with an empty source does not count as cited. */
  source: string;
  /** ISO 8601 date of the cited record (YYYY-MM-DD). Orthogonal to tier. */
  date: string;
  url?: string;
  /**
   * The citation text is a stand-in. The claim stays on the page so the
   * shape can be reviewed; it is not a verified record.
   */
  placeholder?: boolean;
};

export type Compound = {
  slug: string;
  name: string;
  aliases: string[];
  kind: SubstanceKind;
  molecularClass: MolecularClass;
  /** Homepage part. Proteins, then prescribed peptides, then research-use-only. */
  part: CatalogPart;
  /** Row label. Not a provenance tier and not a quoted claim. */
  market: MarketLabel;
  /** Editorial overview. On a stub this must not assert unsourced biology. */
  overview: string;
  claims: Claim[];
};

export type ClassMeta = {
  id: MolecularClass;
  label: string;
  description: string;
};

export const CLASS_META: Record<MolecularClass, ClassMeta> = {
  growth_hormone_family: {
    id: "growth_hormone_family",
    label: "Growth hormone family",
    description:
      "Growth hormone drives the body to grow; IGF-1 is the factor through which much of that work is carried out. Filed with them are the peptides that raise or suppress the same signal.",
  },
  metabolic: {
    id: "metabolic",
    label: "Metabolic",
    description:
      "Insulin and the peptides that govern blood sugar and appetite — glucagon, and the incretin analogs now used across diabetes and weight management.",
  },
  hematopoietic: {
    id: "hematopoietic",
    label: "Hematopoietic",
    description:
      "The factors that tell bone marrow to make blood cells: erythropoietin for red cells, G-CSF for the neutrophils that fight infection.",
  },
  growth_factors: {
    id: "growth_factors",
    label: "Growth factors",
    description:
      "Secreted proteins that signal cells to grow, divide, or hold back. Several sit here for identity alone, with no prescribed product.",
  },
  immunomodulators: {
    id: "immunomodulators",
    label: "Immunomodulators",
    description:
      "Interferons — proteins a cell releases to warn its neighbors of a threat — filed here under the protein behind each drug name.",
  },
  reproductive: {
    id: "reproductive",
    label: "Reproductive axis",
    description:
      "Peptides of the reproductive axis: the hypothalamic releasing hormone, its synthetic analogs, and the pituitary hormones they act through.",
  },
  endocrine: {
    id: "endocrine",
    label: "Endocrine",
    description:
      "Peptide hormones and analogs outside the classes above, including the gut peptides that carry signals between the digestive tract and the brain.",
  },
  melanocortin: {
    id: "melanocortin",
    label: "Melanocortin",
    description:
      "Melanocortin peptides, which act on pigment, appetite, and arousal. An approved product and a research compound are kept on separate pages, never merged into one.",
  },
  named: {
    id: "named",
    label: "Filed by name",
    description:
      "Entries filed by name alone. No mechanism is assigned until a cited source supports one.",
  },
};

export const PART_META: Record<
  CatalogPart,
  { id: CatalogPart; label: string; description: string }
> = {
  proteins: {
    id: "proteins",
    label: "Proteins",
    description:
      "These are the body's own signaling proteins, manufactured and given back as medicine: insulin for glucose, growth hormone for a missing signal, erythropoietin for red cells. The ones prescribed across the United States come first. After them are reference entries — proteins central to the science but not routine prescriptions, kept here for identity rather than for the pharmacy.",
  },
  prescribed_peptides: {
    id: "prescribed_peptides",
    label: "Peptides prescribed in the United States",
    description:
      "Short chains approved as medicines in their own right — from the incretin drugs that reshaped diabetes and weight care to the somatostatin analogs. One name is discontinued but still searched for under its old label; discontinued means withdrawn from sale, not sold for research only.",
  },
  research_peptides: {
    id: "research_peptides",
    label: "Research-use-only peptides",
    description:
      "Peptides sold and discussed as research-use-only compounds. None is an approved drug, and each is described here only as far as a cited source allows. The label marks where a name sits in the catalog; it does not say whether any claim is true, and most of these entries are still stubs, waiting on a source.",
  },
};

export const MARKET_META: Record<MarketLabel, { id: MarketLabel; label: string }> = {
  approved: { id: "approved", label: "Approved" },
  discontinued: { id: "discontinued", label: "Discontinued" },
  research_use_only: { id: "research_use_only", label: "Research use only" },
  reference: { id: "reference", label: "Reference" },
};

export type TierMeta = {
  id: EvidenceTier;
  label: string;
  short: string;
  meaning: string;
};

export const TIER_META: Record<EvidenceTier, TierMeta> = {
  reference: {
    id: "reference",
    label: "Reference",
    short: "REF",
    meaning: "A registry, monograph, or other fixed reference record.",
  },
  clinical: {
    id: "clinical",
    label: "Clinical",
    short: "CLIN",
    meaning: "Data from a human study or a regulatory clinical record.",
  },
  preclinical: {
    id: "preclinical",
    label: "Preclinical",
    short: "PRE",
    meaning: "Animal or in-vitro data.",
  },
  third_party: {
    id: "third_party",
    label: "Third party",
    short: "3P",
    meaning: "An independent assay or report that is not the primary study.",
  },
  vendor_reported: {
    id: "vendor_reported",
    label: "Vendor reported",
    short: "VEN",
    meaning: "A supplier’s own statement, not independently verified.",
  },
  community: {
    id: "community",
    label: "Community",
    short: "COMM",
    meaning: "Aggregated user reports.",
  },
};

/** A compound is a stub until at least one claim names a source. */
export function isStub(compound: Compound): boolean {
  return !compound.claims.some((claim) => claim.source.trim().length > 0);
}

export function citedClaims(compound: Compound): Claim[] {
  return compound.claims.filter((claim) => claim.source.trim().length > 0);
}

export type ClaimGroup = {
  tier: EvidenceTier;
  meta: TierMeta;
  claims: Claim[];
};

/** Groups cited claims under tier, strongest provenance first. Empty tiers are omitted. */
export function groupClaimsByTier(claims: Claim[]): ClaimGroup[] {
  return EVIDENCE_TIERS.flatMap((tier) => {
    const inTier = claims.filter(
      (claim) => claim.tier === tier && claim.source.trim().length > 0,
    );
    if (inTier.length === 0) return [];
    const dated = [...inTier].sort((a, b) => a.date.localeCompare(b.date));
    return [{ tier, meta: TIER_META[tier], claims: dated }];
  });
}

export function tiersPresent(compound: Compound): EvidenceTier[] {
  return groupClaimsByTier(citedClaims(compound)).map((group) => group.tier);
}
