import { CLASS_META, MARKET_META, TIER_META, citedClaims, type Compound } from "./compound";
import { evidenceDate, evidenceStatus } from "./evidence-copy";

export function compoundDescription(compound: Compound): string {
  const group = CLASS_META[compound.molecularClass].label;
  const filing = compound.market === "research_use_only" ? MARKET_META[compound.market].label : group;
  const claims = citedClaims(compound);
  const lead = `${compound.name} · ${filing}. ${evidenceStatus(compound)}.`;
  const first = claims.find((claim) => !claim.placeholder);
  if (!first) return claims.length ? `${lead} Source dates unverified.` : lead;
  const tier = TIER_META[first.tier].label;
  return `${lead} ${tier} · ${evidenceDate(first)}.`;
}
