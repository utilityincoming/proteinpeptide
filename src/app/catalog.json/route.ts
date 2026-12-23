import { compounds } from "@/lib/catalog";
import { EVIDENCE_TIERS, TIER_META } from "@/lib/compound";
import { evidenceDate } from "@/lib/evidence-copy";
import { methodology } from "@/lib/methodology";
import { identitySources, molecularData } from "@/lib/molecular-data";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    schemaVersion: methodology.catalogSchema,
    tiers: EVIDENCE_TIERS.map(id => ({ id, label: TIER_META[id].short })),
    compounds: compounds.map(record => {
      const { notation, chains, sequenceSource, count, precursorCount } = molecularData(record);
      return {
        ...record,
        claims: record.claims.map(claim => ({ ...claim, dateLabel: evidenceDate(claim) })),
        notation, chains, sequenceSource,
        residueCount: count ?? null,
        precursorCount,
        identitySources: identitySources(record).map(claim => claim.id),
      };
    }),
  });
}
