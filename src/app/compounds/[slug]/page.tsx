import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CompoundView } from "@/components/CompoundView";
import { InsulinFigure } from "@/components/InsulinFigure";
import { OxytocinFigure } from "@/components/OxytocinFigure";
import { compounds, getCompound } from "@/lib/catalog";
import { isStub } from "@/lib/compound";

type Params = { slug: string };

const illustrations: Record<string, ReactNode> = {
  insulin: <InsulinFigure inRecord />,
  oxytocin: <OxytocinFigure />,
};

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
  const path = `/compounds/${compound.slug}`;
  return {
    title: `${compound.name} — ${kind}`,
    description: compound.overview,
    alternates: { canonical: path },
    openGraph: {
      title: `${compound.name} · Protein Peptide`,
      description: compound.overview,
      url: path,
      type: "article",
    },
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
  return <CompoundView compound={compound} illustration={illustrations[compound.slug]} />;
}
