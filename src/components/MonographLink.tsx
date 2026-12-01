import Link from "next/link";
import type { ReactNode } from "react";
import { getCompound } from "@/lib/catalog";
import { hasVerifiedClaims } from "@/lib/compound";

export function MonographLink({ slug, fragment = "", children }: {
  slug: string; fragment?: string; children: ReactNode;
}) {
  const record = getCompound(slug);
  if (!record || !hasVerifiedClaims(record)) return <>{children}</>;
  return <Link href={`/compounds/${record.slug}${fragment}`} className="text-nitrogen underline underline-offset-4">{children}</Link>;
}
