import { TIER_META, type EvidenceTier } from "@/lib/compound";

const tone: Record<EvidenceTier, string> = {
  reference: "border-[#1f4d48] text-[#143633] bg-[#e6f0ee]",
  clinical: "border-[#1f4d48] text-[#143633] bg-[#e6f0ee]",
  preclinical: "border-[#5c564e] text-[#2c2824] bg-[#f3efe8]",
  third_party: "border-[#5c564e] text-[#2c2824] bg-[#f3efe8]",
  vendor_reported: "border-[#8a5a1a] text-[#4a2f0c] bg-[#f8f1e4]",
  community: "border-[#8a5a1a] text-[#4a2f0c] bg-[#f8f1e4]",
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
