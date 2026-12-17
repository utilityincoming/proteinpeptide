import { notFound } from "next/navigation";
import { hubs } from "@/lib/class-hubs";
import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "Molecular class and record count";
export const size = socialCardSize;
export const contentType = "image/png";
export function generateStaticParams() {
  return hubs.map((h) => ({ classSlug: h.slug }));
}
export default async function Image({
  params,
}: {
  params: Promise<{ classSlug: string }>;
}) {
  const { classSlug } = await params;
  const h = hubs.find((h) => h.slug === classSlug) ?? notFound();
  return socialCard({
    kind: "guide", title: h.meta.label, category: "Molecular class",
    descriptor: `${h.compounds.length} records`,
  });
}
