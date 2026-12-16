import Link from "next/link";
import { MARKET_META, TIER_META } from "@/lib/compound";
import { KindMark } from "./HomeFigures";
import { CompareButton } from "./ComparisonState";
import type { CatalogEntry } from "./RecordIndex";

export function CatalogRow({ compound, chartsOnly }: { compound: CatalogEntry; chartsOnly: boolean }) {
  const { tiers, chartTrial } = compound;
  return (
    <li className="flex items-center gap-1 border-b border-rule has-[button[aria-pressed=true]]:border-l-4 has-[button[aria-pressed=true]]:border-l-nitrogen has-[button[aria-pressed=true]]:bg-nitrogen-wash">
      <Link
        href={`/compounds/${compound.slug}${chartsOnly ? "#clinical-chart" : ""}`}
        prefetch={false}
        className="group grid min-w-0 flex-1 grid-cols-[1.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-0.5 rounded-md py-2 transition-colors sm:grid-cols-[1.5rem_minmax(0,1fr)_auto] sm:px-2 sm:hover:bg-nitrogen-wash"
      >
        <span className="translate-y-0.5 self-center">
          <KindMark kind={compound.kind} />
        </span>
        <span className="min-w-0">
          <span className="font-serif text-xl text-ink transition-colors group-hover:text-nitrogen">
            {compound.name}
          </span>
          {chartsOnly && (
            <span className="block text-sm font-semibold text-nitrogen group-hover:underline">{chartTrial} chart →</span>
          )}
          <span className="mt-0.5 block text-xs tracking-[0.12em] text-muted uppercase sm:hidden">
            {MARKET_META[compound.market].label}
          </span>
        </span>
        <span className="col-start-2 text-xs tracking-[0.12em] text-ink-soft uppercase sm:col-start-auto sm:text-right">
          <span className="hidden sm:inline">
            {MARKET_META[compound.market].label}
            {" · "}
          </span>
          {tiers.length === 0 ? "Stub" : (
            <>
              <span aria-hidden className="lining-nums tabular-nums">{tiers.map((tier, i) => <span key={tier}>{i > 0 && " · "}<abbr title={TIER_META[tier].label}>{TIER_META[tier].short}</abbr></span>)}</span>
              <span className="sr-only">Evidence tiers: {tiers.map((tier) => TIER_META[tier].label).join(", ")}</span>
            </>
          )}
        </span>
      </Link>
      <CompareButton slug={compound.slug} name={compound.name} compact />
    </li>
  );
}
