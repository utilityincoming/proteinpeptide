import Link from "next/link";
import { CLASS_META, MARKET_META, PART_META, TIER_META, citedClaims, tiersPresent, type Compound } from "@/lib/compound";
import { molecularData } from "@/lib/molecular-data";
import { SourceNote } from "./SourceNote";
import { AttributeTable } from "./AttributeTable";

function measurement(data: ReturnType<typeof molecularData>, field: "count" | "weight") {
  const value = data[field];
  if (value === undefined) return "Not recorded";
  const count = field === "count";
  const source = count ? data.countSource : data.weightSource;
  return <>
    {value} {count ? "residues" : "g/mol"}
    {source && <SourceNote source={source} label={count ? data.countBasis : "Reported in reference"} />}
  </>;
}

// Only reviewed claim passages qualify. Keep the study context in the excerpt.
const targetPassages = new Map([
  ["fst-uniprot", "binds activin"],
  ["tirzepatide-mounjaro", "glucagon-like peptide-1 receptor agonist"],
  ["pmid-40609154", "amylin receptors 1 and 3"],
  ["pmid-35985340", "GIP receptor"],
]);

function primaryTarget(compound: Compound) {
  for (const claim of citedClaims(compound)) {
    const phrase = targetPassages.get(claim.id);
    if (!phrase || claim.placeholder) continue;
    const sentence = claim.text.split(/(?<=[.!?])\s+/).find(line => line.includes(phrase));
    if (sentence) return (
      <Link href={`/compounds/${compound.slug}#claim-${claim.id}`} className="text-nitrogen underline">
        {sentence}
      </Link>
    );
  }
  return null;
}

export function PairAttributes({ compoundA, compoundB }: { compoundA: Compound; compoundB: Compound }) {
  const molA = molecularData(compoundA);
  const molB = molecularData(compoundB);
  const tiersA = tiersPresent(compoundA);
  const tiersB = tiersPresent(compoundB);
  const highestTierA = tiersA[0] ? TIER_META[tiersA[0]].label : "None";
  const highestTierB = tiersB[0] ? TIER_META[tiersB[0]].label : "None";
  const classA = CLASS_META[compoundA.molecularClass].label;
  const classB = CLASS_META[compoundB.molecularClass].label;

  const targetA = primaryTarget(compoundA);
  const targetB = primaryTarget(compoundB);
  const rows = [
    {
      label: "Residue count",
      a: measurement(molA, "count"),
      b: measurement(molB, "count"),
    },
    {
      label: "Residue delta",
      a: molA.count !== undefined && molB.count !== undefined ? "Baseline" : "Not computable",
      b: molA.count !== undefined && molB.count !== undefined
        ? `${molB.count - molA.count > 0 ? "+" : ""}${molB.count - molA.count} residues vs ${compoundA.name}`
        : "Needs a cited count on both records",
    },
    {
      label: "Highest evidence tier",
      a: highestTierA,
      b: highestTierB,
    },
    {
      label: "Molar mass",
      a: measurement(molA, "weight"),
      b: measurement(molB, "weight"),
    },
    {
      label: "Molecular class",
      a: classA,
      b: classB,
    },
    {
      label: "Regulatory / filing status",
      a: `${MARKET_META[compoundA.market].label} (${PART_META[compoundA.part].label})`,
      b: `${MARKET_META[compoundB.market].label} (${PART_META[compoundB.part].label})`,
    },
    {
      label: "Evidence tiers present",
      a: tiersA.map((tier) => TIER_META[tier].label).join(", ") || "None",
      b: tiersB.map((tier) => TIER_META[tier].label).join(", ") || "None",
    },
    ...(targetA || targetB ? [{
      label: "Primary mechanism / target",
      a: targetA ?? "Not recorded",
      b: targetB ?? "Not recorded",
    }] : []),
  ];

  function recordLink(record: Compound) {
    return (
      <Link href={`/compounds/${record.slug}`} prefetch={false}
        className="underline decoration-rule underline-offset-2 hover:text-nitrogen">
        {record.name}
      </Link>
    );
  }
  return <AttributeTable names={{ a: recordLink(compoundA), b: recordLink(compoundB) }} rows={rows} />;
}
