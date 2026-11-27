import { socialCard, socialCardSize } from "@/components/SocialCard";
import { compounds, getCompound } from "@/lib/catalog";
import { CLASS_META, MARKET_META, citedClaims, groupClaimsByTier } from "@/lib/compound";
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
  const claims = citedClaims(compound);
  const checked = claims.filter((claim) => !claim.placeholder);
  const tiers = groupClaimsByTier(checked.length ? checked : claims);
  const placeholdersOnly = claims.length > 0 && checked.length === 0;
  const evidenceLabel = placeholdersOnly ? "Placeholders only" : tiers[0]?.meta.label ?? "No cited claims";
  const evidenceNote = placeholdersOnly
    ? tiers.map(({ meta }) => meta.label).join(" · ")
    : checked.length < claims.length ? "Includes placeholders" : undefined;
  const molecularValues = [
    molecular.count !== undefined ? `${molecular.count} residues` : undefined,
    molecular.weight !== undefined ? `${molecular.weight} g/mol` : undefined,
  ].filter(Boolean);

  return socialCard(
    compound.name,
    `${classLabel} · ${marketLabel}`,
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        padding: "28px 32px",
        border: "2px solid #d4dfea",
        borderLeft: "6px solid #194fb3",
        borderRadius: 20,
        backgroundColor: "#ffffff",
      }}
    >
      <span style={{ fontSize: 22, color: "#354963" }}>Evidence</span>
      <span style={{ fontSize: 38, lineHeight: 1.1, fontWeight: 700, color: "#194fb3" }}>
        {evidenceLabel}
      </span>
      {evidenceNote && <span style={{ fontSize: 28, color: "#354963" }}>{evidenceNote}</span>}
      {molecularValues.length > 0 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            borderTop: "1px solid #d4dfea",
            paddingTop: 16,
            fontSize: 26,
            color: "#354963",
          }}
        >
          {molecularValues.map((value) => <span key={value}>{value}</span>)}
        </div>
      )}
    </div>,
    compound.name.length >= 20 ? 58 : 69,
  );
}
