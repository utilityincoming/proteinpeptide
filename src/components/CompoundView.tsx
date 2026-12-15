import { GuideLinks } from "@/components/GuideLinks";
import { CompoundSequenceDiagram } from "@/components/StructuralDiagrams";
import { InsulinLessonLink } from "./InsulinLesson";
import { insulinIdentities } from "@/lib/insulin-identities";
import { ClaimSource } from "./ClaimSource";
import Link from "next/link";
import type { ReactNode } from "react";
import { CompareButton } from "./ComparisonState";
import { CopyCitation } from "@/components/CopyCitation";
import { KindMark } from "@/components/HomeFigures";
import { TierBadge } from "@/components/TierBadge";
import { compoundsInClass, compoundStatus, relatedCompounds } from "@/lib/catalog";
import {
  CLASS_META,
  EVIDENCE_TIERS,
  MARKET_META,
  PART_META,
  SUBSTANCE_KIND_LABEL,
  TIER_META,
  citedClaims,
  groupClaimsByTier,
  isStub,
  tiersPresent,
  type Compound,
  type EvidenceTier,
} from "@/lib/compound";
import { evidenceDate } from "@/lib/evidence-copy";
import { CompoundJsonLd } from "@/components/CompoundJsonLd";
import { isIndexablePair } from "@/lib/compare-pairs";
import { classPath } from "@/lib/class-hubs";
import { compoundOpening } from "@/lib/compound-opening";
import { identitySources, molecularData } from "@/lib/molecular-data";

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

type Crumb = { label: string; href: string };

function Breadcrumbs({ compound }: { compound: Compound }) {
  const crumbs: Crumb[] = [
    { label: "Catalog", href: "/#record" },
    { label: PART_META[compound.part].label, href: `/#${compound.part}` },
    {
      label: CLASS_META[compound.molecularClass].label,
      href: classPath(compound.molecularClass),
    },
  ];

  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-sans text-xs text-muted">
        {crumbs.map((crumb) => (
          <li key={crumb.href} className="flex items-center gap-x-1.5">
            <Link
              href={crumb.href}
              className="underline decoration-rule underline-offset-2 hover:text-nitrogen hover:decoration-nitrogen"
            >
              {crumb.label}
            </Link>
            <span aria-hidden className="text-rule">
              /
            </span>
          </li>
        ))}
        <li aria-current="page" className="text-ink-soft">
          {compound.name}
        </li>
      </ol>
    </nav>
  );
}

function comparisonPath(a: Compound, b: Compound) {
  return `/compare/${[a.slug, b.slug].sort().join("-vs-")}`;
}

