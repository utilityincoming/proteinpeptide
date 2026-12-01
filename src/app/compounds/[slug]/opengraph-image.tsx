import { notFound } from "next/navigation";
import { compounds, getCompound } from "@/lib/catalog";
import { recordCard } from "@/components/RecordCard";
import { socialCardSize } from "@/components/SocialCard";

export const alt = "Compound identity and evidence";
export const size = socialCardSize;
export const contentType = "image/png";
export function generateStaticParams() { return compounds.map(({slug}) => ({slug})); }
export default async function Image({params}: {params: Promise<{slug:string}>}) {
  const compound = getCompound((await params).slug) ?? notFound();
  return recordCard([compound]);
}
