import { citedClaims, TIER_META, type Claim, type Compound } from "./compound";

export type EvidenceSource = Pick<Claim, "source" | "date" | "tier" | "url" | "placeholder">;

export function evidenceDate(source: EvidenceSource): string {
  if (source.placeholder) {
    return source.date ? `Source date unverified · Catalog date ${source.date}` : "Source date unavailable";
  }
  if (!source.date) return "Source date unavailable";
  return /registry lookup/i.test(source.source)
    ? `Registry lookup ${source.date}`
    : `Source date ${source.date}`;
}

export function evidenceStatus(compound: Compound): string {
  const claims = citedClaims(compound);
  if (!claims.length) return "No cited claims";
  if (claims.every((claim) => claim.placeholder)) return "Placeholder citations only";
  if (claims.some((claim) => claim.placeholder)) return "Cited evidence includes placeholders";
  return "Cited evidence";
}

export function evidenceSummary(compound: Compound): string {
  return [...new Set(citedClaims(compound).map((claim) => {
    const tier = TIER_META[claim.tier].label;
    return `${tier}${claim.placeholder ? " placeholder" : ""} · ${evidenceDate(claim)}`;
  }))].join(". ");
}

const participantFormat = new Intl.NumberFormat("en-US");

export function participantCount(count: number | null, withLabel = false) {
  if (count === null) return withLabel ? "Sample size unavailable in abstract" : "Unavailable in abstract";
  return participantFormat.format(count) + (withLabel ? " participants" : "");
}
