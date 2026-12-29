import { molecularFormDataset } from "@/lib/molecular-forms";

export const dynamic = "force-static";

export function GET() {
  return Response.json(molecularFormDataset(), {
    headers: { "X-Robots-Tag": "noindex" },
  });
}
