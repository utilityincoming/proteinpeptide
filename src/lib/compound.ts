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
    description: "Growth hormone, IGF-1, and the peptides filed on that axis.",
  },
  metabolic: {
    id: "metabolic",
    label: "Metabolic",
    description: "Insulin, its analogs, glucagon, and incretin peptides.",
  },
  hematopoietic: {
    id: "hematopoietic",
    label: "Hematopoietic",
    description: "Erythropoietin products and G-CSF products.",
  },
  growth_factors: {
    id: "growth_factors",
    label: "Growth factors",
    description:
      "Secreted proteins of cell growth, including entries that are reference-only.",
  },
  immunomodulators: {
    id: "immunomodulators",
    label: "Immunomodulators",
    description: "Interferons filed as proteins.",
  },
  reproductive: {
    id: "reproductive",
    label: "Reproductive axis",
    description: "GnRH analogs and the pituitary peptides filed with them.",
  },
  endocrine: {
    id: "endocrine",
    label: "Endocrine",
    description:
      "Peptide hormones and analogs that do not sit in the classes above, including gut peptides.",
  },
  melanocortin: {
    id: "melanocortin",
    label: "Melanocortin",
    description:
      "Melanocortin peptides. An approved product and a research compound do not share a page.",
  },
  named: {
    id: "named",
    label: "Filed by name",
    description: "No mechanism class is assigned until a source supports one.",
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
      "Proteins commonly prescribed in the United States, then reference entries that are not routine prescriptions.",
  },
  prescribed_peptides: {
    id: "prescribed_peptides",
    label: "Peptides prescribed in the United States",
    description:
      "Approved peptide products, plus a discontinued product that is still looked up under its old name. A discontinued label is not research-use-only.",
  },
  research_peptides: {
    id: "research_peptides",
    label: "Research-use-only peptides",
    description:
      "Names that are popular as research-use-only products. The label places the row. It is not a provenance tier, and a stub is not a monograph. GHK-Cu is left off. It is a cosmetic raw material, not a prescription peptide.",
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
