import { observationFor } from "./profile-charts";
import { trialsFor } from "./trial-charts";
import { citedClaims, groupClaimsByTier, type Compound } from "./compound";
import { provenance } from "./provenance";

export function profileLayout(compound: Compound) {
  const claims = citedClaims(compound).filter(claim => !claim.placeholder);
  const clinical = claims.filter(claim => claim.tier === "clinical");
  const study = clinical.find(claim => claim.limitation) ?? clinical[0];
  const identityOnly = claims.every(claim => claim.tier === "reference");
  const lead = identityOnly ? "identity"
    : study && compound.market !== "reference" && compound.market !== "research_use_only"
      ? "clinical" : "structure";

  const studies = trialsFor(compound.slug, clinical);
  const trial = studies[0];
  const observation = trial ? undefined : observationFor(compound.slug, clinical);
  return {
    studies, observation,
    displayChart: trial?.chart ?? observation?.chart,
    chart: trial?.chart,
    lead,
    finding: identityOnly ? undefined : trial?.finding ?? observation?.finding ?? study ?? claims.find(claim => claim.limitation),
    tiers: groupClaimsByTier(claims),
    sources: Array.from(new Map(claims.map(claim => {
      const source = provenance(claim);
      return [source.key, source];
    })).values()),
  };
}
