import type { ComparisonRecord } from "@/components/Comparison";
import { compounds, getCompound } from "@/lib/catalog";
import { comparisonProfile } from "@/lib/comparison-profile";
import { relatedCompounds } from "@/lib/related-compounds";
import { CLASS_META, MARKET_META, citedClaims, groupClaimsByTier } from "@/lib/compound";
import { evidenceStatus } from "@/lib/evidence-copy";
import { molecularData } from "@/lib/molecular-data";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return compounds.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const compound = getCompound((await context.params).slug);
  if (!compound) return new Response(null, { status: 404 });

  const record: ComparisonRecord = {
    slug: compound.slug,
    name: compound.name,
    market: MARKET_META[compound.market].label,
    category: CLASS_META[compound.molecularClass].label,
    status: evidenceStatus(compound),
    molecular: molecularData(compound),
    profile: comparisonProfile(compound),
    claims: groupClaimsByTier(citedClaims(compound)).slice(0, 3).map(({ claims }) => {
      const { summary, text, ...claim } = claims[claims.length - 1];
      return { ...claim, text: summary ?? text };
    }),
    related: relatedCompounds(compound, 3).map(({ name, slug, market }) => ({ name, slug, market: MARKET_META[market].label })),
  };
  return Response.json(record, { headers: { "X-Robots-Tag": "noindex" } });
}
