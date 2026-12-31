import { clinicalReviews } from "@/lib/clinical-review";
import { TrialChart } from "./TrialChart";
import { ProfileLesson } from "./ProfileLesson";
import { profileLessons } from "@/lib/profile-lessons";
import { SignalNote } from "./CinemaDiscovery";
import { RecordNavigation } from "./RecordNavigation";
import { ResearchDiscovery } from "./ResearchDiscovery";
import { recordDiscovery } from "@/lib/research-discovery";
import { CompoundSequenceDiagram } from "@/components/StructuralDiagrams";
import { ClaimSource } from "./ClaimSource";
import Link from "next/link";
import type { ReactNode } from "react";
import { CompareButton } from "./ComparisonState";
import { CopyCitation } from "@/components/CopyCitation";
import { BackbonePreview } from "./BackboneSchematic";
import { TierLabel } from "./HomeFigures";
import { TierBadge } from "@/components/TierBadge";
import { CLASS_META, EVIDENCE_TIERS, MARKET_META, SUBSTANCE_KIND_LABEL, TIER_META, citedClaims, groupClaimsByTier, isStub, type Compound } from "@/lib/compound";
import { claimCitation, claimPath } from "@/lib/evidence-export";
import { methodology, recordChangelog } from "@/lib/methodology";
import { EvidenceChangelog } from "./EvidenceChangelog";
import { EvidenceExport } from "./EvidenceExport";
import { CompoundJsonLd } from "@/components/CompoundJsonLd";
import { classPath } from "@/lib/class-hubs";
import { compoundOpening } from "@/lib/compound-opening";
import { compoundSummary } from "@/lib/compound-summaries";
import { CompoundSummary } from "./CompoundSummary";

import { profileLayout } from "@/lib/profile-layout";
import { FindingCard, ProfileDetails } from "./ProfileOverview";
import { Breadcrumbs, TrustFooter } from "./RecordContext";
import { StructuralIdentityBlock } from "./StructuralIdentityBlock";
import { RelatedCompounds } from "./RelatedCompounds";
import { architectureFor } from "@/lib/molecular-architecture";

