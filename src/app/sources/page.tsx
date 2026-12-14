import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { compounds } from "@/lib/catalog";
import { citedClaims, TIER_META } from "@/lib/compound";
import { provenance } from "@/lib/provenance";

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
      const { id, title } = provenance(claim);
      const group = groups.get(id) ?? { title, uses: [] };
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
      <h1 className="font-serif text-4xl">Citation sources</h1>
      {[...groups]
        .sort((a, b) => a[1].title.localeCompare(b[1].title, "en"))
        .map(([id, g]) => (
          <section
            key={id}
            id={id}
            className="mt-6 scroll-mt-28 border-t border-rule pt-4"
          >
            <h2 className="font-serif text-xl">{g.title}</h2>
            <ul>
              {g.uses.map((u) => (
                <li key={u.slug + u.id}>
                  <Link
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
