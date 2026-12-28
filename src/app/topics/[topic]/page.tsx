import { EvidenceChangelog } from "@/components/EvidenceChangelog";
import { contentDates } from "@/lib/content-dates";
import { guideChangelog } from "@/lib/methodology";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PairSummary } from "@/components/FeaturedComparisons";
import { guideCharts } from "@/lib/guide-charts";
import { studiesForGuide } from "@/lib/research-discovery";
import { guides, relatedGuides } from "@/lib/guides";
import { absoluteUrl, pageMetadata } from "@/lib/site";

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
  return pageMetadata(guide.title, guide.searchDescription ?? guide.description, guide.path);
}

export default async function TopicPage(props: Props) {
  const guide = await load(props);
  const url = absoluteUrl(guide.path);
  const charts = guideCharts.filter(link => link.guide.slug === guide.slug);
  const { records, examples } = guide;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage", "@id": url, url,
        name: guide.title, description: guide.searchDescription ?? guide.description,
        inLanguage: "en",
        dateModified: contentDates[guide.path],
        publisher: { "@id": absoluteUrl("/#organization") },
        isPartOf: { "@id": absoluteUrl("/#website") },
        breadcrumb: { "@id": url + "#breadcrumb" },
        citation: guide.sources?.map(source => source.href),
        hasPart: guide.comparisons.map(({ key }) => ({ "@id": absoluteUrl("/compare/" + key) })),
        about: records.map(({ slug }) => ({ "@id": absoluteUrl("/compounds/" + slug + "#entity") })),
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
        itemListElement: [
          ["Home", absoluteUrl("/")], ["Evidence guides", absoluteUrl("/topics")], [guide.title, url],
        ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }} />
      <div className="flex flex-wrap gap-x-5 text-sm text-nitrogen underline-offset-4">
        <Link href="/topics" className="inline-flex min-h-11 items-center underline">All evidence guides</Link>
        <Link href="/compare" className="inline-flex min-h-11 items-center underline">Compare compounds</Link>
      </div>
      <h1 className="mt-3 font-serif text-4xl">{guide.sources ? guide.question : guide.title}</h1>
      <p className="mt-4 leading-relaxed text-ink-soft">{guide.description}</p>
      {!guide.sources && <h2 className="mt-8 font-serif text-2xl">{guide.question}</h2>}
      <p className="mt-2 leading-relaxed text-ink-soft">{guide.reading}</p>
      {guide.more && (
        <Link href={guide.more.href} className="mt-2 inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">{guide.more.label}</Link>
      )}
      {examples.map(example => (
        <section key={example.href} className="mt-8">
          <h2 className="font-serif text-2xl">{example.title}</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">{example.text}</p>
          <Link href={example.href} prefetch={false} className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">
            Read this claim on the {example.record.name} record
          </Link>
        </section>
      ))}
      {guide.checks && (
        <section className="mt-8">
          <h2 className="font-serif text-2xl">What to check in a paper</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft">
            {guide.checks.map(check => <li key={check}>{check}</li>)}
          </ul>
        </section>
      )}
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
          <Link key={record.slug} href={`/compounds/${record.slug}`} className="inline-flex min-h-11 items-center text-nitrogen underline">
            {record.name}
          </Link>
        ))}
      </nav>
      {charts.some(({ chart, href }) => href !== chart.path) && (
        <nav aria-label="Study charts" className="flex flex-wrap gap-x-4 text-sm">
          {charts.filter(({ chart, href }) => href !== chart.path).map(({ record, chart, href }) => (
            <Link key={chart.slug} href={href} data-research-link="guide_chart" prefetch={false}
              className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">
              {chart.trial} chart ({record.name})
            </Link>
          ))}
        </nav>
      )}
      {charts.length > 0 && (
        <nav aria-label="Clinical trial records" className="mt-4 border-t border-rule pt-4">
          <h2 className="font-serif text-2xl">Clinical trial records</h2>
          <ul className="mt-2 space-y-2">
            {studiesForGuide(guide).map(chart => (
              <li key={chart.slug}>
                <Link href={chart.path} data-research-link="guide_trial" prefetch={false} className="text-nitrogen underline underline-offset-4">{chart.trial} · {chart.title}</Link>
                <p className="text-sm text-ink-soft">{chart.study.population}</p>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {guide.comparisons.map(({ key, first, second }) => (
        <section key={key} className="mt-8 border-t border-rule pt-5">
          <Link href={`/compare/${key}`} data-research-link="guide_comparison" className="text-nitrogen underline">
            {first.name} vs {second.name}
          </Link>
          <PairSummary first={first} second={second} />
        </section>
      ))}
      <nav aria-labelledby="related-guides" className="mt-10 border-t border-rule pt-5">
        <h2 id="related-guides" className="font-serif text-2xl">Related guides</h2>
        <ul className="mt-3 space-y-3">
          {relatedGuides(guide.slug).map(({ path, title, question }) => (
            <li key={path}>
              <Link href={path} className="text-nitrogen underline">{title}</Link>
              <p className="text-sm leading-relaxed text-ink-soft">{question}</p>
            </li>
          ))}
        </ul>
      </nav>
      <EvidenceChangelog entries={guideChangelog(guide)} />
      <p className="mt-10 text-sm">
        <Link className="text-nitrogen underline" href="/method">How evidence tiers and source dates work</Link>
      </p>
    </article>
  );
}
