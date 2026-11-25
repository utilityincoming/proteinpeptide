import { socialCard, socialCardSize } from "@/components/SocialCard";
import { compounds, getCompound } from "@/lib/catalog";
import { CLASS_META, MARKET_META, TIER_META, tiersPresent } from "@/lib/compound";
import { molecularData } from "@/lib/molecular-data";

export const alt = "Compound identity and evidence card on Protein Peptide.";
export const size = socialCardSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return compounds.map((compound) => ({ slug: compound.slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const compound = getCompound(slug);
  if (!compound) {
    return socialCard(
      "Protein Peptide",
      "Evidence-tiered reference for peptides and bioactive proteins.",
      <div />,
    );
  }

  const classLabel = CLASS_META[compound.molecularClass].label;
  const marketLabel = MARKET_META[compound.market].label;
  const molecular = molecularData(compound);
  const tiers = tiersPresent(compound);
  const highestTier = tiers[0] ? TIER_META[tiers[0]].label : "Catalog entry";

  return socialCard(
    compound.name,
    `${classLabel} · ${marketLabel}`,
    <div
      style={{
        width: "100%",
        border: "2px solid #d4dfea",
        borderRadius: 21,
        backgroundColor: "#ffffff",
        padding: 27,
        display: "flex",
        flexDirection: "column",
        gap: 17,
      }}
    >
      <span style={{ fontSize: 26, fontWeight: 700 }}>Record summary</span>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #d4dfea",
          paddingTop: 17,
        }}
      >
        <span style={{ fontSize: 21 }}>Highest tier</span>
        <span
          style={{
            fontSize: 20,
            color: "#194fb3",
            backgroundColor: "#eaf2fe",
            borderRadius: 6,
            padding: "5px 10px",
          }}
        >
          {highestTier}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 21 }}>Residues</span>
        <span style={{ fontSize: 20, color: "#354963" }}>
          {molecular.count !== undefined ? `${molecular.count} aa` : "Not recorded"}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 21 }}>Weight</span>
        <span style={{ fontSize: 20, color: "#354963" }}>
          {molecular.weight !== undefined ? `${molecular.weight} g/mol` : "Not recorded"}
        </span>
      </div>
    </div>,
  );
}
