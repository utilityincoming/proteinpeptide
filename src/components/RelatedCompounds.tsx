import { featuredPairs } from "@/lib/featured-pairs";
import Link from "next/link";
import { CompareButton } from "./ComparisonState";
import { KindMark } from "@/components/HomeFigures";
import { compoundsInClass, compoundStatus } from "@/lib/catalog";
import { relatedCompounds } from "@/lib/related-compounds";
import { CLASS_META, MARKET_META, TIER_META, tiersPresent, type Compound } from "@/lib/compound";
import { comparisonPair, isIndexablePair } from "@/lib/compare-pairs";

function comparisonPath(a: Compound, b: Compound) {
  return `/compare/${comparisonPair(a, b).slugs}`;
}

export function RelatedCompounds({ compound }: { compound: Compound }) {
  const related = relatedCompounds(compound);
  const questions = related.map(entry => comparisonPair(compound, entry))
    .filter(pair => pair.tier === "core").slice(0, 2);
  const shown = new Set(related.map(entry => entry.slug));
  const additional = compoundsInClass(compound.molecularClass)
    .filter(entry => !shown.has(entry.slug) && isIndexablePair(compound, entry))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
  const classLabel = CLASS_META[compound.molecularClass].label;

  return (
    <section id="related" aria-labelledby="related-title" className="mt-14 scroll-mt-36 max-sm:[html:not(:has(:target))_&]:[content-visibility:auto] max-sm:[contain-intrinsic-height:auto_920px] border-t border-rule pt-8">
      <h2 id="related-title" className="font-serif text-2xl text-ink">
        Related compounds
      </h2>
      <p className="mt-1 text-sm text-muted">
        Other entries filed under {classLabel.toLowerCase()} and nearby in the catalog.
      </p>
      {compound.molecularClass === "melanocortin" && (
        <a className="mt-3 inline-block text-nitrogen underline" href="https://melanocortin.com/system">
          The melanocortin system · Melanocortin Science
        </a>
      )}
      {questions.length > 0 && (
        <nav aria-label="Related comparisons" className="mt-4 rounded-xl border border-rule bg-paper p-4">
          <h3 className="font-semibold">Related comparisons</h3>
          <ul className="divide-y divide-rule">
            {questions.map(({ slugs, first, second }) => (
              <li key={slugs}>
                <Link href={`/compare/${slugs}`} prefetch={false} className="block py-3 text-nitrogen hover:underline">
                  <span className="block text-sm text-muted">{first.name} vs {second.name}</span>
                  {featuredPairs[slugs].question}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {related.length === 0 ? (
        <p className="mt-4 text-sm text-muted">No nearby record is filed for this entry.</p>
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
                <span className="col-start-2 text-xs tracking-[0.12em] text-ink-soft uppercase sm:col-start-auto sm:text-right">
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
      <Link prefetch={false}
        href="/#record"
        className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-nitrogen underline underline-offset-4"
      >
        Browse the full catalog
      </Link>
    </section>
  );
}
