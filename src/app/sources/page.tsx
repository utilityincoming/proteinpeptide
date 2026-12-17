import { Cited } from "@/components/Cited";
import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ToolNav } from "@/components/ResearchTools";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { compounds } from "@/lib/catalog";
import { citedClaims, TIER_META } from "@/lib/compound";
import { provenance } from "@/lib/provenance";

import identifiers from "@/lib/pubmed-dois.json";

const dois: Record<string, string | null> = identifiers;

export const metadata = pageMetadata(
  "Citation sources",
  "Find the sources cited in the catalog and follow each citation to the compound records it supports.",
  "/sources",
);
export default function Sources() {
  const groups = new Map<
    string,
    {
      title: string;
      href?: string;
      doi?: string | null;
      uses: {
        slug: string;
        name: string;
        id: string;
        tier: string;
        text: string;
      }[];
    }
  >();
  for (const compound of compounds) {
    for (const claim of citedClaims(compound).filter((c) => !c.placeholder)) {
      const { id, title, href } = provenance(claim);
      const pmid = href?.match(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/)?.[1];
      const group = groups.get(id) ?? { title, href, doi: pmid && dois[pmid], uses: [] };
      group.uses.push({
        slug: compound.slug,
        name: compound.name,
        id: claim.id,
        tier: TIER_META[claim.tier].short,
        text: claim.summary ?? claim.text,
      });
      groups.set(id, group);
    }
  }
  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <ToolNav current="/sources" />
      <ToolJsonLd metadata={metadata} />
      <h1 className="font-serif text-4xl">Citation sources</h1>
      {[...groups]
        .sort((a, b) => a[1].title.localeCompare(b[1].title, "en"))
        .map(([id, g]) => (
          <section
            key={id}
            id={id}
            className="mt-6 scroll-mt-28 border-t border-rule pt-4"
          >
            <h2 className="font-serif text-xl"><Cited>{g.title}</Cited></h2>
            <div className="my-2 flex flex-wrap gap-x-4 text-sm text-nitrogen underline">
              {g.href && <a href={g.href}>Open source</a>}
              {g.doi && <a className="break-all" href={`https://doi.org/${g.doi}`}>DOI {g.doi}</a>}
            </div>
            <ul>
              {g.uses.map((u) => (
                <li key={u.slug + u.id}>
                  <Link
                    prefetch={false}
                    href={`/compounds/${u.slug}#claim-${u.id}`}
                    className="text-nitrogen underline"
                  >
                    {u.name} · {u.tier}
                  </Link>{" "}
                  · {u.text}
                </li>
              ))}
            </ul>
          </section>
        ))}
    </article>
  );
}
