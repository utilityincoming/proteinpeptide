import { comparisonFinding } from "@/lib/comparison-evidence";
import Link from "next/link";
import { getCompound } from "@/lib/catalog";
import type { Compound, MolecularClass } from "@/lib/compound";
import { featuredPairs } from "@/lib/featured-pairs";
import { evidenceDate } from "@/lib/evidence-copy";
import { TierBadge } from "./TierBadge";

export function FeaturedComparisons({ category }: { category?: MolecularClass }) {
  // The full directory follows on /compare. Show one example per class above it.
  const shown = new Set<MolecularClass>();
  const pairs = Object.keys(featuredPairs).flatMap(pair => {
    const [a, b] = pair.split("-vs-").map(getCompound);
    if (!a || !b || (category && category !== a.molecularClass)) return [];
    if (!category) {
      if (shown.has(a.molecularClass)) return [];
      shown.add(a.molecularClass);
    }
    return [{ pair, a, b }];
  });
  if (!pairs.length) return null;
  return (
    <section className="mt-8 border-t border-rule pt-5">
      <h2 className="font-serif text-2xl">Selected comparisons</h2>
      <ul className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {pairs.map(({ pair, a, b }) => (
          <li key={pair} className="font-sans text-sm">
            <Link className="text-nitrogen underline" href={`/compare/${pair}`} prefetch={false}>
              {a.name} vs {b.name}
            </Link>
            {category && (
              <p className="mt-1 text-muted">
                Records · <Link className="underline" href={`/compounds/${a.slug}`}>{a.name}</Link>
                {" · "}<Link className="underline" href={`/compounds/${b.slug}`}>{b.name}</Link>
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PairSummary({ first, second }: { first: Compound; second: Compound }) {
  const pair = featuredPairs[`${first.slug}-vs-${second.slug}`];
  if (!pair) {
    const findings = [first, second].map(record => ({ record, finding: comparisonFinding(record) }));
    if (findings.some(({ finding }) => !finding)) return null;
    return (
      <section className="mt-6 border-l-2 border-reference pl-4">
        <h2 className="font-serif text-2xl">What each source covers</h2>
        <p className="mt-1 text-sm text-muted">These entries summarize separate sources. They cannot establish a head-to-head result.</p>
        {findings.map(({ record, finding }) => {
          if (!finding) return null;
          const { claim, topic, identity } = finding;
          return (
            <div key={record.slug} className="mt-4">
              <h3 className="font-semibold">{record.name} · {topic}</h3>
              <p className="mt-1 leading-relaxed text-ink-soft">{claim.summary ?? claim.text}</p>
              {claim.limitation && <p className="mt-1 text-sm text-muted">{claim.limitation}</p>}
              <p className="mt-2 font-sans text-sm text-muted">
                <TierBadge tier={claim.tier} />{" "}
                <Link className="text-nitrogen underline" href={`/compounds/${record.slug}#claim-${claim.id}`}>
                  {claim.source}
                </Link>{" "}{evidenceDate(claim)}
              </p>
              {identity && (
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  <Link className="text-nitrogen underline" href={`/compounds/${record.slug}#claim-${identity.id}`}>
                    {record.name} identity
                  </Link>
                  {" · "}{identity.summary ?? identity.text}
                </p>
              )}
            </div>
          );
        })}
      </section>
    );
  }
  return (
    <section className="mt-6 border-l-2 border-reference pl-4">
      <h2 className="font-serif text-2xl">{pair.question}</h2>
      <p className="mt-2 leading-relaxed text-ink-soft">{pair.answer}</p>
      <ul className="mt-3 space-y-2 font-sans text-sm text-muted">
        {[first, second].map((record, index) => {
          const claim = record.claims.find(c => c.id === pair.citations[index] && !c.placeholder);
          if (!claim) throw new Error(`Missing comparison citation for ${record.slug}`);
          return (
            <li key={record.slug}>
              <TierBadge tier={claim.tier} />{" "}
              <Link className="text-nitrogen underline" href={`/compounds/${record.slug}#claim-${claim.id}`}>
                {record.name} · {claim.source.replace(/\. Registry lookup\.$/, "")}
              </Link>{" "}{evidenceDate(claim)}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