export function CompoundView({ compound, illustration }: { compound: Compound; illustration?: ReactNode }) {
  const showPlaceholders =
    process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true" ||
    process.env.NODE_ENV !== "production";
  const allClaims = citedClaims(compound);
  const visibleClaims = showPlaceholders
    ? allClaims
    : allClaims.filter((claim) => !claim.placeholder);
  const checks = visibleClaims.filter(c => !c.placeholder && c.checkedOn)
    .sort((a, b) => b.checkedOn!.localeCompare(a.checkedOn!));
  const stub = isStub(compound) || visibleClaims.length === 0;
  const groups = groupClaimsByTier(visibleClaims);
  const architecture = architectureFor(compound);
  const classLabel = CLASS_META[compound.molecularClass].label;
  const summary = compoundSummary(compound);
  const layout = profileLayout(compound);
  const milestone = compound.slug === "insulin"
    ? { year: "1923", question: "Who contributed to the discovery of insulin?" }
    : compound.slug === "oxytocin"
      ? { year: "1955", question: "Who first synthesized oxytocin?" }
      : null;
  const { finding, lead, sources } = layout;
  const structure = <StructuralIdentityBlock compound={compound} />;
  const findingCard = finding && <FindingCard finding={finding} chart={layout.displayChart} />;
  // Records with a summary lead with the evidence, whatever the filed status.
  const findingFirst = !!findingCard && (lead === "clinical" || !!summary);

  return (
    // Keep offscreen sections measured during fragment jumps so their offsets stay stable.
    <article data-research-compound={compound.slug} data-profile-layout={lead} className="pb-12">
      <CompoundJsonLd compound={compound} />
      <div className="home-hero border-b border-rule">
        <div className="mx-auto max-w-5xl px-5 pt-5 pb-1 sm:px-8 sm:pt-7">
          <Breadcrumbs compound={compound} />
          <div className={architecture ? "grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_19rem] lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-8" : ""}>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
                <p className="tracking-widest text-reference uppercase">
                  {SUBSTANCE_KIND_LABEL[compound.kind]} · <Link prefetch={false} href={classPath(compound.molecularClass)} className="hover:underline">{classLabel}</Link>
                </p>
                <span className="rounded border border-rule bg-paper-raised px-2 py-1 text-ink-soft">
                  <span className="sr-only">Catalog status </span>{MARKET_META[compound.market].label}
                </span>
              </div>
              <h1 className="mt-2 font-serif text-4xl leading-tight tracking-tight text-ink [overflow-wrap:anywhere] sm:text-[3.25rem]">{compound.name}</h1>
              {compound.aliases.length > 0 && compound.slug !== "insulin" && compound.slug !== "insulin-lispro" && (
                <p className="mt-2 text-sm text-muted [overflow-wrap:anywhere]">Other catalog search terms · {compound.aliases.join(", ")}</p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <CompareButton slug={compound.slug} name={compound.name} />
                {!!sources.length && <a href="#sources" className="inline-flex min-h-11 items-center rounded-lg border border-rule bg-paper-raised px-3 font-semibold text-nitrogen hover:underline">
                  {sources.length} {sources.length === 1 ? "source" : "sources"} ↓
                </a>}
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-muted">
                <span>Last reviewed <time dateTime={compound.lastReviewed}>{compound.lastReviewed}</time></span>
                <a href="#evidence-changelog" className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">
                  Changelog · Tier schema {methodology.tierSchema}
                </a>
              </p>
            </div>
            {architecture && <BackbonePreview architecture={architecture} drawingId="record-backbone" />}
          </div>
          {groups.length > 0 && (
            <nav aria-label="Cited claims by evidence tier" className="mt-4 flex flex-wrap items-center gap-x-5 border-y border-rule py-1 text-sm">
              <a href="#claims" className="inline-flex min-h-11 items-center font-semibold text-nitrogen hover:underline">
                {visibleClaims.length} cited {visibleClaims.length === 1 ? "claim" : "claims"}
              </a>
              {groups.map(({ tier, claims }) => (
                <a key={tier} href={`#tier-${tier}`} aria-label={`${TIER_META[tier].label} · ${claims.length} ${claims.length === 1 ? "claim" : "claims"}`} className="inline-flex min-h-11 items-center gap-1.5 hover:underline hover:underline-offset-4">
                  <TierLabel tier={tier} />
                  <span className="font-semibold tabular-nums text-ink">{claims.length}</span>
                </a>
              ))}
            </nav>
          )}
          {compound.slug === "hgh" && (
            <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">
              Mature human growth hormone (HGH) contains <a href="#claim-hgh-uniprot-identity" className="text-nitrogen underline underline-offset-4">191 amino acids</a>.
              UniProt counts from the start of the precursor, so the mature chain runs from 27 to 217.
              The numbering in <Link href="/compare/hgh-vs-hgh-fragment-176-191" className="text-nitrogen underline underline-offset-4">HGH fragment 176–191</Link> starts at the first amino acid of the mature chain.
            </p>
          )}
          {compound.slug === "hgh-fragment-176-191" && (
            <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">
              The <a href="#claim-hgh-fragment-176-191-sequence" className="text-nitrogen underline underline-offset-4">16 amino acids in this fragment</a> form the end of the mature hormone.{" "}
              <Link href="/compare/hgh-vs-hgh-fragment-176-191" className="text-nitrogen underline underline-offset-4">Compare the fragment with full-length HGH</Link>.
            </p>
          )}
          {!stub && (
            <details className="mt-1 text-sm text-ink-soft">
              <summary className="min-h-11 cursor-pointer py-3 text-nitrogen">Review history and source checks</summary>
              <p className="mt-3">Record review · {compound.lastReviewed}. Each date below applies to the linked passage. The citation lists the source date separately.</p>
              <ul className="my-3 space-y-2">
                {checks.map(c => (
                  <li key={c.id}>{c.checkedOn} · <a className="underline" href={`#claim-${c.id}`}>{c.source}</a></li>
                ))}
              </ul>
              <p>{visibleClaims.length - checks.length} citations without a recorded passage check.</p>
              <p className="mt-3">
                <Link prefetch={false} className="underline" href="/method#regulatory">How to read regulatory status</Link>
                {" · "}<Link prefetch={false} className="underline" href="/trust#passage-checks">What a passage check means</Link>
                {" · "}<Link prefetch={false} className="underline" href="/trust#corrections">Corrections policy</Link>
              </p>
            </details>
          )}

        </div>
      </div>
      <RecordNavigation
        hasLesson={!!profileLessons[compound.slug]}
        hasSummary={!!summary}
        structureFirst={lead !== "clinical"}
        findingId={finding ? (layout.displayChart ? "clinical-chart" : "evidence-summary") : undefined}
      />

      <div id="overview" className="mx-auto max-w-5xl scroll-mt-36 px-5 pt-5 sm:px-8 sm:pt-7">
        {summary ? <CompoundSummary compound={compound} summary={summary} /> : <ProfileLesson compound={compound} />}
        <div className={lead === "identity" ? "mx-auto max-w-2xl" : "grid items-start gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:gap-6"}>
          {findingFirst ? findingCard : structure}
          <ProfileDetails compound={compound} layout={layout} />
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {layout.studies.length > 1 && (
          <section className="mt-6">
            <h2 className="font-serif text-2xl">More trial charts</h2>
            {layout.studies.slice(1).map(({ chart, finding }) => (
              <details key={chart.publicationId} id={chart.slug} className="mt-3 scroll-mt-36 rounded-xl border border-rule bg-paper-raised px-4">
                <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">{chart.trial} · {chart.title}</summary>
                <p className="text-sm text-muted">{chart.comparator} · {chart.duration}</p>
                <p className="mt-2">{chart.study.population}</p>
                <TrialChart chart={chart} url={finding.url} />
                <p className="my-2 text-sm text-ink-soft">{chart.study.chartLimit}</p>
                <Link href={chart.path} prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-nitrogen hover:underline">Read the {chart.trial} trial record →</Link>
              </details>
            ))}
          </section>
        )}
        {!summary && (
          <p id="compound-opening" className={`oldstyle-nums proportional-nums my-6 text-[1.075rem] leading-relaxed text-ink-soft${stub ? " border border-dashed border-stub bg-stub-wash px-4 py-4" : ""}`}>
            {compoundOpening(compound)}
          </p>
        )}
        {findingFirst ? <div className={summary && "mt-6"}>{structure}</div> : findingCard}

        <ResearchDiscovery groups={recordDiscovery(compound)} />

        {!stub ? (
          <>
            {lead !== "identity" && !architecture && <CompoundSequenceDiagram compound={compound} />}
            {illustration && (
              <>
                <a href="#evidence" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-nitrogen underline underline-offset-4">
                  Jump to evidence
                </a>
                {illustration}
              </>
            )}
            <section id="claims" aria-labelledby="evidence" className="mt-8 scroll-mt-36">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 id="evidence" tabIndex={-1} className="scroll-mt-36 font-serif text-3xl text-ink">Evidence</h2>
                <ul aria-label="Evidence tiers on this record" className="grid w-full gap-x-5 sm:grid-cols-2">
                  {EVIDENCE_TIERS.map((tier) => {
                    const group = groups.find((entry) => entry.tier === tier);
                    const code = <span className="text-xs font-semibold tracking-wide text-muted">{TIER_META[tier].short}</span>;
                    return (
                      <li key={tier} className="border-b border-rule text-sm">
                        {group ? (
                          <a href={`#tier-${tier}`} className="flex min-h-11 items-center justify-between gap-2 hover:underline">
                            <TierLabel tier={tier} />
                            {code}
                          </a>
                        ) : (
                          <span className="flex min-h-11 items-center justify-between gap-2 text-muted">
                            <span>{TIER_META[tier].label} · None cited</span>
                            {code}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
              <p className="mt-4 border-l-2 border-rule pl-3 text-sm leading-relaxed text-muted">
                Each entry lists its source and{" "}
                <Link prefetch={false} href="/glossary#evidence-tier" className="text-nitrogen underline underline-offset-2">
                  evidence tier
                </Link>{" "}
                with a document date, registry lookup date, or an explicit date status.
              </p>
              <EvidenceExport slug={compound.slug} name={compound.name} />

              <ol className="mt-8 space-y-10">
                {groups.map((group) => (
                  <li key={group.tier} id={`tier-${group.tier}`} tabIndex={-1} className="scroll-mt-36">
                    <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-rule pb-2">
                      <h3 className="font-serif text-2xl text-ink">
                        {group.meta.label}
                      </h3>
                      <TierBadge tier={group.tier} />
                    </header>
                    <p className="mt-2 text-sm text-muted">
                      {group.meta.meaning}
                    </p>
                    <ul className="mt-4 space-y-6">
                      {group.claims.map((claim) => (
                        <li
                          key={claim.id}
                          id={`claim-${claim.id}`}
                          tabIndex={-1}
                          className="grid scroll-mt-36 gap-2 rounded-lg max-sm:[html:not(:has(:target))_&]:[content-visibility:auto] max-sm:[contain-intrinsic-height:auto_320px] target:bg-nitrogen-wash target:outline-4 target:outline-offset-4 target:outline-nitrogen-wash"
                        >
                          {claim.placeholder && (
                              <span className="border border-dashed border-stub bg-stub-wash px-1.5 py-0.5 text-[0.7rem] font-semibold tracking-wide text-stub uppercase">
                                Placeholder citation
                              </span>
                            )}
                          <p id={`claim-text-${claim.id}`} className="text-[1.05rem] leading-relaxed text-ink">
                            {claim.summary ?? claim.text}
                          </p>
                          {claim.sequence && <p className="break-words font-mono text-sm">{claim.sequence}</p>}
                          <ClaimSource claim={claim} />
                          {claim.tier === "clinical" && !claim.placeholder && <ClinicalContext id={claim.id} />}
                          <div className="flex min-w-0 flex-wrap items-start gap-x-4">
                            <a
                              href={`#claim-${claim.id}`}
                              aria-describedby={`claim-text-${claim.id}`}
                              className="inline-flex min-h-11 items-center rounded-sm text-sm text-nitrogen underline decoration-nitrogen/40 underline-offset-4 hover:decoration-nitrogen"
                            >
                              Link to this claim
                            </a>
                            <CopyCitation
                              describedBy={`claim-text-${claim.id}`}
                              claimPath={claimPath(compound, claim)}
                              citation={claimCitation(compound, claim)}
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
        ) : (
          <section id="claims" className="mt-8 scroll-mt-36 rounded-xl border border-dashed border-stub bg-stub-wash px-4 py-4">
            <h2 className="font-serif text-2xl text-ink">Claims</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              No claim on this record is shown with a named source. Nothing here is offered as established.
            </p>
          </section>
        )}

        {summary && <div className="mt-8"><ProfileLesson compound={compound} /></div>}
        <TrustFooter sources={layout.sources} showPlaceholders={showPlaceholders} />
        <EvidenceChangelog entries={recordChangelog(compound)} />
        {milestone && (
          <Link href={`/story#milestone-${milestone.year}`} prefetch={false}
            className="mt-4 inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">
            {milestone.question}
          </Link>
        )}
        {["desmopressin", "oxytocin"].includes(compound.slug) && <SignalNote slug={compound.slug} />}
        <RelatedCompounds compound={compound} />
      </div>
    </article>
  );
}

function ClinicalContext({ id }: { id: string }) {
  const review = clinicalReviews[id];
  if (!review) return null;
  const { kind, context, registry, followUp } = review;
  return (
    <details className="rounded-lg bg-nitrogen-wash px-3 text-sm leading-relaxed text-ink">
      <summary className="cursor-pointer py-3 font-semibold">Source context · {kind}</summary>
      <p className="pb-3">{context}</p>
      {followUp && (
        <div className="mb-3 border-l-2 border-nitrogen pl-3">
          <a href={followUp.href} className="font-semibold text-nitrogen underline underline-offset-4">
            {followUp.label}
          </a>
          <p className="mt-1">{followUp.note}</p>
        </div>
      )}
      {review.chartGap && <p className="pb-3"><strong className="block">Limits on charting this result</strong>{review.chartGap}</p>}
      {registry && (
        <a className="inline-block pb-3 text-nitrogen underline underline-offset-4" href={`https://clinicaltrials.gov/study/${registry.id}`}>
          {registry.id} · {registry.description} (December 16, 2026)
        </a>
      )}
    </details>
  );
}
