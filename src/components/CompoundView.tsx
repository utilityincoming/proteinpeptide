import { TierBadge } from "@/components/TierBadge";
import {
  CLASS_META,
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

  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8">
      <p className="font-sans text-xs font-medium tracking-[0.14em] text-stone-500 uppercase">
        {classLabel}
      </p>
      <h1 className="mt-2 font-serif text-4xl leading-tight text-stone-950">
        {compound.name}
      </h1>
      {compound.aliases.length > 0 && (
        <p className="mt-2 font-sans text-sm text-stone-600">
          Also recorded as {compound.aliases.join(", ")}.
        </p>
      )}

      {stub ? (
        <section className="mt-8 border border-stone-300 bg-stone-50 px-4 py-4">
          <h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-stone-600 uppercase">
            Stub
          </h2>
          <p className="mt-2 text-[1.05rem] leading-relaxed text-stone-800">
            {compound.overview} A compound page becomes a monograph only after
            at least one claim carries a named source. Nothing on this entry is
            offered as established.
          </p>
        </section>
      ) : (
        <>
          <p className="mt-6 text-[1.075rem] leading-relaxed text-stone-800">
            {compound.overview}
          </p>
          <p className="mt-4 border-l-2 border-stone-300 pl-3 font-sans text-sm leading-relaxed text-stone-600">
            Each claim below carries a provenance tier and the date of its
            source. Tier and date are separate. An older clinical record stays
            above a newer community report. Within a tier, claims are listed
            from older source to newer.
          </p>

          <ol className="mt-8 space-y-10">
            {groups.map((group) => (
              <li key={group.tier}>
                <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-stone-300 pb-2">
                  <h2 className="font-serif text-2xl text-stone-950">
                    {group.meta.label}
                  </h2>
                  <TierBadge tier={group.tier} />
                </header>
                <p className="mt-2 font-sans text-sm text-stone-600">
                  {group.meta.meaning}
                </p>
                <ul className="mt-4 space-y-6">
                  {group.claims.map((claim) => (
                    <li key={claim.id} className="grid gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <TierBadge tier={claim.tier} />
                        <span className="font-sans text-xs text-stone-500">
                          Source date {formatSourceDate(claim.date)}
                        </span>
                        {claim.placeholder && (
                          <span className="border border-dashed border-stone-400 px-1.5 py-0.5 font-sans text-[0.7rem] font-semibold tracking-wide text-stone-700 uppercase">
                            Placeholder citation
                          </span>
                        )}
                      </div>
                      <p className="text-[1.05rem] leading-relaxed text-stone-900">
                        {claim.text}
                      </p>
                      <p className="font-sans text-sm leading-relaxed text-stone-600">
                        {claim.url ? (
                          <a
                            href={claim.url}
                            className="underline decoration-stone-400 underline-offset-2 hover:decoration-stone-800"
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

          <section className="mt-12 border-t border-stone-300 pt-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-stone-500 uppercase">
              Tiers not used on this page
            </h2>
            <ul className="mt-2 font-sans text-sm text-stone-600">
              {Object.values(TIER_META)
                .filter((meta) => !groups.some((group) => group.tier === meta.id))
                .map((meta) => (
                  <li key={meta.id}>
                    {meta.label} — no cited claims.
                  </li>
                ))}
            </ul>
          </section>
        </>
      )}
    </article>
  );
}
