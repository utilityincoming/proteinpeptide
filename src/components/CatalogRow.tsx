import Link from "next/link";
import { MARKET_META } from "@/lib/compound";
import { KindMark, TierLabel } from "./HomeFigures";
import { CompareButton } from "./ComparisonState";
import type { CatalogEntry } from "./RecordIndex";

export function CatalogRow({ compound, chartsOnly }: { compound: CatalogEntry; chartsOnly: boolean }) {
  const { tiers, chartTrial } = compound;
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] border-b border-rule transition-colors hover:bg-nitrogen-wash/60 has-[button[aria-pressed=true]]:bg-nitrogen-wash">
      <Link
        href={`/compounds/${compound.slug}${chartsOnly ? "#clinical-chart" : ""}`}
        prefetch={false}
        className="group col-span-full row-start-1 grid min-h-14 grid-cols-subgrid gap-y-2 py-3 sm:pl-2"
      >
        <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0.5">
          <span className="flex min-w-0 items-center gap-2 font-serif text-lg leading-tight sm:text-xl text-ink group-hover:text-nitrogen group-hover:underline group-hover:underline-offset-4">
            <KindMark kind={compound.kind} />
            <span className="[overflow-wrap:anywhere]">{compound.name}</span>
          </span>
          <span className="rounded border border-rule px-1.5 py-0.5 text-xs font-medium text-ink-soft">
            <span className="sr-only">Catalog status </span>
            {MARKET_META[compound.market].label}
          </span>
        </span>
        <span className="col-span-full flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:col-span-1 sm:col-start-1">
          <span className="text-xs font-semibold tracking-wide text-muted uppercase">Evidence</span>
          {tiers.length ? tiers.map(tier => <TierLabel key={tier} tier={tier} />) : (
            <span className="text-muted">Stub</span>
          )}
        </span>
        {chartsOnly && (
          <span className="col-span-full text-sm sm:col-span-1 sm:col-start-1 font-semibold text-nitrogen group-hover:underline">{chartTrial} chart →</span>
        )}
      </Link>
      <div className="relative col-start-2 row-start-1 self-start sm:self-center">
        <CompareButton slug={compound.slug} name={compound.name} compact />
      </div>
    </li>
  );
}
