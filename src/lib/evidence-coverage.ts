import { CLASS_META, EVIDENCE_TIERS, MOLECULAR_CLASSES, citedClaims, type Compound, type EvidenceTier } from "./compound";
import { architectureFor } from "./molecular-architecture";
import { atlasProvenance, type AtlasProvenance } from "./atlas-filter";
import { isIsoDate } from "./evidence-audit";

function countTiers(): Record<EvidenceTier, number> {
  return { reference: 0, clinical: 0, preclinical: 0, third_party: 0, vendor_reported: 0, community: 0 };
}

/** Public citation inventory only: excludes placeholders and all editorial queues or warnings. */
function coverageRow(record: Compound) {
  const claims = citedClaims(record).filter(claim => !claim.placeholder && claim.url &&
    URL.canParse(claim.url) && new URL(claim.url).protocol === "https:");
  const tiers = countTiers();
  for (const claim of claims) tiers[claim.tier]++;
  const checks = claims.flatMap(claim => claim.checkedOn && isIsoDate(claim.checkedOn, "day") &&
    isIsoDate(claim.date) && isIsoDate(record.lastReviewed, "day") &&
    claim.date <= claim.checkedOn && claim.checkedOn <= record.lastReviewed ? [claim.checkedOn] : []).sort();
  const architecture = architectureFor(record);
  return {
    slug: record.slug, name: record.name, molecularClass: record.molecularClass,
    tiers, claimCount: claims.length, checkedCount: checks.length,
    oldestCheck: checks[0] ?? null, latestCheck: checks.at(-1) ?? null,
    provenance: architecture ? architecture.provenance?.revision ?? "reference" as const : null,
  };
}
export type CoverageRow = ReturnType<typeof coverageRow>;

function summary(rows: readonly CoverageRow[]) {
  const oldest = rows.flatMap(row => row.oldestCheck ? [row.oldestCheck] : []).sort();
  const latest = rows.flatMap(row => row.latestCheck ? [row.latestCheck] : []).sort();
  return {
    recordCount: rows.length,
    recordsWithClaims: rows.filter(row => row.claimCount > 0).length,
    claimCount: rows.reduce((sum, row) => sum + row.claimCount, 0),
    checkedCount: rows.reduce((sum, row) => sum + row.checkedCount, 0),
    oldestCheck: oldest[0] ?? null,
    latestCheck: latest.at(-1) ?? null,
    illustrated: rows.filter(row => row.provenance !== null).length,
    tiers: EVIDENCE_TIERS.map(tier => ({
      tier, claims: rows.reduce((sum, row) => sum + row.tiers[tier], 0),
      records: rows.filter(row => row.tiers[tier] > 0).length,
    })),
    provenance: (Object.keys(atlasProvenance) as AtlasProvenance[]).map(kind => ({
      kind, records: rows.filter(row => row.provenance === kind).length,
    })),
  };
}

export function evidenceCoverage(records: readonly Compound[]) {
  const rows = records.map(coverageRow).sort((a, b) => a.name.localeCompare(b.name, "en") || a.slug.localeCompare(b.slug,"en"));
  return {
    catalog: summary(rows),
    classes: MOLECULAR_CLASSES.flatMap(id => {
      const members = rows.filter(row => row.molecularClass === id);
      return members.length ? [{ id, label: CLASS_META[id].label, ...summary(members) }] : [];
    }),
    rows,
  };
}

export type EvidenceCoverage = ReturnType<typeof evidenceCoverage>;
