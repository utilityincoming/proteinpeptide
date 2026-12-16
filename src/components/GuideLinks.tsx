import Link from "next/link";
import { guideAreas, guides } from "@/lib/guides";

export function GuideLinks({ slug, category, pair }: { slug?: string; category?: string; pair?: string }) {
  const matches = guides.filter(g => g.comparisons.some(({ first, second, key }) =>
    (!slug || first.slug === slug || second.slug === slug) &&
    (!category || first.molecularClass === category) &&
    (!pair || key === pair)
  ));
  if (pair && !matches.length) {
    const slugs = pair.split("-vs-");
    const related = guides.find(g => g.comparisons.some(({ first, second }) =>
      slugs.includes(first.slug) || slugs.includes(second.slug)
    )) ?? guides.find(g => g.slug === "reading-registry-records");
    if (related) matches.push(related);
  }
  if (!matches.length) return null;
  return (
    <nav aria-label="Evidence guides" className="my-6 border-t border-rule pt-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 className="font-serif text-2xl">Evidence guides</h2>
        <Link prefetch={false} href="/topics" className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">
          Browse all guides
        </Link>
      </div>
      {slug || category || pair ? (
        <ul className="mt-2 space-y-2 text-sm">
          {matches.map(g => (
            <li key={g.slug}>
              <Link prefetch={false} href={g.path} className="text-nitrogen underline">{g.title}</Link>
              <span className="text-muted"> · {g.question}</span>
            </li>
          ))}
        </ul>
      ) : <ComparisonGuides />}
    </nav>
  );
}

const featured = new Set(["insulin-trial-endpoints", "metabolic-trial-design", "fragment-vs-analog"]);

function ComparisonGuides() {
  const preview = guides.filter(guide => featured.has(guide.slug));
  const remaining = guides.filter(guide => !featured.has(guide.slug));

  return (
    <>
      <ul className="mt-2 grid gap-x-6 md:grid-cols-3">
        {preview.map(guide => (
          <li key={guide.slug}>
            <Link href={guide.path} prefetch={false} className="group block min-h-11 py-3">
              <span className="block font-semibold text-nitrogen underline-offset-4 group-hover:underline">{guide.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{guide.question}</span>
            </Link>
          </li>
        ))}
      </ul>
      {remaining.length > 0 && (
        <details className="mt-2 border-y border-rule">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-nitrogen">
            More evidence guides ({remaining.length})
          </summary>
          {guideAreas.map(area => {
            const entries = remaining.filter(guide => guide.area === area);
            if (!entries.length) return null;
            return (
              <section key={area} className="border-t border-rule py-4">
                <h3 className="font-serif text-xl">{area}</h3>
                <ul className="mt-2 grid gap-x-6 md:grid-cols-2">
                  {entries.map(guide => (
                    <li key={guide.slug}>
                      <Link href={guide.path} prefetch={false} className="block min-h-11 py-2 text-sm">
                        <span className="text-nitrogen underline underline-offset-4">{guide.title}</span>
                        <span className="text-muted"> · {guide.question}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </details>
      )}
    </>
  );
}
