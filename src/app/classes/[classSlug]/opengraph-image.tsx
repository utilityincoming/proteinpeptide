import { notFound } from "next/navigation";
import { classRow, hubs } from "@/lib/class-hubs";
import { EVIDENCE_TIERS, TIER_META } from "@/lib/compound";
import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "Molecular class, recorded residue counts and filing status";
export const size = socialCardSize;
export const contentType = "image/png";
export function generateStaticParams() {
  return hubs.map((h) => ({ classSlug: h.slug }));
}
export default async function Image({
  params,
}: {
  params: Promise<{ classSlug: string }>;
}) {
  const { classSlug } = await params;
  const h = hubs.find((h) => h.slug === classSlug) ?? notFound();
  const rows = h.compounds.map(classRow);
  const counts = rows.flatMap((r) => (r.count === undefined ? [] : [r.count]));
  const tier = EVIDENCE_TIERS.map((t) => TIER_META[t].short).find((t) =>
    rows.some((r) => r.tier === t),
  );
  return socialCard(
    h.meta.label,
    `Molecular class · ${rows.length} records`,
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        backgroundColor: "#ffffff",
        borderLeft: "6px solid #194fb3",
        padding: 22,
        fontSize: 25,
      }}
    >
      <span>
        {counts.length
          ? `Recorded residues: ${Math.min(...counts)}–${Math.max(...counts)}`
          : "Residue count unavailable"}
      </span>
      <span>{[...new Set(rows.map((r) => r.market))].join(" · ")}</span>
      <span>Highest tier: {tier ?? "None"}</span>
    </div>,
  );
}
