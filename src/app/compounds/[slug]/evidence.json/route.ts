import { compounds, getCompound } from "@/lib/catalog";
import { evidenceExport } from "@/lib/evidence-export";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return compounds.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const compound = getCompound((await context.params).slug);
  if (!compound) return new Response(null, { status: 404 });
  return Response.json(evidenceExport(compound), { headers: { "X-Robots-Tag": "noindex" } });
}
