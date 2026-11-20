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
] as const;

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
      "Growth hormone and IGF-1. Tesamorelin raises GH release. Octreotide suppresses it.",
  },
  metabolic: {
    id: "metabolic",
    label: "Metabolic",
    description: "Insulin, and the GLP-1 analog semaglutide.",
  },
  hematopoietic: {
    id: "hematopoietic",
    label: "Hematopoietic",
    description: "Erythropoietin for red cells, and G-CSF for neutrophils.",
  },
  growth_factors: {
    id: "growth_factors",
    label: "Growth factors",
    description:
      "Secreted proteins of cell growth. Follistatin is filed here as an activin-binding protein.",
  },
  immunomodulators: {
    id: "immunomodulators",
    label: "Immunomodulators",
    description: "Cytokines that change immune activity.",
  },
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
