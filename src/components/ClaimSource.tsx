import { Cited } from "@/components/Cited";
import { correctionNotice } from "@/lib/correction-notices";
import Link from "next/link";
import { TierBadge } from "./TierBadge";
import { provenance } from "@/lib/provenance";
import { DATE_STATUS_LABEL, dateStatus, type Claim } from "@/lib/compound";
import { evidenceDate } from "@/lib/evidence-copy";

function studyId(claim: Claim) {
  return claim.url?.match(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/?$/)?.[1];
}

export function JournalCorrection({ claim }: { claim: Claim }) {
  const notice = correctionNotice(studyId(claim));
  if (!notice) return null;
  return (
    <p className="mt-1 text-sm text-muted border-l-2 border-rule pl-3">
      <Cited><strong>Journal correction</strong>{" · "}
      {notice.href ? (
        <a className="text-nitrogen underline underline-offset-2" href={notice.href}>
          {notice.citation}
        </a>
      ) : notice.citation}</Cited>{" "}
      <span className="block">
        {notice.detail ?? "We have not yet verified whether this correction affects the cited finding."}
      </span>
    </p>
  );
}

export function ClaimSource({ claim }: { claim: Claim }) {
  const { href, title, id } = provenance(claim);
  const label = claim.locator?.label ?? title;
  const pmid = studyId(claim);

  return (
    <div className="claim-source space-y-1 text-sm leading-relaxed text-muted">
      <p>
        <Cited>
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
        </Cited>
      </p>
      <JournalCorrection claim={claim} />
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
