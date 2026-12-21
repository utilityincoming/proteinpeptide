import type { itemList } from "@/lib/item-list";
import { contentDates } from "@/lib/content-dates";
import { absoluteUrl, type pageMetadata } from "@/lib/site";

type Props = {
  metadata: ReturnType<typeof pageMetadata>;
  parent?: { name: string; path: string };
} & (
  | {
      type: "FAQPage";
      entries: readonly { question: string; answer: string }[];
      terms?: { name: string; section: string }[];
    }
  | { type: "CollectionPage"; parts?: string[]; list?: ReturnType<typeof itemList> }
  | { type: "WebPage" }
  | { type: "Article"; citation: string }
);

export function EditorialJsonLd(props: Props) {
  const { title: name, description, url: path } = props.metadata.openGraph;
  const url = absoluteUrl(path);
  const breadcrumb = path === "/" ? null : {
    "@type": "BreadcrumbList",
    "@id": url + "#breadcrumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      ...(props.parent ? [{ "@type": "ListItem", position: 2, name: props.parent.name, item: absoluteUrl(props.parent.path) }] : []),
      { "@type": "ListItem", position: props.parent ? 3 : 2, name, item: url },
    ],
  };
  const termSet = props.type === "FAQPage" && props.terms?.length ? {
    "@type": "DefinedTermSet",
    "@id": url + "#terms",
    name,
    url,
    hasDefinedTerm: props.terms.map(({ name, section }) => ({
      "@type": "DefinedTerm", name, url: url + "#" + section,
    })),
  } : null;
  const page = {
    "@type": props.type,
    "@id": url, url, name, description, inLanguage: "en",
    ...(props.type === "Article" && { headline: name, citation: props.citation }),
    dateModified: contentDates[path],
    ...(termSet && { about: { "@id": termSet["@id"] } }),
    publisher: { "@id": absoluteUrl("/#organization") },
    isPartOf: { "@id": absoluteUrl("/#website") },
    ...(breadcrumb && { breadcrumb: { "@id": breadcrumb["@id"] } }),
    ...(props.type === "CollectionPage" && { mainEntity: props.list }),
    ...(props.type === "CollectionPage" && props.parts && {
      hasPart: props.parts.map(part => ({ "@id": absoluteUrl(part) })),
    }),
    ...(props.type === "FAQPage" && {
      mainEntity: props.entries.map(({ question, answer }) => ({
        "@type": "Question", name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    }),
  };
  const graph = { "@context": "https://schema.org", "@graph": [page, breadcrumb, termSet].filter(Boolean) };
  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
