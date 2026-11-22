import Link from "next/link";
import { AxesFigure, KindMark, PeptideBackbone, TierScale } from "@/components/HomeFigures";
import { catalogByPart, compounds, compoundStatus } from "@/lib/catalog";
import { MARKET_META, TIER_META, tiersPresent } from "@/lib/compound";

export default function HomePage() {
  const parts = catalogByPart();
  const total = compounds.length;

  return (
    <div>
      {/* Hero: the nitrogen peptide complex */}
      <section className="relative overflow-hidden border-b border-rule bg-paper-raised">
        <div
          aria-hidden
          className="lattice pointer-events-none absolute inset-0 opacity-[0.07]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, var(--nitrogen-wash), transparent)",
          }}
        />
        <div className="relative mx-auto grid w-full max-w-5xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-nitrogen/30 bg-nitrogen-wash px-3 py-1 font-sans text-[0.68rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-nitrogen" />
              Evidence-tiered reference
            </p>
            <h1 className="mt-5 font-serif text-[2.7rem] leading-[1.03] text-ink sm:text-[3.4rem]">
              Claims, kept with
              <br className="hidden sm:block" /> their{" "}
              <span className="text-nitrogen">sources</span>.
            </h1>
            <p className="mt-6 text-[1.1rem] leading-relaxed text-ink-soft">
              Proteins and peptides are filed under one rule. A protein is not a
              shorter entry, and a peptide is not a fragment of the protein
              beside it. A molecule is not ranked. Each sentence is.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 font-sans">
              <a
                href="#record"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-nitrogen"
              >
                Open the record
                <span aria-hidden>↓</span>
              </a>
              <p className="text-sm text-muted">
                <span className="font-semibold text-ink">{total}</span>{" "}
                compounds ·{" "}
                <span className="font-semibold text-ink">6</span> provenance
                tiers
              </p>
            </div>
          </div>

          <figure className="rounded-xl border border-rule bg-paper/60 p-5 shadow-sm backdrop-blur-sm sm:p-7">
            <PeptideBackbone />
            <figcaption className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-nitrogen" />
                Nitrogen
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full border" style={{ borderColor: "var(--carbon)" }} />
                Carbon
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: "var(--reference)" }} />
                Carbonyl oxygen
              </span>
              <span className="ml-auto tracking-[0.12em] uppercase">
                Amide bond in blue
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 py-14 sm:px-8 sm:grid-cols-3 sm:gap-0">
          <div className="sm:pr-8">
            <p className="font-serif text-3xl leading-none text-nitrogen/80">01</p>
            <p className="mt-4 font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
              Protein
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">
              Taken from a body.
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
              Insulin, growth hormone, erythropoietin. First a substance, then
              a sequence. Filed as itself.
            </p>
          </div>
          <div className="border-rule sm:border-l sm:px-8">
            <p className="font-serif text-3xl leading-none text-nitrogen/80">02</p>
            <p className="mt-4 font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
              Peptide
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">
              The chain, finished.
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
              A peptide is the stretch a chemist completed. It is kin to the
              protein. It is not a fragment of the page beside it.
            </p>
          </div>
          <div className="border-rule sm:border-l sm:pl-8">
            <p className="font-serif text-3xl leading-none text-nitrogen/80">03</p>
            <p className="mt-4 font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
              The discovery
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">
              How one became the other.
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
              Four prizes, and a line under each.{" "}
              <Link href="/story" className="text-ink underline decoration-rule underline-offset-2 hover:decoration-nitrogen">
                Read the story
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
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

            <div id="record" className="mt-12 scroll-mt-6 space-y-14">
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
              {parts.map((part) => (
                <div key={part.meta.id} className="space-y-8">
                  <header>
                    <h3
                      id={part.meta.id}
                      className="font-serif text-3xl text-ink"
                    >
                      {part.meta.label}
                    </h3>
                    <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-muted">
                      {part.meta.description}
                    </p>
                  </header>
                  {part.classes.map((section) => (
                    <section
                      key={`${part.meta.id}-${section.meta.id}`}
                      aria-labelledby={`${part.meta.id}-${section.meta.id}`}
                    >
                      <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-1.5">
                        <h4
                          id={`${part.meta.id}-${section.meta.id}`}
                          className="font-serif text-2xl text-ink"
                        >
                          {section.meta.label}
                        </h4>
                        <p className="font-sans text-xs tracking-[0.12em] text-nitrogen uppercase">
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
                                className="group grid grid-cols-[1.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 rounded-md py-3.5 transition-colors sm:grid-cols-[1.5rem_minmax(0,1fr)_auto] sm:px-2 sm:py-2.5 sm:hover:bg-nitrogen-wash"
                              >
                                <span className="translate-y-0.5 self-center">
                                  <KindMark kind={compound.kind} />
                                </span>
                                <span className="min-w-0">
                                  <span className="font-serif text-xl text-ink transition-colors group-hover:text-nitrogen">
                                    {compound.name}
                                  </span>
                                  <span className="mt-0.5 block font-sans text-xs tracking-[0.12em] text-muted uppercase sm:hidden">
                                    {MARKET_META[compound.market].label}
                                  </span>
                                </span>
                                <span className="col-start-2 font-sans text-xs tracking-[0.12em] text-ink-soft uppercase sm:col-start-auto sm:text-right">
                                  <span className="hidden sm:inline">
                                    {MARKET_META[compound.market].label}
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
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
