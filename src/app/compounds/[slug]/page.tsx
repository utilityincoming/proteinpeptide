import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompoundView } from "@/components/CompoundView";
import { compounds, getCompound } from "@/lib/catalog";
import { isStub } from "@/lib/compound";

type Params = { slug: string };

export function generateStaticParams() {
  return compounds.map((compound) => ({ slug: compound.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const compound = getCompound(slug);
  if (!compound) return { title: "Not found" };
  const kind = isStub(compound) ? "Stub" : "Monograph";
  return {
    title: `${compound.name} — ${kind}`,
    description: compound.overview,
  };
}

export default async function CompoundPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const compound = getCompound(slug);
  if (!compound) notFound();
  return <CompoundView compound={compound} />;
}
