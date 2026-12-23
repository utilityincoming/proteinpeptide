import type { Cell, ComparisonProfile } from "./comparison-rows";
import { CLASS_META, MARKET_META, PART_META, TIER_META, citedClaims, tiersPresent, type Compound } from "./compound";
import { claimPath } from "./evidence-export";
import { MASS_BASIS_META, massBasis } from "./mass-basis";
import { molecularData } from "./molecular-data";
import { profileLayout } from "./profile-layout";

// Only reviewed claim passages qualify. Keep the study context in the excerpt.
const targetPassages = new Map([
  ["fst-uniprot", "binds activin"],
  ["tirzepatide-mounjaro", "glucagon-like peptide-1 receptor agonist"],
  ["pmid-40609154", "amylin receptors 1 and 3"],
  ["pmid-35985340", "GIP receptor"],
]);

function primaryTarget(compound: Compound): Cell | null {
  for (const claim of citedClaims(compound)) {
    const phrase = targetPassages.get(claim.id);
    if (!phrase || claim.placeholder) continue;
    const text = claim.text.split(/(?<=[.!?])\s+/).find(line => line.includes(phrase));
    if (text) return { text, href: claimPath(compound, claim) };
  }
  return null;
}

/** Chain layout and visible ends. The full sequence stays in the alignment below the table. */
function sequenceSummary({ chains, notation }: ReturnType<typeof molecularData>) {
  if (chains.length > 1) {
    return `${chains.length} chains of ${chains.map(({ sequence }) => sequence.length).join(" and ")} residues`;
  }
  if (!notation) return null;
  const parts = notation.split("-");
  return parts.length <= 12 ? notation : `${parts.slice(0, 5).join("-")} … ${parts.slice(-4).join("-")}`;
}

const listed = 2;

function trialEndpoints(compound: Compound, layout: ReturnType<typeof profileLayout>): Cell[] {
  const charted = [...layout.studies, ...(layout.observation ? [layout.observation] : [])];
  if (!charted.length) {
    const count = citedClaims(compound).filter(c => c.tier === "clinical" && !c.placeholder).length;
    return [{ text: count ? `No charted endpoint. The record cites ${count} clinical ${count === 1 ? "claim" : "claims"}.` : "No clinical claims cited" }];
  }
  const cells: Cell[] = charted.slice(0, listed).map(({ chart, finding }) => ({
    // Profile charts have no trial name, so their title already states the endpoint.
    ...(chart.trial === chart.study.endpoint ? {} : { heading: chart.trial }),
    text: chart.study.endpoint,
    href: claimPath(compound, finding),
  }));
  const more = charted.length - listed;
  if (more > 0) cells.push({ text: `${more} more on the record`, href: `/compounds/${compound.slug}` });
  return cells;
}

function evidenceCaveats(compound: Compound, layout: ReturnType<typeof profileLayout>): Cell[] {
  const cells: Cell[] = [];
  const { finding } = layout;
  if (finding?.limitation) cells.push({ text: finding.limitation, href: claimPath(compound, finding) });
  const cited = new Set(layout.tiers.map(({ tier }) => tier));
  if (!cited.has("clinical")) cells.push({ text: "No clinical evidence is cited." });
  if (!cited.has("reference")) cells.push({ text: "No reference record is cited." });
  return cells.length ? cells : [{ text: "None recorded" }];
}

export function comparisonProfile(compound: Compound): ComparisonProfile {
  const molecular = molecularData(compound);
  const layout = profileLayout(compound);
  const tiers = tiersPresent(compound);
  const sequence = sequenceSummary(molecular);
  return {
    slug: compound.slug,
    name: compound.name,
    className: CLASS_META[compound.molecularClass].label,
    status: `${MARKET_META[compound.market].label} (${PART_META[compound.part].label})`,
    highestTier: tiers.length ? { id: tiers[0], label: `${TIER_META[tiers[0]].label} (${TIER_META[tiers[0]].short})` } : null,
    tiers: tiers.map(tier => TIER_META[tier].label),
    claimCount: citedClaims(compound).length,
    residues: molecular.count === undefined ? null
      : { count: molecular.count, source: molecular.countSource, basis: molecular.countBasis },
    sequence: sequence ? { text: sequence, source: molecular.sequenceSource } : null,
    mass: molecular.weight === undefined ? null : { value: molecular.weight, source: molecular.weightSource },
    massBasis: MASS_BASIS_META[massBasis(molecular)].label,
    endpoints: trialEndpoints(compound, layout),
    caveats: evidenceCaveats(compound, layout),
    target: primaryTarget(compound),
  };
}
