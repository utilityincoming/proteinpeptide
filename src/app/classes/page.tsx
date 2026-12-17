import { ClassIcon } from "@/components/ClassIcon";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { classPath, hubs } from "@/lib/class-hubs";

export const metadata = pageMetadata(
  "Molecular classes",
  "Browse molecular classes and see which proteins and peptides belong to each group.",
  "/classes",
);
export default function Classes() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-12">
      <EditorialJsonLd metadata={metadata} type="CollectionPage" parts={hubs.map(h => classPath(h.meta.id))} />
      <h1 className="font-serif text-4xl">Molecular classes</h1>
      <ul className="mt-6">
        {hubs.map(({ meta, compounds }) => (
          <li className="border-b border-rule py-4" key={meta.id}>
            <Link
              prefetch={false}
              href={classPath(meta.id)}
              className="font-serif text-2xl text-nitrogen underline"
            >
              <ClassIcon class={meta.id} size={16} className="mr-2 inline-block align-middle text-reference" />
              {meta.label}
            </Link>{" "}
            · {compounds.length} records
            <p className="mt-2 text-muted">{meta.description}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
