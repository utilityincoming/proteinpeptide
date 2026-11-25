import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CompoundView } from "@/components/CompoundView";
import { InsulinFigure } from "@/components/InsulinFigure";
import { OxytocinFigure } from "@/components/OxytocinFigure";
import { compounds, getCompound } from "@/lib/catalog";
import { compoundDescription } from "@/lib/compound-description";
import { CLASS_META, isStub } from "@/lib/compound";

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
  const stub = isStub(compound);
  const classLabel = CLASS_META[compound.molecularClass].label;
  const description = compoundDescription(compound);
  const path = `/compounds/${compound.slug}`;
  return {
    title: {
      absolute: `${compound.name} (${classLabel}) — Sequence, Status & Evidence Record | Protein Peptide`,
    },
    description,
    robots: stub ? { index: false, follow: true } : { index: true, follow: true },
    alternates: { canonical: path },
    openGraph: {
      title: `${compound.name} · Protein Peptide`,
      description,
      url: path,
      type: "article",
      images: [{
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Protein Peptide reference guide, illustrated with the human insulin backbone.",
      }],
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
