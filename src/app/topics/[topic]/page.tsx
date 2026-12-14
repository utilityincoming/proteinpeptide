import Link from "next/link";
import { notFound } from "next/navigation";
import { PairSummary } from "@/components/FeaturedComparisons";
import { guides } from "@/lib/guides";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ topic: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ topic: slug }));
}

async function load({ params }: Props) {
  const { topic } = await params;
  return guides.find(g => g.slug === topic) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const guide = await load(props);
  return {
    title: guide.title + " | Evidence comparison",
    description: guide.description,
    alternates: { canonical: guide.path },
  };
}

export default async function TopicPage(props: Props) {
  const guide = await load(props);
  const url = absoluteUrl(guide.path);
  const records = [...new Set(guide.comparisons.flatMap(({ first, second }) => [first, second]))];
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage", "@id": url, url,
        name: guide.title, description: guide.description,
        breadcrumb: { "@id": url + "#breadcrumb" },
        citation: guide.sources?.map(source => source.href),
        hasPart: guide.comparisons.map(({ key }) => ({ "@id": absoluteUrl("/compare/" + key) })),
        about: records.map(({ slug }) => ({ "@id": absoluteUrl("/compounds/" + slug + "#entity") })),
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
        itemListElement: [
          ["Home", absoluteUrl("/")], ["Compare compounds", absoluteUrl("/compare")], [guide.title, url],
        ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }} />
      <Link href="/compare" className="text-sm text-nitrogen underline">Compare compounds</Link>
      <h1 className="mt-3 font-serif text-4xl">{guide.sources ? guide.question : guide.title}</h1>
      <p className="mt-4 leading-relaxed text-ink-soft">{guide.description}</p>
      {!guide.sources && <h2 className="mt-8 font-serif text-2xl">{guide.question}</h2>}
      <p className="mt-2 leading-relaxed text-ink-soft">{guide.reading}</p>
      {guide.sources && (
        <section className="mt-5 border-l-2 border-rule pl-4">
          <h2 className="font-serif text-xl">Sources for this question</h2>
          <ul>{guide.sources.map(({ label, href }) => (
            <li key={href}><a href={href} className="inline-flex min-h-11 items-center text-sm text-nitrogen underline">{label}</a></li>
          ))}</ul>
        </section>
      )}
      <nav aria-label="Compound records" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {records.map(record => (
          <Link key={record.slug} href={`/compounds/${record.slug}`} className="text-nitrogen underline">
            {record.name}
          </Link>
        ))}
      </nav>
      {guide.comparisons.map(({ key, first, second }) => (
        <section key={key} className="mt-8 border-t border-rule pt-5">
          <Link href={`/compare/${key}`} className="text-nitrogen underline">
            {first.name} vs {second.name}
          </Link>
          <PairSummary first={first} second={second} />
        </section>
      ))}
      <p className="mt-10 text-sm">
        <Link className="text-nitrogen underline" href="/method">How evidence tiers and source dates work</Link>
      </p>
    </article>
  );
}
