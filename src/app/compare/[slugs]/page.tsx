import { classPath, classTitles } from "@/lib/class-hubs";
import { brandedTitle } from "@/lib/site";
import { featuredPairs } from "@/lib/featured-pairs";
import { comparisonDescription } from "@/lib/comparison-evidence";
import { GuideLinks } from "@/components/GuideLinks";
import { ResearchDiscovery } from "@/components/ResearchDiscovery";
import { studiesForPair } from "@/lib/research-discovery";
import { ClinicalStudyComparison, checkedStudyPair } from "@/components/ClinicalStudyComparison";
import { PairSummary } from "@/components/FeaturedComparisons";
import { ComparativeArchitecture } from "@/components/ComparativeArchitecture";
import { comparativeArchitecture } from "@/lib/comparison-architecture";
import { ComparisonVisualDiff } from "@/components/StructuralDiagrams";
import { ComparisonOpen } from "@/components/ResearchAnalytics";
import { ComparisonTable } from "@/components/ComparisonTable";
import { EvidenceExport } from "@/components/EvidenceExport";
import { comparisonProfile } from "@/lib/comparison-profile";
import { CompoundJsonLd } from "@/components/CompoundJsonLd";
import { InsulinLesson } from "@/components/InsulinLesson";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCompound } from "@/lib/catalog";
import { isIndexablePair, isReviewedPair, reviewedComparisonPairs, siblingPairs } from "@/lib/compare-pairs";
import {
  TIER_META,
  citedClaims,
  tiersPresent,
} from "@/lib/compound";
import { molecularData } from "@/lib/molecular-data";
import { AlignmentViewer } from "@/components/AlignmentViewer";
import { provenance } from "@/lib/provenance";
import type { Claim } from "@/lib/compound";

function sourceSet(claims: Claim[]) {
  return new Map(claims.filter((claim) => !claim.placeholder).map((claim) => {
    const { key, title } = provenance(claim);
    return [key, title] as const;
  }));
}

type Params = { slugs: string };

function parsePair(slugs: string): { slugA: string; slugB: string } | null {
  const parts = slugs.split("-vs-");
  if (parts.length !== 2) return null;
  const [slugA, slugB] = parts;
  if (!slugA || !slugB || slugA === slugB) return null;
  return { slugA, slugB };
}

