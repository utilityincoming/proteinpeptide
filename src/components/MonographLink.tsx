import Link from "next/link";
import type { ReactNode } from "react";
import { getCompound } from "@/lib/catalog";
import { hasVerifiedClaims, MARKET_META } from "@/lib/compound";
import { molecularData } from "@/lib/molecular-data";
import { TierBadge } from "./TierBadge";

export function MonographLink({ slug, fragment = "", showStatus = false, children }: {
  slug: string; fragment?: string; showStatus?: boolean; children: ReactNode;
}) {
  const record = getCompound(slug);
  if (!record || !hasVerifiedClaims(record)) return <>{children}</>;
  const link = <Link href={`/compounds/${record.slug}${fragment}`} className="text-nitrogen underline underline-offset-4">{children}</Link>;
  if (!showStatus) return link;

  // The badge describes the structural reference, not every claim on the record.
  const { countSource } = molecularData(record);
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
      {link}
      {countSource && <TierBadge compact tier={countSource.tier} />}
      {record.market === "research_use_only" && (
        <span className="rounded bg-muted/10 px-1.5 py-0.5 text-xs font-semibold text-muted">
          {MARKET_META[record.market].label}
        </span>
      )}
    </span>
  );
}