function RelatedCompounds({ compound }: { compound: Compound }) {
  const related = relatedCompounds(compound);
  const shown = new Set(related.map(entry => entry.slug));
  const additional = compoundsInClass(compound.molecularClass)
    .filter(entry => !shown.has(entry.slug) && isIndexablePair(compound, entry))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
  const classLabel = CLASS_META[compound.molecularClass].label;

  return (
    <section id="related" aria-labelledby="related-title" className="mt-14 scroll-mt-36 border-t border-rule pt-8">
      <h2 id="related-title" className="font-serif text-2xl text-ink">
        Related compounds
      </h2>
      <p className="mt-1 font-sans text-sm text-muted">
        Other entries filed under {classLabel.toLowerCase()} and nearby in the catalog.
      </p>
      {compound.molecularClass === "melanocortin" && (
        <a className="mt-3 inline-block text-nitrogen underline" href="https://melanocortin.com/system">
          The melanocortin system · Melanocortin Science
        </a>
      )}
      {related.length === 0 ? (
        <p className="mt-4 font-sans text-sm text-muted">No nearby record is filed for this entry.</p>
      ) : (
      <ul className="mt-4">
        {related.map((entry) => {
          const status = compoundStatus(entry);
          const tiers = tiersPresent(entry);
          return (
            <li key={entry.slug} className="flex items-center gap-1 border-b border-rule">
              <Link
                href={`/compounds/${entry.slug}`}
                prefetch={false}
                className="group grid min-w-0 flex-1 grid-cols-[1.5rem_minmax(0,1fr)] sm:grid-cols-[1.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-0.5 rounded-md py-3 transition-colors sm:px-2 sm:hover:bg-nitrogen-wash"
              >
                <span className="translate-y-0.5 self-center">
                  <KindMark kind={entry.kind} />
                </span>
                <span className="min-w-0 font-serif text-lg text-ink transition-colors group-hover:text-nitrogen">
                  {entry.name}
                </span>
                <span className="col-start-2 font-sans text-xs tracking-[0.12em] text-ink-soft uppercase sm:col-start-auto sm:text-right">
                  {MARKET_META[entry.market].label}
                  {" · "}
                  {status === "stub"
                    ? "Catalog entry"
                    : tiers.map((tier) => TIER_META[tier].label).join(" · ")}
                </span>
              </Link>
              {isIndexablePair(compound, entry) ? (
                <Link href={comparisonPath(compound, entry)} prefetch={false}
                  aria-label={`Compare ${compound.name} and ${entry.name}`}
                  className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-nitrogen">
                  Compare
                </Link>
              ) : <CompareButton slug={entry.slug} name={entry.name} compact />}
            </li>
          );
        })}
      </ul>
      )}
      {additional.length > 0 && (
        <details className="mt-4 border-b border-rule pb-2">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-nitrogen">
            More comparisons with {compound.name} ({additional.length})
          </summary>
          <ul className="grid gap-x-4 sm:grid-cols-2">
            {additional.map(entry => (
              <li key={entry.slug}>
                <Link
                  href={comparisonPath(compound, entry)}
                  prefetch={false}
                  className="inline-flex min-h-11 items-center py-2 text-sm text-nitrogen underline underline-offset-4"
                >
                  {compound.name} vs {entry.name}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}
      <Link
        href="/#record"
        className="mt-4 inline-flex min-h-11 items-center font-sans text-sm font-semibold text-nitrogen underline underline-offset-4"
      >
        Browse the full catalog
      </Link>
    </section>
  );
}

function TrustFooter({ showPlaceholders }: { showPlaceholders: boolean }) {
  return (
    <aside id="sources" className="mt-10 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
      <h2 className="font-sans text-sm font-semibold text-ink">About the evidence on this page</h2>
      <p className="mt-1 font-sans text-sm leading-relaxed text-muted">
        Cited entries are grouped by evidence tier. Dates distinguish documents from registry lookups.
        {showPlaceholders && " A placeholder citation still needs checking against the original document."}
      </p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-sans text-sm">
        <Link href="/method" className="font-semibold text-nitrogen underline underline-offset-4">
          How we cite claims
        </Link>
        <a href="https://americanpeptide.org/standards/evidence-tier/0.1.1" className="font-semibold text-nitrogen underline underline-offset-4">
          Evidence Tier Schema 0.1.1
        </a>
        <Link href="/trust" className="font-semibold text-nitrogen underline underline-offset-4">
          Editorial standards
        </Link>
      </p>
    </aside>
  );
}

function StructuralIdentityBlock({ compound }: { compound: Compound }) {
  const molecular = molecularData(compound);
  const classLabel = CLASS_META[compound.molecularClass].label;
  const insulinIdentity = compound.slug === "insulin" || compound.slug === "insulin-lispro"
    ? insulinIdentities[compound.slug]
    : undefined;
  const identityClaim = citedClaims(compound).find((claim) => claim.id === insulinIdentity?.claimId);
  const sources = identitySources(compound);

  return (
    <section id="architecture" aria-labelledby="structural-identity" className="mt-8 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-5">
      <h2 id="structural-identity" className="font-serif text-2xl text-ink">
        Structural identity
      </h2>
      {insulinIdentity && identityClaim && (
        <div className="mt-3 space-y-2 text-sm text-ink-soft">
          <p>{insulinIdentity.form} · <a data-primary-source="" href={insulinIdentity.url} className="text-nitrogen underline">{insulinIdentity.identifier}</a>.</p>
          <p>{insulinIdentity.numbering}</p>
          <p>{insulinIdentity.terms}</p>

          <ClaimSource claim={identityClaim} />
          <p><InsulinLessonLink /></p>
        </div>
      )}
      {molecular.notation && (
        <div className="mt-4 space-y-2 text-sm">
          <p className="font-sans text-xs font-semibold tracking-wider text-muted uppercase">Sequence · N to C</p>
          <p className="break-words font-mono text-ink">{molecular.notation}</p>
          {molecular.notation.includes("Aib") && <p>Aib · α-aminoisobutyric acid</p>}
          {molecular.notation.includes("αMeLeu") && <p>αMeLeu · α-methylleucine</p>}
          {compound.slug === "igf-1-lr3" && (
            <a href="#claim-lr3-variant" className="block text-nitrogen underline">PDB 3LRI chain A · See the deposited substitutions</a>
          )}
          {sources.filter(c => c.sequence).map(c => (
            <p key={c.id} className="text-ink-soft">{c.text}{" "}
              <a className="text-nitrogen underline" href={`#claim-${c.id}`}>{TIER_META[c.tier].short} · {c.source.replace(/\. Registry lookup\.$/, "")}</a>
            </p>
          ))}
        </div>
      )}
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="font-sans text-xs font-semibold tracking-wider text-muted uppercase">
            Residue count
          </dt>
          <dd className="mt-1 font-sans text-sm text-ink">
            {molecular.count !== undefined ? `${molecular.count} residues` : "Not yet recorded"}
            {molecular.precursorCount !== undefined && (
              <span className="block">Registry precursor · {molecular.precursorCount} residues</span>
            )}
          </dd>
        </div>
        <div>
          <dt className="font-sans text-xs font-semibold tracking-wider text-muted uppercase">
            Molecular class
          </dt>
          <dd className="mt-1 font-sans text-sm text-ink"><Link href={classPath(compound.molecularClass)} className="text-nitrogen underline">{classLabel}</Link></dd>
        </div>
        <div>
          <dt className="font-sans text-xs font-semibold tracking-wider text-muted uppercase">
            Catalog status
          </dt>
          <dd className="mt-1 font-sans text-sm text-ink">
            {MARKET_META[compound.market].label}
          </dd>
        </div>
        <div>
          <dt className="font-sans text-xs font-semibold tracking-wider text-muted uppercase">Filing category</dt>
          <dd>{PART_META[compound.part].label}</dd>
        </div>
        {isStub(compound) && <div>
          <dt className="font-sans text-xs font-semibold tracking-wider text-muted uppercase">Other records in this class</dt>
          <dd><ul>{compoundsInClass(compound.molecularClass).filter((entry) => entry.slug !== compound.slug).map((entry) => (
            <li key={entry.slug}><Link href={`/compounds/${entry.slug}`} className="text-nitrogen underline">{entry.name}</Link></li>
          ))}</ul></dd>
        </div>}
        {compound.slug.startsWith("insulin-") && molecular.chains.length > 0 && (
          <div className="text-sm">
            <dt className="font-sans text-xs font-semibold tracking-wider text-muted uppercase">Parent sequence</dt>
            <dd><Link className="text-nitrogen underline" href="/compounds/insulin#claim-insulin-uniprot">
              REF · UniProtKB P01308 · Mature insulin chains
            </Link></dd>
          </div>
        )}
        {!isStub(compound) && !insulinIdentity && <div>
          <dt className="font-sans text-xs font-semibold tracking-wider text-muted uppercase">
            Identity sources
          </dt>
          <dd className="mt-1 space-y-2 font-sans text-sm text-ink">
            {sources.length ? sources.map((claim) => (
              <ClaimSource key={claim.id} claim={claim} />
            )) : "No cited identity source"}
          </dd>
        </div>}
      </dl>
    </section>
  );
}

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
  const classLabel = CLASS_META[compound.molecularClass].label;
  const opening = compoundOpening(compound);
  const finding = visibleClaims.find(claim => !claim.placeholder && claim.limitation);

  return (
    <article data-research-compound={compound.slug} className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <CompoundJsonLd compound={compound} />
      <Breadcrumbs compound={compound} />
      <p className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
        {SUBSTANCE_KIND_LABEL[compound.kind]} · <Link href={classPath(compound.molecularClass)} className="underline">{classLabel}</Link> ·{" "}
        {MARKET_META[compound.market].label}
      </p>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <h1 className="font-serif text-4xl leading-tight text-ink">
          {compound.name}
        </h1>
        <ProvenanceStrip compound={compound} />
      </div>
      {compound.aliases.length > 0 && compound.slug !== "insulin" && compound.slug !== "insulin-lispro" && (
        <p className="mt-2 font-sans text-sm text-muted">
          Other catalog search terms · {compound.aliases.join(", ")}.
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <CompareButton slug={compound.slug} name={compound.name} />
        <p className="font-sans text-sm text-muted">
          Last reviewed <time dateTime={compound.lastReviewed}>{compound.lastReviewed}</time>
        </p>
      </div>

      {!stub && (
        <details className="mt-3 rounded-lg border border-rule px-4 py-3 font-sans text-sm text-ink-soft">
          <summary className="cursor-pointer text-nitrogen">Review history and source checks</summary>
          <p className="mt-3">Record review · {compound.lastReviewed}. Each date below applies to the linked passage. The citation lists the source date separately.</p>
          <ul className="my-3 space-y-2">
            {checks.map(c => (
              <li key={c.id}>{c.checkedOn} · <a className="underline" href={`#claim-${c.id}`}>{c.source}</a></li>
            ))}
          </ul>
          <p>{visibleClaims.length - checks.length} citations without a recorded passage check.</p>
          <p className="mt-3">
            <Link className="underline" href="/method#regulatory">How to read regulatory status</Link>
            {" · "}<Link className="underline" href="/trust#passage-checks">What a passage check means</Link>
            {" · "}<Link className="underline" href="/trust#corrections">Corrections policy</Link>
          </p>
        </details>
      )}

      <nav
        aria-label="On this record"
        className="sticky top-[var(--site-header-height,0px)] z-20 -mx-5 mt-4 border-b border-rule bg-paper/95 px-5 backdrop-blur-sm sm:-mx-8 sm:px-8"
      >
        <div className="flex items-baseline gap-4 overflow-x-auto py-2">
          <p className="shrink-0 font-sans text-[0.65rem] font-semibold tracking-[0.14em] text-muted uppercase">
            On this record
          </p>
          <ul className="flex gap-4">
            {[
              ["#architecture", "Architecture"],
              ["#claims", "Claims"],
              ["#sources", "Sources"],
              ["#related", "Related"],
            ].map(([href, label]) => (
              <li key={href} className="shrink-0">
                <a href={href} className="inline-flex min-h-11 items-center font-sans text-sm text-nitrogen underline decoration-nitrogen/40 underline-offset-4">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <p
        id="compound-opening"
        className={`mt-6 text-[1.075rem] leading-relaxed text-ink-soft${stub ? " border border-dashed border-stub bg-stub-wash px-4 py-4" : ""}`}
      >
        {opening}
      </p>

      {finding && (
        <section aria-labelledby="summary-title" className="mt-6 border-l-2 border-reference pl-4">
          <h2 id="summary-title" className="font-serif text-2xl text-ink">Evidence summary</h2>
          <p className="mt-2 leading-relaxed text-ink">{finding.highlight ?? finding.summary ?? finding.text}</p>
          <p className="mt-2 leading-relaxed text-ink-soft">{finding.limitation}</p>
          <p className="mt-2 font-sans text-sm text-muted">
            <TierBadge tier={finding.tier} />{" "}
            <a className="text-nitrogen underline" href={`#claim-${finding.id}`}>{finding.source}</a>{" "}
            {evidenceDate(finding)}
          </p>
        </section>
      )}

      <StructuralIdentityBlock compound={compound} />

      {!stub ? (
        <>
          <CompoundSequenceDiagram compound={compound} />
          {illustration && (
            <>
              <a href="#evidence" className="mt-3 inline-flex min-h-11 items-center font-sans text-sm font-semibold text-nitrogen underline underline-offset-4">
                Jump to evidence
              </a>
              {illustration}
            </>
          )}
          <section id="claims" aria-labelledby="evidence" className="mt-8 scroll-mt-36">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="evidence" tabIndex={-1} className="scroll-mt-36 font-serif text-3xl text-ink">Evidence</h2>
              <ul aria-label="Evidence tiers on this record" className="flex flex-wrap gap-1.5">
                {EVIDENCE_TIERS.map((tier) => {
                  const cited = groups.some((group) => group.tier === tier);
                  return (
                    <li key={tier}>
                      {cited ? (
                        <a
                          href={`#tier-${tier}`}
                          className="inline-flex min-h-11 items-center border border-rule bg-paper-raised px-2 font-sans text-[0.65rem] font-semibold tracking-wide text-ink uppercase"
                        >
                          {TIER_META[tier].short}
                        </a>
                      ) : (
                        <span
                          className="inline-flex min-h-11 items-center border border-dashed border-rule px-2 font-sans text-[0.65rem] font-semibold tracking-wide text-muted uppercase"
                          title={`${TIER_META[tier].label}, none cited`}
                        >
                          {TIER_META[tier].short}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className="mt-4 border-l-2 border-rule pl-3 font-sans text-sm leading-relaxed text-muted">
              Each entry lists its source and{" "}
              <Link href="/glossary#evidence-tier" className="text-nitrogen underline underline-offset-2">
                evidence tier
              </Link>{" "}
              with a document date, registry lookup date, or an explicit date status.
            </p>

            <ol className="mt-8 space-y-10">
              {groups.map((group) => (
                <li key={group.tier} id={`tier-${group.tier}`} className="scroll-mt-36">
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
                        tabIndex={-1}
                        className="grid scroll-mt-24 gap-2 rounded-lg target:bg-nitrogen-wash target:outline-4 target:outline-offset-4 target:outline-nitrogen-wash"
                      >
                        {claim.placeholder && (
                            <span className="border border-dashed border-stub bg-stub-wash px-1.5 py-0.5 font-sans text-[0.7rem] font-semibold tracking-wide text-stub uppercase">
                              Placeholder citation
                            </span>
                          )}
                        <p id={`claim-text-${claim.id}`} className="text-[1.05rem] leading-relaxed text-ink">
                          {claim.summary ?? claim.text}
                        </p>
                        {claim.sequence && <p className="break-words font-mono text-sm">{claim.sequence}</p>}
                        <ClaimSource claim={claim} />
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
                              claim.summary ?? claim.text,
                              claim.sequence,
                              `Evidence tier: ${TIER_META[claim.tier].label}`,
                              evidenceDate(claim),
                              `Source: ${claim.source}`,
                              claim.locator?.label,
                              claim.locator?.url ?? claim.url,
                              claim.checkedOn ? `Source passage checked ${claim.checkedOn}` : undefined,
                              claim.scope ? `Scope · ${claim.scope}` : undefined,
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
      ) : (
        <section id="claims" className="mt-8 scroll-mt-36 rounded-xl border border-dashed border-stub bg-stub-wash px-4 py-4">
          <h2 className="font-serif text-2xl text-ink">Claims</h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">
            No claim on this record is shown with a named source. Nothing here is offered as established.
          </p>
        </section>
      )}

      <TrustFooter showPlaceholders={showPlaceholders} />
      <GuideLinks slug={compound.slug} />
      <RelatedCompounds compound={compound} />
    </article>
  );
}
