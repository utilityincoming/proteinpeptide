import { CLASS_META, tiersPresent, type Compound } from "@/lib/compound";
import { classRow } from "@/lib/class-hubs";
import { socialCard } from "./SocialCard";

export function recordCard([first, second]: Compound[]) {
  if (second) return socialCard({ kind: "comparison", names: [first.name, second.name] });
  const row = classRow(first);
  const tier = tiersPresent(first)[0];
  const count = row.count === undefined ? "Residue count unavailable" : `${row.count} residues`;
  return socialCard({
    kind: "compound", name: row.name, descriptor: CLASS_META[first.molecularClass].label,
    data: `${count} · ${row.market}`, tier: row.tier,
    ticks: !tier ? 0 : tier === "reference" || tier === "clinical" ? 3
      : tier === "preclinical" || tier === "third_party" ? 2 : 1,
  });
}
