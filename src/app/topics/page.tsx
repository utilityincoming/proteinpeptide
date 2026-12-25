import Link from "next/link";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { guideGroups } from "@/lib/guides";
import { pageMetadata } from "@/lib/site";
import { GuideDirectory } from "./GuideDirectory";

export const metadata = pageMetadata(
  "Evidence guides for proteins and peptides",
  "Browse research questions by topic or compound. Compare study populations, endpoints and molecular features, then follow each claim to its source.",
  "/topics",
);

export default function TopicsPage() {
  const groups = guideGroups();

  return (
    <article className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-12">
      <EditorialJsonLd metadata={metadata} type="CollectionPage"
        parts={groups.flatMap(group => group.entries.map(entry => entry.path))} />
      <h1 className="font-serif text-4xl text-ink">Evidence guides</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
        Each guide starts with a research question. Follow the comparisons to the studies and reference records behind each claim. See also{" "}
        <Link href="/null-results" className="text-nitrogen underline underline-offset-4">evidence conflicts and null results</Link>.
      </p>
      <GuideDirectory groups={groups} />
    </article>
  );
}