export function generateStaticParams() {
  return reviewedComparisonPairs().map(({ slugs }) => ({ slugs }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slugs } = await params;
  const pair = parsePair(slugs);
  if (!pair) return { title: "Not found" };
  const [first, second] =
    pair.slugA < pair.slugB ? [pair.slugA, pair.slugB] : [pair.slugB, pair.slugA];
  const compoundA = getCompound(first);
  const compoundB = getCompound(second);
  if (!compoundA || !compoundB) return { title: "Not found" };

  const indexable = pair.slugA < pair.slugB && isIndexablePair(compoundA, compoundB);
  const fullTitle = `${compoundA.name} vs ${compoundB.name}`;
  // Keep both full names when possible. Prefer one established abbreviation
  // over clipping a distinguishing factor number or isoform.
  const title = featuredPairs[`${first}-vs-${second}`]?.title ?? (fullTitle.length <= 60 ? brandedTitle(fullTitle)
    : compoundB.slug === "vegf-b" ? `${compoundA.name} vs VEGF-B`
    : compoundA.slug === "bdnf" ? `BDNF vs ${compoundB.name}`
    : fullTitle);
  const description = comparisonDescription(compoundA, compoundB);
  const url = `/compare/${first}-vs-${second}`;
  return {
    title: { absolute: title },
    description,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { type: "article", siteName: "Protein Peptide", title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

const fragmentPair = "hgh-vs-hgh-fragment-176-191";
const fragmentLink = ["Full-length HGH vs fragment 176–191", fragmentPair] as const;
const trialLink = ["Degludec vs glargine in DEVOTE", "insulin-degludec-vs-insulin-glargine"] as const;

const relatedQuestions: Record<string, readonly (readonly [string, string])[]> = {
  [fragmentPair]: [["HGH vs IGF-1 LR3", "hgh-vs-igf-1-lr3"]],
  "ghrp-6-vs-hgh-fragment-176-191": [fragmentLink],
  "aod-9604-vs-hgh-fragment-176-191": [fragmentLink],
  "hgh-fragment-176-191-vs-igf-1-lr3": [fragmentLink],
  "hgh-vs-igf-1-lr3": [
    ["HGH vs IGF-1", "hgh-vs-igf-1"],
    ["IGF-1 vs Long R3 IGF-I", "igf-1-vs-igf-1-lr3"],
    fragmentLink,
  ],
  "insulin-aspart-vs-insulin-degludec": [
    trialLink, ["Aspart vs lispro at B28", "insulin-aspart-vs-insulin-lispro"],
  ],
  "insulin-degludec-vs-insulin-lispro": [
    trialLink, ["Human insulin vs lispro", "insulin-vs-insulin-lispro"],
  ],
};

function ComparisonContext({ pair }: { pair: string }) {
  const links = relatedQuestions[pair]?.filter(([, key]) => {
    const [first, second] = key.split("-vs-").map(getCompound);
    return first && second && isIndexablePair(first, second);
  });
  if (!links?.length) return null;
  return (
    <nav aria-label="Other questions" className="mt-3 flex flex-wrap gap-x-5 text-sm">
      {links.map(([label, key]) => (
        <Link key={key} prefetch={false} href={`/compare/${key}`}
          className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">
          {label}
        </Link>
      ))}
    </nav>
  );
}

export default async function ComparePairPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slugs } = await params;
  const pair = parsePair(slugs);
  if (!pair) notFound();

  const compoundA = getCompound(pair.slugA);
  const compoundB = getCompound(pair.slugB);
  if (!compoundA || !compoundB) notFound();

  const molA = molecularData(compoundA);
  const molB = molecularData(compoundB);
  const tiersA = tiersPresent(compoundA);
  const tiersB = tiersPresent(compoundB);
  const claimsA = citedClaims(compoundA);
  const claimsB = citedClaims(compoundB);

  const studies = checkedStudyPair(compoundA, compoundB);
  const insulinSource = claimsA.find(({ id }) => id === "insulin-uniprot");
  const lisproSource = claimsB.find(({ id }) => id === "insulin-lispro-identity");

  const reviewed = isReviewedPair(compoundA, compoundB);
  const architectureComparison = reviewed ? comparativeArchitecture(compoundA, compoundB) : undefined;
  const siblings = reviewed ? siblingPairs(compoundA, compoundB) : [];
  const sourcesA = sourceSet(claimsA);
  const sourcesB = sourceSet(claimsB);
  const shared = [...sourcesA.keys()].filter((key) => sourcesB.has(key));
  const onlyA = [...sourcesA].filter(([key]) => !sourcesB.has(key));
  const onlyB = [...sourcesB].filter(([key]) => !sourcesA.has(key));
  const tierOnlyA = tiersA.filter((tier) => !tiersB.includes(tier));
  const tierOnlyB = tiersB.filter((tier) => !tiersA.includes(tier));
  const placeholders = (claims: Claim[]) => claims.filter((claim) => claim.placeholder).length;

  return (
    <article data-research-pair={slugs} className="mx-auto w-full max-w-4xl px-5 pt-6 pb-10 sm:px-8 sm:pt-9 sm:pb-14">
      <ComparisonOpen pair={slugs} />
      <CompoundJsonLd compound={compoundA} comparison={compoundB} />
      <nav aria-label="Breadcrumb" className="mb-3">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted">
          <li>
            <Link href="/" className="underline decoration-rule underline-offset-2 hover:text-nitrogen">
              Home
            </Link>
          </li>
          <li aria-hidden className="text-rule">/</li>
          <li>
            <Link href="/compare" prefetch={false} className="underline decoration-rule underline-offset-2 hover:text-nitrogen">
              Compare
            </Link>
          </li>
          <li aria-hidden className="text-rule">/</li>
          <li aria-current="page" className="text-ink-soft">
            {compoundA.name} vs {compoundB.name}
          </li>
        </ol>
      </nav>
      <h1 className="font-serif text-4xl leading-tight tracking-tight text-ink [overflow-wrap:anywhere] sm:text-5xl">
        {compoundA.name} vs {compoundB.name}
      </h1>
      <nav aria-label="Comparison sections" className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-rule bg-rule text-sm font-semibold text-nitrogen sm:flex">
        {[
          ...(studies ? [["clinical-studies", "Clinical trials", "M3 17h14M6 14V8m4 6V3m4 11V6"]] : []),
          ...(architectureComparison ? [["comparative-architecture", "Structure", "M2 14h16M5 14C5 2 15 2 15 14M5 12v4m10-4v4"]] : []),
          ["attributes", "Attribute table", "M2 3h16v14H2zM2 8h16M2 12.5h16M8 3v14"],
          ["structural-comparison", "Shared sources", "M8 4H3v12h5M12 4h5v12h-5M7 8h6m-6 4h6"],
        ].map(([id, label, path]) => (
          <a key={id} href={`#${id}`}
            className="flex min-h-12 flex-1 items-center justify-center gap-2 bg-paper-raised px-2 py-2 hover:bg-nitrogen-wash hover:underline focus-visible:-outline-offset-4 max-sm:odd:last:col-span-2">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-reference">
              <path d={path} />
            </svg>
            {label}
          </a>
        ))}
      </nav>
      <PairSummary first={compoundA} second={compoundB} />
      {slugs === fragmentPair && molA.count && molB.count && (
        <figure className="mt-5 rounded-xl border border-rule bg-paper-raised p-4">
          <figcaption className="font-semibold">Where the fragment fits in mature HGH</figcaption>
          <div aria-hidden="true" className="my-3 flex h-3 justify-end overflow-hidden rounded-full bg-rule">
            <span className="bg-nitrogen" style={{ width: `${100 * molB.count / molA.count}%` }} />
          </div>
          <div className="flex flex-wrap justify-between gap-2 text-sm text-nitrogen underline underline-offset-4">
            <Link href="/compounds/hgh#claim-hgh-uniprot-identity">Full chain · positions 1–{molA.count}</Link>
            <Link href="/compounds/hgh-fragment-176-191#claim-hgh-fragment-176-191-sequence">
              Fragment · positions {molA.count - molB.count + 1}–{molA.count}
            </Link>
          </div>
          <p className="mt-3 text-sm text-muted">The darker segment starts at position 176. Count both ends to get 191 − 176 + 1 = 16 amino acids.</p>
        </figure>
      )}
      <ComparisonContext pair={slugs} />
      {reviewed && (
        <p className="mt-4 text-sm leading-relaxed text-muted">
          A shared class does not imply equivalent effects.{" "}
          <Link href={classPath(compoundA.molecularClass)} prefetch={false} className="text-nitrogen underline underline-offset-4">
            {classTitles[compoundA.molecularClass]}
          </Link>
        </p>
      )}
      {studies && <ClinicalStudyComparison studies={studies} />}
      {reviewed && <ResearchDiscovery title="Shared clinical studies" groups={[{
        label: "Clinical trial records",
        links: studiesForPair(compoundA, compoundB).map(chart => ({ href: chart.path, title: chart.trial, context: chart.title })),
      }]} />}
      {reviewed && <GuideLinks pair={slugs} />}
      {architectureComparison && <ComparativeArchitecture first={compoundA} second={compoundB} comparison={architectureComparison} />}
      {reviewed && <ComparisonVisualDiff first={compoundA} second={compoundB} />}

      {/* Submit editor state on demand instead of publishing a query link for every pair. */}
      <form action="/compare" method="get" className="mt-2">
        <input type="hidden" name="compounds" value={`${compoundA.slug},${compoundB.slug}`} />
        <button
          type="submit"
          className="inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-nitrogen underline underline-offset-4"
        >
          Edit compared compounds
        </button>
      </form>

      <ComparisonTable profiles={[comparisonProfile(compoundA), comparisonProfile(compoundB)]} />
      <EvidenceExport slug={compoundA.slug} name={compoundA.name} />
      <EvidenceExport slug={compoundB.slug} name={compoundB.name} />

      {insulinSource && lisproSource && <InsulinLesson humanSource={insulinSource} lisproSource={lisproSource} />}

      <section aria-labelledby="structural-comparison" className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
        <h2 id="structural-comparison" tabIndex={-1} className="scroll-mt-24 font-serif text-2xl text-ink">
          Which sources do these records share?
        </h2>
        <p>
          The <Link href="/method#evidence-tiers" className="text-nitrogen underline underline-offset-4">evidence tiers</Link>{" "}
          describe the source of each claim. A shared citation can cover different outcomes for each compound.
        </p>
        <dl className="grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
          <dt className="text-muted">Tiers only on {compoundA.name}</dt>
          <dd>{tierOnlyA.map((tier) => TIER_META[tier].short).join(", ") || "None"}</dd>
          <dt className="text-muted">Tiers only on {compoundB.name}</dt>
          <dd>{tierOnlyB.map((tier) => TIER_META[tier].short).join(", ") || "None"}</dd>
          <dt className="text-muted">Shared verified sources</dt>
          <dd>{shared.length ? shared.map((key) => sourcesA.get(key)).join("; ") : "None"}</dd>
          <dt className="text-muted">Sources only on {compoundA.name}</dt>
          <dd>{onlyA.length ? onlyA.map(([, title]) => title).join("; ") : "None"}</dd>
          <dt className="text-muted">Sources only on {compoundB.name}</dt>
          <dd>{onlyB.length ? onlyB.map(([, title]) => title).join("; ") : "None"}</dd>
          <dt className="text-muted">Placeholder citations</dt>
          <dd>{compoundA.name}: {placeholders(claimsA)} · {compoundB.name}: {placeholders(claimsB)} (excluded from the source comparison)</dd>
        </dl>
      </section>

      {molA.chains.length > 0 && molB.chains.length > 0 ? (
        <AlignmentViewer tracks={[{ name: compoundA.name, chains: molA.chains }, { name: compoundB.name, chains: molB.chains }]} />
      ) : !architectureComparison?.alignment ? (
        <p className="mt-8 text-sm text-muted">
          Residue alignment needs a cited standard-residue sequence on both records.
          {molA.chains.length === 0 && ` ${compoundA.name} has none.`}
          {molB.chains.length === 0 && ` ${compoundB.name} has none.`}
        </p>
      ) : null}


      {siblings.length > 0 && (
        <nav className="mt-8 border-t border-rule pt-4" aria-label="Related comparisons">
          <h2 className="font-serif text-2xl">Related comparisons</h2>
          <ul>{siblings.map(({ slugs, label }) => (
            <li key={slugs}>
              <Link href={`/compare/${slugs}`} prefetch={false} className="inline-flex min-h-11 items-center text-nitrogen underline">
                {label}
              </Link>
            </li>
          ))}</ul>
        </nav>
      )}
    </article>
  );
}
