import { TierBadge } from "@/components/TierBadge";
import {
  CLASS_META,
  MARKET_META,
  SUBSTANCE_KIND_LABEL,
  TIER_META,
  citedClaims,
  groupClaimsByTier,
  isStub,
  type Compound,
} from "@/lib/compound";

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

export function CompoundView({ compound }: { compound: Compound }) {
  const stub = isStub(compound);
  const groups = groupClaimsByTier(citedClaims(compound));
  const classLabel = CLASS_META[compound.molecularClass].label;
  const unusedTiers = Object.values(TIER_META).filter(
    (meta) => !groups.some((group) => group.tier === meta.id),
  );

  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <p className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
        {SUBSTANCE_KIND_LABEL[compound.kind]} · {classLabel} ·{" "}
        {MARKET_META[compound.market].label}
      </p>
      <h1 className="mt-2 font-serif text-4xl leading-tight text-ink">
        {compound.name}
      </h1>
      {compound.aliases.length > 0 && (
        <p className="mt-2 font-sans text-sm text-muted">
          Also recorded as {compound.aliases.join(", ")}.
        </p>
      )}

      {stub ? (
        <section className="mt-8 border border-rule bg-paper-raised px-4 py-4">
          <h2 className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
            Stub
          </h2>
          <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
            {compound.overview} A compound page becomes a monograph only after
            at least one claim carries a named source. The catalog label{" "}
            {MARKET_META[compound.market].label} places the row. It is not a
            cited claim.
          </p>
        </section>
      ) : (
        <>
          <p className="mt-6 text-[1.075rem] leading-relaxed text-ink-soft">
            {compound.overview}
          </p>
          <p className="mt-4 border-l-2 border-rule pl-3 font-sans text-sm leading-relaxed text-muted">
            Each claim below carries a provenance tier and the date of its
            source. Tier and date are separate. An older clinical record stays
            above a newer community report. Within a tier, claims are listed
            from older source to newer.
          </p>

          <ol className="mt-8 space-y-10">
            {groups.map((group) => (
              <li key={group.tier}>
                <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-rule pb-2">
                  <h2 className="font-serif text-2xl text-ink">
                    {group.meta.label}
                  </h2>
                  <TierBadge tier={group.tier} />
                </header>
                <p className="mt-2 font-sans text-sm text-muted">
                  {group.meta.meaning}
                </p>
                <ul className="mt-4 space-y-6">
                  {group.claims.map((claim) => (
                    <li key={claim.id} className="grid gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <TierBadge tier={claim.tier} />
                        <span className="font-sans text-xs text-muted">
                          Source date {formatSourceDate(claim.date)}
                        </span>
                        {claim.placeholder && (
                          <span className="border border-dashed border-rule px-1.5 py-0.5 font-sans text-[0.7rem] font-semibold tracking-wide text-ink-soft uppercase">
                            Placeholder citation
                          </span>
                        )}
                      </div>
                      <p className="text-[1.05rem] leading-relaxed text-ink">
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
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          {unusedTiers.length > 0 && (
            <section className="mt-12 border-t border-rule pt-4">
              <h2 className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
                Tiers not used on this page
              </h2>
              <ul className="mt-2 font-sans text-sm text-muted">
                {unusedTiers.map((meta) => (
                  <li key={meta.id}>{meta.label} — no cited claims.</li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </article>
  );
}
