import { catalogIndex } from "@/lib/catalog-index";

export const dynamic = "force-static";

export function GET() {
  return Response.json(catalogIndex);
}
