import { TIER_META, type EvidenceTier } from "@/lib/compound";

const tone: Record<EvidenceTier, string> = {
  reference: "border-teal-800 text-teal-900 bg-teal-50",
  clinical: "border-teal-800 text-teal-900 bg-teal-50",
  preclinical: "border-slate-500 text-slate-800 bg-slate-50",
  third_party: "border-slate-500 text-slate-800 bg-slate-50",
  vendor_reported: "border-amber-700 text-amber-950 bg-amber-50",
  community: "border-amber-700 text-amber-950 bg-amber-50",
};

export function TierBadge({ tier }: { tier: EvidenceTier }) {
  const meta = TIER_META[tier];
  return (
    <span
      title={meta.meaning}
      className={`inline-flex items-baseline gap-1.5 border px-1.5 py-0.5 font-sans text-[0.7rem] font-semibold tracking-wide uppercase ${tone[tier]}`}
    >
      <span className="font-mono tracking-normal">{meta.short}</span>
      <span>{meta.label}</span>
    </span>
  );
}
