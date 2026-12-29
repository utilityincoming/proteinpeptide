import { chemistryDataset } from "@/lib/molecular-chemistry";

export const dynamic = "force-static";

export function GET() {
  return Response.json(chemistryDataset(), {
    headers: { "X-Robots-Tag": "noindex" },
  });
}
