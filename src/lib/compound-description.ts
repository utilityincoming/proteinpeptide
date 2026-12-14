import { CLASS_META, MARKET_META, TIER_META, citedClaims, type Compound } from "./compound";
import { molecularData } from "./molecular-data";
import { evidenceDate, evidenceStatus } from "./evidence-copy";

export function compoundDescription(compound: Compound): string {
  const group = CLASS_META[compound.molecularClass].label;
  const filing = compound.market === "research_use_only" ? MARKET_META[compound.market].label : group;
  const claims = citedClaims(compound);
  if (claims.some(c => c.limitation && !c.highlight)) {
    const count = molecularData(compound).count;
    if (!count || !claims.some(c => c.tier === "preclinical" && !c.placeholder)) {
      return compound.overview;
    }
    const subjects = claims.some(c => c.tier === "clinical")
      ? "human and preclinical studies" : "preclinical studies";
    return `${compound.name} · ${filing}. Review the ${count}-residue sequence, structural features and findings from ${subjects}, with sources and study limits.`;
  }
  const lead = `${compound.name} · ${filing}. ${evidenceStatus(compound)}.`;
  const first = claims.find((claim) => !claim.placeholder);
  if (!first) return claims.length ? `${lead} Source dates unverified.` : lead;
  const tier = TIER_META[first.tier].label;
  return `${lead} ${tier} · ${evidenceDate(first)}.`;
}
