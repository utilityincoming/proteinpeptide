import { ClassIcon } from "@/components/ClassIcon";
import { contentDates } from "@/lib/content-dates";
import { GuideLinks } from "@/components/GuideLinks";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClassTable } from "@/components/ClassTable";
import { classPath, classRow, classTitles, hubs } from "@/lib/class-hubs";
import { indexableComparisonPairs } from "@/lib/compare-pairs";
import { absoluteUrl, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ classSlug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return hubs.map((h) => ({ classSlug: h.slug }));
}
async function load({ params }: Props) {
  const { classSlug } = await params;
  return hubs.find((h) => h.slug === classSlug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const h = await load(props);
  return pageMetadata(classTitles[h.meta.id], h.searchDescription, classPath(h.meta.id));
}
export default async function ClassPage(props: Props) {
  const h = await load(props);
  const url = absoluteUrl(classPath(h.meta.id));
  const rows = h.compounds.map(classRow);
  const pairs = indexableComparisonPairs().filter(
    (p) => p.first.molecularClass === h.meta.id,
  );
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: classTitles[h.meta.id],
        description: h.searchDescription,
        inLanguage: "en",
        dateModified: contentDates[classPath(h.meta.id)],
        publisher: { "@id": absoluteUrl("/#organization") },
        isPartOf: { "@id": absoluteUrl("/classes") },
        breadcrumb: { "@id": url + "#breadcrumb" },
        hasPart: rows
          .filter((r) => r.verified)
          .map((r) => ({ "@id": absoluteUrl("/compounds/" + r.slug) })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          ["Home", absoluteUrl("/")],
          ["Molecular classes", absoluteUrl("/classes")],
          [h.meta.label, url],
        ].map(([name, item], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item,
        })),
      },
    ],
  };
  return (
    <article className="mx-auto max-w-5xl px-5 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/classes" className="text-sm text-nitrogen underline">
        Molecular classes
      </Link>
      <ClassIcon class={h.meta.id} size={40} className="mt-5 text-reference" />
      <h1 className="mt-3 font-serif text-4xl">{classTitles[h.meta.id]}</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">
        {h.overview}
      </p>
      <GuideLinks category={h.meta.id} />
      {pairs.length > 1 && (
        <a href="#comparisons" className="mt-4 inline-flex min-h-11 items-center text-nitrogen underline">
          Browse {pairs.length} comparisons
        </a>
      )}
      <ClassTable rows={rows} />
      {pairs.length > 0 && (
        <section id="comparisons" className="mt-10 scroll-mt-28">
          <h2 className="font-serif text-2xl">Comparisons</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {pairs.map((p) => (
              <li key={p.slugs}>
                <Link
                  prefetch={false}
                  href={`/compare/${p.slugs}`}
                  className="text-nitrogen underline"
                >
                  {p.first.name} vs {p.second.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
