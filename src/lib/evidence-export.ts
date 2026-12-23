import { TIER_META, citedClaims, dateStatus, type Claim, type Compound } from "./compound";
import { toCsv } from "./csv";
import { evidenceDate } from "./evidence-copy";
import { methodology } from "./methodology";
import { absoluteUrl } from "./site";

export const claimPath = (compound: Pick<Compound, "slug">, claim: Pick<Claim, "id">) =>
  `/compounds/${compound.slug}#claim-${claim.id}`;

/** Text behind Copy citation. The browser adds the claim link for its own origin. */
export function claimCitation(compound: Compound, claim: Claim) {
  return [
    `Protein Peptide · ${compound.name}`,
    claim.summary ?? claim.text,
    claim.sequence,
    `Evidence tier: ${TIER_META[claim.tier].label}`,
    evidenceDate(claim),
    `Source: ${claim.source}`,
    claim.locator?.label,
    claim.locator?.url ?? claim.url,
    claim.checkedOn ? `Source passage checked ${claim.checkedOn}` : undefined,
    claim.scope ? `Scope · ${claim.scope}` : undefined,
    claim.placeholder ? "Citation status: Placeholder, pending verification." : undefined,
  ].filter(Boolean).join("\n");
}

function evidenceRow(compound: Compound, claim: Claim) {
  return {
    compound: compound.name,
    claimId: claim.id,
    claimUrl: absoluteUrl(claimPath(compound, claim)),
    tier: TIER_META[claim.tier].short,
    statement: claim.summary ?? claim.text,
    limitation: claim.limitation ?? null,
    scope: claim.scope ?? null,
    sequence: claim.sequence ?? null,
    source: claim.source,
    sourceUrl: claim.url ?? null,
    passageUrl: claim.locator?.url ?? null,
    date: claim.date,
    dateLabel: evidenceDate(claim),
    dateStatus: dateStatus(claim),
    checkedOn: claim.checkedOn ?? null,
  };
}

export function evidenceExport(compound: Compound) {
  return {
    record: { slug: compound.slug, name: compound.name, url: absoluteUrl(`/compounds/${compound.slug}`), lastReviewed: compound.lastReviewed },
    methodology,
    claims: citedClaims(compound).map(claim => evidenceRow(compound, claim)),
  };
}

export function evidenceCsv(compound: Compound) {
  const { claims } = evidenceExport(compound);
  if (!claims.length) return "";
  const columns = Object.keys(claims[0]) as (keyof typeof claims[number])[];
  return toCsv([columns, ...claims.map(row => columns.map(key => row[key]))]);
}
