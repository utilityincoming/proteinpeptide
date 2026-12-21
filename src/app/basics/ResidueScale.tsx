import Link from "next/link";
import { MonographLink } from "@/components/MonographLink";
import { getCompound } from "@/lib/catalog";
import { molecularData } from "@/lib/molecular-data";

const examples = ["oxytocin", "exenatide", "insulin", "hgh"].flatMap(slug => {
  const record = getCompound(slug);
  if (!record) return [];
  const { count, weight, chains } = molecularData(record);
  return count ? [{ record, count, weight, lengths: chains.map(chain => chain.sequence.length) }] : [];
});

const ranges = [
  { label: "Up to 10", query: "maxResidues=10" },
  { label: "11–50", query: "minResidues=11&maxResidues=50" },
  { label: "51 or more", query: "minResidues=51" },
];

export function ResidueScale() {
  if (!examples.length) return null;
  const largest = Math.max(...examples.map(example => example.count));
  return (
    <figure className="mt-5 space-y-4 text-sm text-ink-soft">
      <figcaption className="font-semibold text-ink">Residue count and molar mass</figcaption>
      {examples.map(({ record, count, weight, lengths }) => (
        <div key={record.slug}>
          <div className="flex flex-col gap-y-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-3">
            <MonographLink slug={record.slug} showStatus
              fragment={["oxytocin", "insulin"].includes(record.slug) ? "#molecular-figure" : "#architecture"}>
              {record.slug === "insulin" ? "Human insulin" : record.name}
            </MonographLink>
            <span className="lining-nums tabular-nums">
              {count} residues{lengths.length > 1 && ` (${lengths.join(" + ")})`}
              {weight !== undefined && ` · ${weight.toLocaleString("en-US")} g/mol`}
            </span>
          </div>
          <div aria-hidden className="mt-1.5 h-2 rounded-full bg-rule">
            <div className="flex h-full gap-0.5 overflow-hidden rounded-full" style={{ width: `${100 * count / largest}%` }}>
              {(lengths.length ? lengths : [count]).map((length, index) => (
                <span key={index} className="bg-nitrogen even:bg-reference" style={{ flex: length }} />
              ))}
            </div>
          </div>
        </div>
      ))}
      <nav aria-label="Catalog by residue count" className="flex flex-wrap items-center gap-2 border-t border-rule pt-3">
        <span className="mr-1 w-full font-semibold text-ink sm:w-auto">Browse by residue count</span>
        {ranges.map(({ label, query }) => (
          <Link key={query} prefetch={false} href={`/?${query}#record`}
            className="inline-flex min-h-11 items-center rounded-lg border border-rule px-2 font-semibold sm:px-3 text-nitrogen hover:border-nitrogen hover:bg-nitrogen-wash">
            {label}<span className="sr-only"> residues in the catalog</span>
          </Link>
        ))}
      </nav>
    </figure>
  );
}
