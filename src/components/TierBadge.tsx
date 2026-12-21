import { TIER_META, type EvidenceTier } from "@/lib/compound";

const tone: Record<EvidenceTier, string> = {
  reference: "border-reference text-reference bg-reference/10",
  clinical: "border-reference text-reference bg-reference/10",
  preclinical: "border-muted text-ink-soft bg-muted/10",
  third_party: "border-muted text-ink-soft bg-muted/10",
  vendor_reported: "border-amber text-amber bg-amber/10",
  community: "border-amber text-amber bg-amber/10",
};

export function TierBadge({ tier, compact = false }: { tier: EvidenceTier; compact?: boolean }) {
  const meta = TIER_META[tier];
  return (
    <span
      title={compact ? `${meta.label} · ${meta.meaning}` : meta.meaning}
      className={`inline-flex items-baseline gap-1.5 border px-1.5 py-0.5 text-[0.7rem] font-semibold tracking-wide uppercase ${tone[tier]}`}
    >
      <span aria-hidden className="font-mono lining-nums tabular-nums tracking-normal">{meta.short}</span>
      <span className={compact ? "sr-only" : undefined}>{meta.label}</span>
    </span>
  );
}
