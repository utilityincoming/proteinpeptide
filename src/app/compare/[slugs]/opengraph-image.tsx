import { notFound } from "next/navigation";
import { getCompound } from "@/lib/catalog";
import { recordCard } from "@/components/RecordCard";
import { socialCardSize } from "@/components/SocialCard";

export const alt = "Paired structural measurements and evidence";
export const size = socialCardSize;
export const contentType = "image/png";
export default async function Image({
  params,
}: {
  params: Promise<{ slugs: string }>;
}) {
  const parts = (await params).slugs.split("-vs-");
  if (parts.length !== 2 || parts[0] >= parts[1]) notFound();
  return recordCard(parts.map((slug) => getCompound(slug) ?? notFound()));
}
