import { notFound } from "next/navigation";
import { guides } from "@/lib/guides";
import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "Protein Peptide evidence guide";
export const size = socialCardSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ topic: slug }));
}

export default async function Image({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const guide = guides.find(g => g.slug === topic) ?? notFound();
  return socialCard({ kind: "guide", title: guide.title, category: guide.area, descriptor: "Evidence guides" });
}
