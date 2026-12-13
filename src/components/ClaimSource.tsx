import Link from "next/link";
import { TierBadge } from "./TierBadge";
import { provenance } from "@/lib/provenance";
import { DATE_STATUS_LABEL, dateStatus, type Claim } from "@/lib/compound";
import { evidenceDate } from "@/lib/evidence-copy";

export function ClaimSource({ claim }: { claim: Claim }) {
  const { href, title, id } = provenance(claim);
  const label = claim.locator?.label ?? title;
  const pmid = claim.url?.match(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/?$/)?.[1];

  return (
    <div className="space-y-1 font-sans text-sm leading-relaxed text-muted">
      <p>
        <TierBadge tier={claim.tier} /> {claim.locator && title}{" "}
        {href ? (
          <a
            data-primary-source={
              !claim.placeholder &&
              ["clinical", "preclinical", "reference"].includes(claim.tier)
                ? ""
                : undefined
            }
            href={href}
            className="text-nitrogen underline underline-offset-2"
          >
            {label}
          </a>
        ) : (
          label
        )}
        {pmid && (
          <> · <a data-primary-source="" className="text-nitrogen underline underline-offset-2"
            href={`https://europepmc.org/article/MED/${pmid}`}>Europe PMC abstract</a></>
        )}
      </p>
      <p className="text-xs">
        <span data-date-status={dateStatus(claim)} className="mr-1 rounded border border-rule px-1 font-semibold">
          {DATE_STATUS_LABEL[dateStatus(claim)]}
        </span>
        {evidenceDate(claim)} ·{" "}
        {claim.checkedOn && !claim.placeholder ? (
          <>
            Source passage checked{" "}
            <time dateTime={claim.checkedOn}>{claim.checkedOn}</time>
          </>
        ) : claim.placeholder ? (
          "Placeholder citation"
        ) : (
          "Passage check date unavailable"
        )}
      </p>
      {!claim.placeholder && (
        <Link
          className="text-nitrogen underline"
          href={`/sources#${encodeURIComponent(id)}`}
        >
          Claims citing this source
        </Link>
      )}
      {claim.scope && <p className="text-xs">Scope · {claim.scope}</p>}
    </div>
  );
}
