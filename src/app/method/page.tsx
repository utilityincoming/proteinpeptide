import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import { EvidenceTierSpectrum } from "@/components/EditorialDiagrams";
import { EVIDENCE_TIERS, MARKET_META, TIER_META } from "@/lib/compound";
import { MASS_BASES, MASS_BASIS_META } from "@/lib/mass-basis";
import { methodology } from "@/lib/methodology";
import { compounds } from "@/lib/catalog";
import { evidenceCoverage } from "@/lib/evidence-coverage";
import { EvidenceCoveragePanel } from "./EvidenceCoveragePanel";

export const metadata = pageMetadata(
  "How we cite claims",
  "How Protein Peptide cites claims, groups evidence, and labels compound records.",
  "/method",
);

export default function MethodPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <EditorialJsonLd metadata={metadata} type="WebPage" />
      <h1 className="mt-2 font-serif text-4xl leading-tight text-ink">
        How we cite claims
      </h1>
      <p className="mt-6 text-[1.075rem] leading-relaxed text-ink-soft">
        Each cited claim identifies its source and evidence tier. Dates distinguish documents, registry lookups, and unverified dates. A stub is a record awaiting its first cited claim.
      </p>
      <a href="/catalog.json" download className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline">
        Download the compound catalog (JSON, schema version {methodology.catalogSchema})
      </a>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ink">What appears with each claim</h2>
        <ul className="mt-3 space-y-2 text-[1.05rem] leading-relaxed text-ink-soft">
          <li>A claim specific enough to check against one document.</li>
          <li>
            An evidence tier from{" "}
            <a
              href="#evidence-tiers"
              className="underline decoration-rule underline-offset-2 hover:decoration-ink"
            >
              Evidence Tier Schema {methodology.tierSchema}
            </a>
            .
          </li>
          <li>A document date, registry lookup date, or explicit date status.</li>
          <li>The name of the source, with a link when available.</li>
        </ul>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">
          Records group claims by evidence tier and list sources from oldest
          to newest within each tier. A placeholder citation still needs to
          be checked against the original source and stays off the public record
          until then. Where a study reports only
          a year or a month, the citation keeps that precision. Last reviewed
          dates the catalog entry. A passage check applies only to the individual
          citation that carries it.
        </p>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">
          Read the documented{" "}
          <Link className="text-nitrogen underline underline-offset-2" href="/null-results">
            conflicting findings and null results
          </Link>
          {" "}alongside positive evidence, corrections and study limitations.
        </p>
      </section>

      <EvidenceTierSpectrum />
      <section id="evidence-tiers" aria-labelledby="evidence-tiers-title" className="mt-10 scroll-mt-24">
        <h2 id="evidence-tiers-title" className="font-serif text-2xl text-ink">Evidence tiers</h2>
        <p className="mt-2 text-sm text-muted">The tier identifies the source. A clinical label can describe a product label or a human study. Check the population, comparator and endpoint before applying a result. Animal and cell studies cannot establish a human benefit.</p>
        <ol className="mt-4 space-y-4">
          {EVIDENCE_TIERS.map((tier) => (
            <li key={tier} className="border-b border-rule pb-3">
              <p className="text-xs font-semibold tracking-[0.12em] text-ink uppercase">
                {TIER_META[tier].short} · {TIER_META[tier].label}
              </p>
              <p className="mt-1 text-ink-soft">{TIER_META[tier].meaning}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="evidence-coverage" aria-labelledby="evidence-coverage-title" className="mt-10 scroll-mt-24">
        <h2 id="evidence-coverage-title" className="font-serif text-2xl text-ink">Catalog evidence coverage</h2>
        <p className="mt-2 text-ink-soft">Explore linked, non-placeholder claims by molecular class, source tier and passage check date. The inventory describes this catalog rather than the full scientific literature.</p>
        <EvidenceCoveragePanel coverage={evidenceCoverage(compounds)} />
      </section>

      <section id="regulatory" className="mt-10 scroll-mt-24">
        <h2 className="font-serif text-2xl text-ink">Reading U.S. regulatory status</h2>
        <Link className="text-nitrogen underline" href="/regulatory">Browse catalog labels and citations</Link>
        <p className="mt-3 leading-relaxed">
          Approval applies to a particular product and indication. Check the application number,
          formulation and decision date in <a className="underline" href="https://www.accessdata.fda.gov/scripts/cder/daf/">Drugs@FDA</a>.
          For biological products, consult the <a className="underline" href="https://purplebooksearch.fda.gov/">Purple Book</a>.
          A registry identifier or a DailyMed listing alone cannot establish approval.
        </p>
        <p className="mt-3 leading-relaxed">
          Discontinued marketing can have several causes. Check the agency decision before
          attributing a withdrawal to safety. Research use describes the catalog grouping
          and gives no assurance of safety or authorization for human use.
        </p>
      </section>
      <section id="molar-mass" className="mt-10 scroll-mt-24">
        <h2 className="font-serif text-2xl text-ink">What a molar mass covers</h2>
        <p className="mt-3 leading-relaxed">
          A residue count covers the amino acid chain. It leaves out attached lipids, sugars and polymers.
          The cited mass can include them. An assembled protein can hold several copies of the chain on record.
        </p>
        <p className="mt-3 leading-relaxed">
          Where a record has both values, the catalog adds up the recorded amino acids and compares the total with the cited mass.
        </p>
        <dl className="mt-4 space-y-3">
          {MASS_BASES.map(basis => (
            <div key={basis}>
              <dt className="font-semibold">{MASS_BASIS_META[basis].label}</dt>
              <dd className="text-ink-soft">{MASS_BASIS_META[basis].meaning}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="version" className="mt-10 scroll-mt-24">
        <h2 className="font-serif text-2xl text-ink">Method version</h2>
        <p className="mt-3 leading-relaxed">
          Records and guides use Evidence Tier Schema {methodology.tierSchema}. The catalog download uses format {methodology.catalogSchema}.
          A new schema number means the tier rules changed. Each changelog lists review and check dates already held in the catalog.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ink">Catalog labels</h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">
          A catalog label describes the entry as a whole. An evidence tier
          describes the source behind a specific claim.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-ink-soft">
          {Object.values(MARKET_META).map((meta) => (
            <li key={meta.id}>{meta.label}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
