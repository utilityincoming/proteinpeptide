import { registryIdentifiers } from "@/lib/registry-identifiers";
import { profileLayout } from "@/lib/profile-layout";
import { compounds } from "@/lib/catalog";
import { CLASS_META, MARKET_META, PART_META, citedClaims, hasVerifiedClaims, tiersPresent } from "@/lib/compound";
import type { SearchEntry } from "@/lib/catalog-search";
import { evidenceStatus } from "@/lib/evidence-copy";
import { massBasis } from "@/lib/mass-basis";
import { molecularData } from "@/lib/molecular-data";

export const dynamic = "force-static";

export function GET() {
  return Response.json(compounds.map((compound): SearchEntry => {
    const { name, slug, aliases, market, molecularClass, part } = compound;
    const molecular = molecularData(compound);
    const { chains, notation, weight, count, formula } = molecular;
    const { displayChart: chart, studies, observation } = profileLayout(compound);
    return {
      name, slug, kind: compound.kind, part, evidence: evidenceStatus(compound), market, category: molecularClass, weight, count, massBasis: massBasis(molecular), tiers: tiersPresent(compound), verified: hasVerifiedClaims(compound),
      hasChart: Boolean(chart),
      chartTrial: chart?.trial,
      registryIdentifiers: registryIdentifiers(compound),
      names: [name, ...aliases].map((value) => value.toLowerCase()),
      text: [name, slug, ...aliases, CLASS_META[molecularClass].label, PART_META[part].label,
        MARKET_META[market].label, compound.overview, notation, formula, observation?.chart.title, observation?.chart.pmid, ...studies.flatMap(({ chart }) => [chart.trial, chart.title, chart.publicationId]),
        ...citedClaims(compound).map((claim) => claim.summary ?? claim.text)].join(" ").toLowerCase(),
      sequences: chains.map((chain) => chain.sequence.toLowerCase()),
    };
  }));
}
