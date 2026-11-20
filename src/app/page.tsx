import Link from "next/link";
import { catalogByClass, compoundStatus } from "@/lib/catalog";
import {
  EVIDENCE_TIERS,
  SUBSTANCE_KIND_LABEL,
  TIER_META,
  tiersPresent,
} from "@/lib/compound";

export default function HomePage() {
  const sections = catalogByClass();

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="border-b border-rule pb-8">
        <p className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
          Reference
        </p>
        <h1 className="mt-3 font-serif text-[2.6rem] leading-[1.05] text-ink sm:text-5xl">
          Claims, kept with their sources.
        </h1>
        <div className="mt-6 max-w-2xl space-y-4 text-[1.075rem] leading-relaxed text-ink-soft">
          <p>
            Protein Peptide records peptides and the bioactive proteins filed
            with them under the same rule. The proteins carry registry
            identity. The peptides filed beside them, tesamorelin and
            semaglutide, are approved analogs, not shorter versions of those
            proteins. A molecule is not given a rank. Each sentence is.
          </p>
          <p>
            Every factual claim carries two marks that do not collapse. The
            tier names where the statement came from. The date names when that
            source was issued. A clinical paper from 2019 outranks a community
            note from 2024, and both stay visible.
          </p>
          <p>
            An entry with no cited claim is a stub: the name is listed so the
            class can be found, and nothing on it is offered as established.
            A citation that has not been checked against the document is marked
            as a placeholder.
          </p>
        </div>
      </header>

      <section className="mt-8 border-b border-rule pb-8" aria-labelledby="tiers">
        <h2
          id="tiers"
          className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase"
        >
          How a tier is read
        </h2>
        <dl className="mt-4 divide-y divide-rule border-y border-rule">
          {EVIDENCE_TIERS.map((tier) => {
            const meta = TIER_META[tier];
            return (
              <div
                key={tier}
                className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <dt className="font-sans text-sm font-semibold text-ink">
                  {meta.label}
                </dt>
                <dd className="font-sans text-sm leading-relaxed text-ink-soft">
                  {meta.meaning}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <div className="mt-10 space-y-10">
        <h2 className="font-serif text-3xl text-ink">The record</h2>
        {sections.map((section) => (
          <section key={section.meta.id} aria-labelledby={section.meta.id}>
            <h3
              id={section.meta.id}
              className="font-serif text-2xl text-ink"
            >
              {section.meta.label}
            </h3>
            <p className="mt-1 font-sans text-sm text-muted">
              {section.meta.description}
            </p>
            <ul className="mt-3 divide-y divide-rule border-y border-rule">
              {section.compounds.map((compound) => {
                const status = compoundStatus(compound);
                const tiers = tiersPresent(compound);
                return (
                  <li key={compound.slug}>
                    <Link
                      href={`/compounds/${compound.slug}`}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:hover:bg-paper-raised"
                    >
                      <span>
                        <span className="font-serif text-xl text-ink">
                          {compound.name}
                        </span>
                        {compound.aliases.length > 0 && (
                          <span className="mt-0.5 block font-sans text-sm text-muted sm:mt-0 sm:ml-2 sm:inline">
                            {compound.aliases.slice(0, 3).join(", ")}
                          </span>
                        )}
                      </span>
                      <span className="shrink-0 font-sans text-xs tracking-[0.12em] text-ink-soft uppercase">
                        {SUBSTANCE_KIND_LABEL[compound.kind]}
                        {" · "}
                        {status === "stub"
                          ? "Stub"
                          : tiers.map((tier) => TIER_META[tier].label).join(" · ")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
