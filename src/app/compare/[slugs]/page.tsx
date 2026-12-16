import { comparisonDescription } from "@/lib/comparison-evidence";
import { GuideLinks } from "@/components/GuideLinks";
import { ClinicalStudyComparison, checkedStudyPair } from "@/components/ClinicalStudyComparison";
import { PairSummary } from "@/components/FeaturedComparisons";
import { ComparisonVisualDiff } from "@/components/StructuralDiagrams";
import { ComparisonOpen } from "@/components/ResearchAnalytics";
import { SourceNote } from "@/components/SourceNote";
import { CompoundJsonLd } from "@/components/CompoundJsonLd";
import { InsulinLesson } from "@/components/InsulinLesson";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCompound } from "@/lib/catalog";
import { indexableComparisonPairs, isIndexablePair, siblingPairs } from "@/lib/compare-pairs";
import {
  CLASS_META,
  MARKET_META,
  PART_META,
  SUBSTANCE_KIND_LABEL,
  TIER_META,
  citedClaims,
  tiersPresent,
  type Compound,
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

function measurement(data: ReturnType<typeof molecularData>, field: "count" | "weight") {
  const value = data[field];
  if (value === undefined) return "Not recorded";
  const count = field === "count";
  const source = count ? data.countSource : data.weightSource;
  return <>
    {value} {count ? "residues" : "g/mol"}
    {source && <SourceNote source={source} label={count ? data.countBasis : "Reported in reference"} />}
  </>;
}

// Only reviewed claim passages qualify. Keep the study context in the excerpt.
const targetPassages = new Map([
  ["fst-uniprot", "binds activin"],
  ["tirzepatide-mounjaro", "glucagon-like peptide-1 receptor agonist"],
  ["pmid-40609154", "amylin receptors 1 and 3"],
  ["pmid-35985340", "GIP receptor"],
]);

function primaryTarget(compound: Compound) {
  for (const claim of citedClaims(compound)) {
    const phrase = targetPassages.get(claim.id);
    if (!phrase || claim.placeholder) continue;
    const sentence = claim.text.split(/(?<=[.!?])\s+/).find(line => line.includes(phrase));
    if (sentence) return (
      <Link href={`/compounds/${compound.slug}#claim-${claim.id}`} className="text-nitrogen underline">
        {sentence}
      </Link>
    );
  }
  return null;
}

export function generateStaticParams() {
  return indexableComparisonPairs().map(({ slugs }) => ({ slugs }));
}

function comparisonLede(compoundA: Compound, compoundB: Compound,
  molA = molecularData(compoundA), molB = molecularData(compoundB)) {
  const classA = CLASS_META[compoundA.molecularClass].label;
  const classB = CLASS_META[compoundB.molecularClass].label;
  return molA.count !== undefined && molB.count !== undefined
      ? `${compoundA.name} spans ${molA.count} residues (${molA.weight !== undefined ? `${molA.weight} g/mol` : "weight not recorded"}), whereas ${compoundB.name} spans ${molB.count} residues (${molB.weight !== undefined ? `${molB.weight} g/mol` : "weight not recorded"}).`
      : `${compoundA.name} (${SUBSTANCE_KIND_LABEL[compoundA.kind].toLowerCase()}, ${molA.count !== undefined ? `${molA.count} residues` : "residue count not recorded"}) and ${compoundB.name} (${SUBSTANCE_KIND_LABEL[compoundB.kind].toLowerCase()}, ${molB.count !== undefined ? `${molB.count} residues` : "residue count not recorded"}) are filed under ${classA === classB ? classA : `${classA} and ${classB}`}.`;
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
  const title = `${compoundA.name} vs ${compoundB.name} · Protein Peptide`;
  const description = comparisonLede(compoundA, compoundB);
  const url = `/compare/${first}-vs-${second}`;
  return {
    title: { absolute: title },
    description: comparisonDescription(compoundA, compoundB),
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url },
    twitter: { title, description },
  };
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

  const highestTierA = tiersA[0] ? TIER_META[tiersA[0]].label : "None";
  const highestTierB = tiersB[0] ? TIER_META[tiersB[0]].label : "None";
  const classA = CLASS_META[compoundA.molecularClass].label;
  const classB = CLASS_META[compoundB.molecularClass].label;

  const residueSummary = comparisonLede(compoundA, compoundB, molA, molB);

  const evidenceSummary = `${compoundA.name} is cataloged as ${MARKET_META[compoundA.market].label} (${PART_META[compoundA.part].label}) with ${claimsA.length} cited ${claimsA.length === 1 ? "claim" : "claims"} (highest tier: ${highestTierA}), while ${compoundB.name} is cataloged as ${MARKET_META[compoundB.market].label} (${PART_META[compoundB.part].label}) with ${claimsB.length} cited ${claimsB.length === 1 ? "claim" : "claims"} (highest tier: ${highestTierB}).`;

  const siblings = siblingPairs(compoundA, compoundB);
  const targetA = primaryTarget(compoundA);
  const targetB = primaryTarget(compoundB);
  const rows = [
    {
      label: "Residue count",
      a: measurement(molA, "count"),
      b: measurement(molB, "count"),
    },
    {
      label: "Residue delta",
      a: molA.count !== undefined && molB.count !== undefined ? "Baseline" : "Not computable",
      b: molA.count !== undefined && molB.count !== undefined
        ? `${molB.count - molA.count > 0 ? "+" : ""}${molB.count - molA.count} residues vs ${compoundA.name}`
        : "Needs a cited count on both records",
    },
    {
      label: "Highest evidence tier",
      a: highestTierA,
      b: highestTierB,
    },
    {
      label: "Molar mass",
      a: measurement(molA, "weight"),
      b: measurement(molB, "weight"),
    },
    {
      label: "Molecular class",
      a: classA,
      b: classB,
    },
    {
      label: "Regulatory / filing status",
      a: `${MARKET_META[compoundA.market].label} (${PART_META[compoundA.part].label})`,
      b: `${MARKET_META[compoundB.market].label} (${PART_META[compoundB.part].label})`,
    },
    {
      label: "Evidence tiers present",
      a: tiersA.map((tier) => TIER_META[tier].label).join(", ") || "None",
      b: tiersB.map((tier) => TIER_META[tier].label).join(", ") || "None",
    },
    ...(targetA || targetB ? [{
      label: "Primary mechanism / target",
      a: targetA ?? "Not recorded",
      b: targetB ?? "Not recorded",
    }] : []),
  ];

  const sourcesA = sourceSet(claimsA);
  const sourcesB = sourceSet(claimsB);
  const shared = [...sourcesA.keys()].filter((key) => sourcesB.has(key));
  const onlyA = [...sourcesA].filter(([key]) => !sourcesB.has(key));
  const onlyB = [...sourcesB].filter(([key]) => !sourcesA.has(key));
  const tierOnlyA = tiersA.filter((tier) => !tiersB.includes(tier));
  const tierOnlyB = tiersB.filter((tier) => !tiersA.includes(tier));
  const placeholders = (claims: Claim[]) => claims.filter((claim) => claim.placeholder).length;

  return (
    <article data-research-pair={slugs} className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <ComparisonOpen pair={slugs} />
      <CompoundJsonLd compound={compoundA} comparison={compoundB} />
      <nav aria-label="Breadcrumb" className="mb-3">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-sans text-xs text-muted">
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
      <h1 className="font-serif text-4xl leading-tight text-ink">
        {compoundA.name} vs {compoundB.name}
      </h1>
      <p className="mt-3 leading-relaxed text-ink-soft">{residueSummary}</p>
      {studies ? <ClinicalStudyComparison studies={studies} /> : <GuideLinks pair={slugs} />}
      <PairSummary first={compoundA} second={compoundB} />
      {studies && <GuideLinks pair={slugs} />}
      <ComparisonVisualDiff first={compoundA} second={compoundB} />

      {/* Submit editor state on demand instead of publishing a query link for every pair. */}
      <form action="/compare" method="get" className="mt-2">
        <input type="hidden" name="compounds" value={`${compoundA.slug},${compoundB.slug}`} />
        <button
          type="submit"
          className="inline-flex min-h-11 cursor-pointer items-center font-sans text-sm font-semibold text-nitrogen underline underline-offset-4"
        >
          Edit compared compounds
        </button>
      </form>

      <div className="mt-8 overflow-x-auto rounded-xl border border-rule bg-paper-raised">
        <table className="w-full min-w-[36rem] border-collapse text-left font-sans text-sm">
          <thead>
            <tr className="border-b border-rule">
              <th scope="col" className="sticky left-0 z-[1] bg-paper-raised px-4 py-3 font-semibold text-muted">
                Attribute
              </th>
              <th scope="col" className="px-4 py-3 font-serif text-lg text-ink">
                <Link href={`/compounds/${compoundA.slug}`} className="underline decoration-rule underline-offset-2 hover:text-nitrogen">
                  {compoundA.name}
                </Link>
              </th>
              <th scope="col" className="px-4 py-3 font-serif text-lg text-ink">
                <Link href={`/compounds/${compoundB.slug}`} className="underline decoration-rule underline-offset-2 hover:text-nitrogen">
                  {compoundB.name}
                </Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-rule last:border-b-0">
                <th scope="row" className="sticky left-0 z-[1] bg-paper-raised px-4 py-3 text-left font-medium whitespace-nowrap text-muted">
                  {row.label}
                </th>
                <td className="px-4 py-3 text-ink">{row.a}</td>
                <td className="px-4 py-3 text-ink">{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {insulinSource && lisproSource && <InsulinLesson humanSource={insulinSource} lisproSource={lisproSource} />}

      <section aria-labelledby="structural-comparison" className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
        <h2 id="structural-comparison" className="font-serif text-2xl text-ink">
          Structural and evidence divergence
        </h2>
        <p>{evidenceSummary}</p>
        <dl className="grid gap-x-4 gap-y-2 font-sans text-sm sm:grid-cols-[auto_1fr]">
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
          <dd>{compoundA.name}: {placeholders(claimsA)} · {compoundB.name}: {placeholders(claimsB)} (excluded from source divergence)</dd>
        </dl>
      </section>

      {molA.chains.length > 0 && molB.chains.length > 0 ? (
        <AlignmentViewer tracks={[{ name: compoundA.name, chains: molA.chains }, { name: compoundB.name, chains: molB.chains }]} />
      ) : (
        <p className="mt-8 font-sans text-sm text-muted">
          Residue alignment needs a cited standard-residue sequence on both records.
          {molA.chains.length === 0 && ` ${compoundA.name} has none.`}
          {molB.chains.length === 0 && ` ${compoundB.name} has none.`}
        </p>
      )}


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
