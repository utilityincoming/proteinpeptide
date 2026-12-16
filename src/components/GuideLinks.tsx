import Link from "next/link";
import { guides } from "@/lib/guides";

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
      <ul className="mt-2 space-y-2 text-sm">
        {matches.map(g => (
          <li key={g.slug}>
            <Link prefetch={false} href={g.path} className="text-nitrogen underline">{g.title}</Link>
            <span className="text-muted"> · {g.question}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
