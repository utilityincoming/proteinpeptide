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
  "transferrins",
  "albumin_family",
  "globins",
  "antioxidant_enzymes",
  "cardiac_troponins",
  "ferritins",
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
  /** Stable within a compound. Used in the public link to this claim. */
  id: string;
  text: string;
  /** Source-attributed display wording when the record text needs editorial framing. */
  summary?: string;
  /** Single-sentence finding when the full claim contains several statements. */
  highlight?: string;
  tier: EvidenceTier;
  /** Named source. A claim with an empty source does not count as cited. */
  source: string;
  /** ISO date at published precision (year, month or day). Never infer a day. */
  date: string;
  /** Three-letter residue notation, with termini and modified residues retained. */
  sequence?: string;
  /** Explicit identity observation outside a reference record. Preserves the filed tier. */
  identityObservation?: boolean;
  /** Editorial boundary for the finding highlighted in the evidence summary. */
  limitation?: string;
  url?: string;
  locator?: { label: string; url: string };
  /** Date an editor checked the cited passage, independent of the source date. */
  checkedOn?: string;
  scope?: string;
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
  /** Editorial record review, independent of publication and passage checks. */
  lastReviewed: string;
};

export type CatalogEntry = Omit<Compound, "lastReviewed"> & { lastReviewed?: string };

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
      "Growth hormone, IGF-1, and related entries. Research-use-only records have a separate listing.",
  },
  metabolic: {
    id: "metabolic",
    label: "Metabolic",
    description:
      "Insulin, glucagon, and incretin-related records. Each entry gives its evidence status.",
  },
  hematopoietic: {
    id: "hematopoietic",
    label: "Hematopoietic",
    description:
      "Erythropoietin and G-CSF family records.",
  },
  growth_factors: {
    id: "growth_factors",
    label: "Growth factors",
    description:
      "Growth-factor records, including entries with identity evidence only.",
  },
  immunomodulators: {
    id: "immunomodulators",
    label: "Immunomodulators",
    description:
      "Interferon records filed under the protein name.",
  },
  reproductive: {
    id: "reproductive",
    label: "Reproductive axis",
    description:
      "GnRH, its analogs, and related pituitary hormone records.",
  },
  endocrine: {
    id: "endocrine",
    label: "Endocrine",
    description:
      "Other peptide hormone and analog records, including gut peptides.",
  },
  melanocortin: {
    id: "melanocortin",
    label: "Melanocortin",
    description:
      "Melanocortin peptide records. Product records and research-use-only entries have separate listings.",
  },
  transferrins: {
    id: "transferrins",
    label: "Transferrins",
    description: "Iron-binding proteins in blood and secretions.",
  },
  albumin_family: {
    id: "albumin_family",
    label: "Albumin family",
    description: "Related plasma proteins with distinct transport roles.",
  },
  globins: {
    id: "globins",
    label: "Globins",
    description: "Heme proteins that bind oxygen in blood and tissues.",
  },
  antioxidant_enzymes: {
    id: "antioxidant_enzymes",
    label: "Antioxidant enzymes",
    description: "Enzymes that act on superoxide and hydrogen peroxide.",
  },
  cardiac_troponins: {
    id: "cardiac_troponins",
    label: "Cardiac troponins",
    description: "Regulatory proteins of the cardiac thin filament.",
  },
  ferritins: {
    id: "ferritins",
    label: "Ferritins",
    description: "Iron storage proteins and their subunits.",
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
      "Protein records, including insulin, growth hormone, and erythropoietin.",
  },
  prescribed_peptides: {
    id: "prescribed_peptides",
    label: "U.S. peptide product records",
    description:
      "U.S. peptide product records, including discontinued products, grouped by molecular class.",
  },
  research_peptides: {
    id: "research_peptides",
    label: "Research-use-only peptides",
    description:
      "Research-use-only entries. Check each record for the claims its sources support.",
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

export function hasVerifiedClaims(compound: Compound): boolean {
  return compound.claims.some((claim) => !claim.placeholder && claim.source.trim().length > 0);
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

/**
 * Date-status flag for a claim's citation. Derived, never stored, so a flag
 * cannot claim more than the record holds.
 * - `placeholder`: the citation is a stand-in; its date is not a source date.
 * - `undated`: a named source with no recorded date.
 * - `checked`: dated, and an editor checked the cited passage.
 * - `unchecked`: dated, with no passage check recorded.
 */
export const DATE_STATUSES = ["checked", "unchecked", "undated", "placeholder"] as const;
export type DateStatus = (typeof DATE_STATUSES)[number];

export const DATE_STATUS_LABEL: Record<DateStatus, string> = {
  checked: "Dated · passage checked",
  unchecked: "Dated · passage not yet checked",
  undated: "Undated source",
  placeholder: "Unverified placeholder",
};

export function dateStatus(claim: Claim): DateStatus {
  if (claim.placeholder) return "placeholder";
  if (!claim.date.trim()) return "undated";
  return claim.checkedOn ? "checked" : "unchecked";
}
