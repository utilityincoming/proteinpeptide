import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CompoundView } from "@/components/CompoundView";
import { InsulinFigure } from "@/components/InsulinFigure";
import { OxytocinFigure } from "@/components/OxytocinFigure";
import { compounds, getCompound } from "@/lib/catalog";
import { molecularData } from "@/lib/molecular-data";
import { brandedTitle } from "@/lib/site";
import { compoundDescription } from "@/lib/compound-description";
import { hasVerifiedClaims } from "@/lib/compound";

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
  const hasVisibleClaims = hasVerifiedClaims(compound);
  const description = compoundDescription(compound);
  const topic = molecularData(compound).sequenceSource ? "Sequence and evidence" : "Identity and evidence";
  const specificTitle = slug === "hgh" ? "Human growth hormone (HGH) — 191 amino acids and IGF-I" : undefined;
  const path = `/compounds/${compound.slug}`;
  return {
    title: {
      absolute: specificTitle ?? brandedTitle(`${compound.name} — ${topic}`, " | Protein Peptide"),
    },
    description,
    robots: hasVisibleClaims ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: path },
    openGraph: {
      title: specificTitle ?? `${compound.name} · Protein Peptide`,
      description,
      url: path,
      siteName: "Protein Peptide",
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
