import Link from "next/link";
import type { ReactNode } from "react";
import { CopyCitation } from "@/components/CopyCitation";
import { TierBadge } from "@/components/TierBadge";
import {
  CLASS_META,
  EVIDENCE_TIERS,
  MARKET_META,
  SUBSTANCE_KIND_LABEL,
  TIER_META,
  citedClaims,
  groupClaimsByTier,
  isStub,
  tiersPresent,
  type Compound,
  type EvidenceTier,
} from "@/lib/compound";

function provenanceName(present: EvidenceTier[]): string {
  if (present.length === 0) return "No evidence tiers cited";
  const labels = present.map((tier) => TIER_META[tier].label);
  return `Evidence tiers cited: ${labels.join(", ")}`;
}

function ProvenanceStrip({ compound }: { compound: Compound }) {
  const present = tiersPresent(compound);
  const citedTiers = new Set(present);

  return (
    <ol
      aria-label={provenanceName(present)}
      className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2"
    >
      {EVIDENCE_TIERS.map((tier) => {
        const meta = TIER_META[tier];
        const cited = citedTiers.has(tier);
        const fill =
          tier === "reference" ? "bg-reference" : "bg-nitrogen";
        return (
          <li key={tier}>
            <span className="sr-only">
              {meta.label}, {cited ? "cited" : "not cited"}
            </span>
            <span
              aria-hidden
              className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] tracking-normal text-ink-soft"
            >
              <span
                className={`inline-block h-2.5 w-2.5 shrink-0 border ${
                  cited
                    ? `${fill} border-transparent`
                    : "border-rule bg-transparent"
                }`}
              />
              {meta.short}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function formatSourceDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function CompoundView({ compound, illustration }: { compound: Compound; illustration?: ReactNode }) {
  const stub = isStub(compound);
  const groups = groupClaimsByTier(citedClaims(compound));
  const classLabel = CLASS_META[compound.molecularClass].label;

  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <p className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
        {SUBSTANCE_KIND_LABEL[compound.kind]} · {classLabel} ·{" "}
        {MARKET_META[compound.market].label}
      </p>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <h1 className="font-serif text-4xl leading-tight text-ink">
          {compound.name}
        </h1>
        <ProvenanceStrip compound={compound} />
      </div>
      {compound.aliases.length > 0 && (
        <p className="mt-2 font-sans text-sm text-muted">
          Also known as {compound.aliases.join(", ")}.
        </p>
      )}

      {stub ? (
        <section className="mt-8 border border-dashed border-stub bg-stub-wash px-4 py-4">
          <h2 className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-stub uppercase">
            Stub
          </h2>
          <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
            {compound.overview}
          </p>
        </section>
      ) : (
        <>
          <p className="mt-6 text-[1.075rem] leading-relaxed text-ink-soft">
            {compound.overview}
          </p>
          {illustration && (
            <>
              <a href="#evidence" className="mt-3 inline-flex min-h-11 items-center font-sans text-sm font-semibold text-nitrogen underline underline-offset-4">
                Jump to evidence
              </a>
              {illustration}
            </>
          )}
          <section aria-labelledby="evidence" className="mt-8">
            <h2 id="evidence" className="scroll-mt-24 font-serif text-3xl text-ink">Evidence</h2>
            <p className="mt-4 border-l-2 border-rule pl-3 font-sans text-sm leading-relaxed text-muted">
              Each claim below carries an{" "}
              <Link href="/glossary#evidence-tier" className="text-nitrogen underline underline-offset-2">
                evidence tier
              </Link>{" "}
              and the date of its source.
            </p>

            <ol className="mt-8 space-y-10">
              {groups.map((group) => (
                <li key={group.tier}>
                  <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-rule pb-2">
                    <h3 className="font-serif text-2xl text-ink">
                      {group.meta.label}
                    </h3>
                    <TierBadge tier={group.tier} />
                  </header>
                  <p className="mt-2 font-sans text-sm text-muted">
                    {group.meta.meaning}
                  </p>
                  <ul className="mt-4 space-y-6">
                    {group.claims.map((claim) => (
                      <li
                        key={claim.id}
                        id={`claim-${claim.id}`}
                        className="grid scroll-mt-24 gap-2 rounded-lg target:bg-nitrogen-wash target:outline-4 target:outline-offset-4 target:outline-nitrogen-wash"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <TierBadge tier={claim.tier} />
                          <span className="font-sans text-xs text-muted">
                            Source date {formatSourceDate(claim.date)}
                          </span>
                          {claim.placeholder && (
                            <span className="border border-dashed border-stub bg-stub-wash px-1.5 py-0.5 font-sans text-[0.7rem] font-semibold tracking-wide text-stub uppercase">
                              Placeholder citation
                            </span>
                          )}
                        </div>
                        <p id={`claim-text-${claim.id}`} className="text-[1.05rem] leading-relaxed text-ink">
                          {claim.text}
                        </p>
                        <p className="font-sans text-sm leading-relaxed text-muted">
                          {claim.url ? (
                            <a
                              href={claim.url}
                              className="underline decoration-rule underline-offset-2 hover:decoration-ink"
                            >
                              {claim.source}
                            </a>
                          ) : (
                            claim.source
                          )}
                        </p>
                        <div className="flex min-w-0 flex-wrap items-start gap-x-4">
                          <a
                            href={`#claim-${claim.id}`}
                            aria-describedby={`claim-text-${claim.id}`}
                            className="inline-flex min-h-11 items-center rounded-sm font-sans text-sm text-nitrogen underline decoration-nitrogen/40 underline-offset-4 hover:decoration-nitrogen"
                          >
                            Link to this claim
                          </a>
                          <CopyCitation
                            describedBy={`claim-text-${claim.id}`}
                            claimPath={`/compounds/${compound.slug}#claim-${claim.id}`}
                            citation={[
                              `Protein Peptide · ${compound.name}`,
                              claim.text,
                              `Evidence tier: ${TIER_META[claim.tier].label}`,
                              `Source date: ${claim.date}`,
                              `Source: ${claim.source}`,
                              claim.url,
                              claim.placeholder ? "Citation status: Placeholder, pending verification." : undefined,
                            ].filter(Boolean).join("\n")}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}
    </article>
  );
}
