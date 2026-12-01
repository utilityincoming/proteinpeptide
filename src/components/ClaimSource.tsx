import type { Claim } from "@/lib/compound";
import { evidenceDate } from "@/lib/evidence-copy";

export function ClaimSource({ claim }: { claim: Claim }) {
  const href = claim.locator?.url ?? claim.url;
  const label = claim.locator?.label ?? claim.source;

  return (
    <div className="space-y-1 font-sans text-sm leading-relaxed text-muted">
      {claim.locator && <p>{claim.source}</p>}
      <p>{href ? <a data-primary-source={!claim.placeholder && ["clinical", "preclinical", "reference"].includes(claim.tier) ? "" : undefined} href={href} className="text-nitrogen underline underline-offset-2">{label}</a> : label}</p>
      <p className="text-xs">
        {evidenceDate(claim)} · {claim.checkedOn && !claim.placeholder
          ? <>Source passage checked <time dateTime={claim.checkedOn}>{claim.checkedOn}</time></>
          : claim.placeholder ? "Placeholder citation" : "Passage check date unavailable"}
      </p>
      {claim.scope && <p className="text-xs">Scope · {claim.scope}</p>}
    </div>
  );
}
