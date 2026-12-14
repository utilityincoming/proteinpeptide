import { compounds } from "@/lib/catalog";
import { EVIDENCE_TIERS, TIER_META } from "@/lib/compound";
import { evidenceDate } from "@/lib/evidence-copy";
import { molecularData } from "@/lib/molecular-data";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    schemaVersion: 1,
    tiers: EVIDENCE_TIERS.map(id => ({ id, label: TIER_META[id].short })),
    compounds: compounds.map(record => {
      const { notation, chains, sequenceSource } = molecularData(record);
      return {
        ...record,
        claims: record.claims.map(claim => ({ ...claim, dateLabel: evidenceDate(claim) })),
        notation, chains, sequenceSource,
      };
    }),
  });
}
