import Link from "next/link";
import { AxesFigure, KindMark, TierScale } from "@/components/HomeFigures";
import { catalogByClass, compoundStatus } from "@/lib/catalog";
import {
  SUBSTANCE_KIND_LABEL,
  TIER_META,
  tiersPresent,
} from "@/lib/compound";

export default function HomePage() {
  const sections = catalogByClass();

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="max-w-2xl border-b border-rule pb-8">
        <p className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
          Reference
        </p>
        <h1 className="mt-3 font-serif text-[2.6rem] leading-[1.05] text-ink sm:text-5xl">
          Claims, kept with their sources.
        </h1>
        <p className="mt-6 text-[1.075rem] leading-relaxed text-ink-soft">
          Proteins and peptides are filed under one rule. A protein is not a
          shorter entry, and a peptide is not a fragment of the protein beside
          it. A molecule is not ranked. Each sentence is.
        </p>
      </header>

      <div className="mt-8 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
        <aside className="border-b border-rule pb-8 lg:border-b-0 lg:pb-0">
          <div className="lg:sticky lg:top-6">
            <TierScale />
          </div>
        </aside>

        <div>
          <AxesFigure />
          <p className="mt-4 font-sans text-sm leading-relaxed text-muted">
            A stub has no cited claim. A placeholder citation has not been
            checked against the document. Neither is offered as established.
          </p>

          <div className="mt-10 space-y-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-serif text-3xl text-ink">The record</h2>
              <p className="flex items-center gap-4 font-sans text-xs tracking-[0.12em] text-muted uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <KindMark kind="protein" /> Protein
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <KindMark kind="peptide" /> Peptide
                </span>
              </p>
            </div>
            {sections.map((section) => (
              <section key={section.meta.id} aria-labelledby={section.meta.id}>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-1">
                  <h3 id={section.meta.id} className="font-serif text-2xl text-ink">
                    {section.meta.label}
                  </h3>
                  <p className="font-sans text-xs tracking-[0.12em] text-muted uppercase">
                    {section.compounds.length}
                  </p>
                </div>
                <p className="mt-2 font-sans text-sm text-muted">
                  {section.meta.description}
                </p>
                <ul className="mt-2">
                  {section.compounds.map((compound) => {
                    const status = compoundStatus(compound);
                    const tiers = tiersPresent(compound);
                    return (
                      <li key={compound.slug} className="border-b border-rule">
                        <Link
                          href={`/compounds/${compound.slug}`}
                          className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 py-2.5 sm:grid-cols-[1.5rem_minmax(0,1fr)_auto] sm:hover:bg-paper-raised"
                        >
                          <span className="translate-y-0.5 self-center">
                            <KindMark kind={compound.kind} />
                          </span>
                          <span className="min-w-0">
                            <span className="font-serif text-xl text-ink">
                              {compound.name}
                            </span>
                            <span className="mt-0.5 block font-sans text-xs tracking-[0.12em] text-muted uppercase sm:hidden">
                              {SUBSTANCE_KIND_LABEL[compound.kind]}
                            </span>
                          </span>
                          <span className="col-start-2 font-sans text-xs tracking-[0.12em] text-ink-soft uppercase sm:col-start-auto sm:text-right">
                            <span className="hidden sm:inline">
                              {SUBSTANCE_KIND_LABEL[compound.kind]}
                              {" · "}
                            </span>
                            {status === "stub"
                              ? "Stub"
                              : tiers.map((tier) => TIER_META[tier].short).join(" · ")}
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
      </div>
    </div>
  );
}
