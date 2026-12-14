import { contentDates } from "@/lib/content-dates";
import { absoluteUrl, type pageMetadata } from "@/lib/site";
import { tools } from "./ResearchTools";

export function ToolJsonLd({ metadata }: { metadata: ReturnType<typeof pageMetadata> }) {
  const { title: name, description, url: path } = metadata.openGraph;
  const url = absoluteUrl(path);
  const hub = absoluteUrl("/tools");
  const isHub = url === hub;
  const trail = [
    { name: "Home", item: absoluteUrl("/") },
    { name: "Research tools", item: hub },
    ...isHub ? [] : [{ name, item: url }],
  ];
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isHub || path === "/sources" ? "CollectionPage" : "WebPage",
        "@id": url, url, name, description, inLanguage: "en",
        dateModified: contentDates[path],
        publisher: { "@id": absoluteUrl("/#organization") },
        isPartOf: { "@id": isHub ? absoluteUrl("/#website") : hub },
        breadcrumb: { "@id": url + "#breadcrumb" },
        ...(isHub && {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: tools.length,
            itemListElement: tools.map((tool, index) => ({
              "@type": "ListItem", position: index + 1,
              name: tool.title, item: absoluteUrl(tool.path),
            })),
          },
        }),
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
        itemListElement: trail.map((item, index) => ({
          "@type": "ListItem", position: index + 1, ...item,
        })),
      },
    ],
  };
  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
