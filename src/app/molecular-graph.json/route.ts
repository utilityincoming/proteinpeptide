import { compounds } from "@/lib/catalog";
import { knowledgeGraph } from "@/lib/knowledge-graph";

export const dynamic = "force-static";

export function GET() {
  return Response.json(knowledgeGraph(compounds), {
    headers: { "X-Robots-Tag": "noindex" },
  });
}
