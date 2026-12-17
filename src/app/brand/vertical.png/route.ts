import { socialCard } from "@/components/SocialCard";

export const dynamic = "force-static";

export function GET() {
  return socialCard({ kind: "vertical" });
}
