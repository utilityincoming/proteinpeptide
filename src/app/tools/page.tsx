import { ToolJsonLd } from "@/components/ToolJsonLd";
import Link from "next/link";
import { tools } from "@/components/ResearchTools";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Protein and peptide research tools",
  "Explore compound records, compare sequences, review clinical evidence and U.S. regulatory citations, or trace a finding to its source.",
  "/tools",
);

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <Link href="/#record" className="text-sm text-nitrogen underline">Compound catalog</Link>
      <ToolJsonLd metadata={metadata} />
      <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Research tools</h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Choose a tool to explore proteins and peptides, or open an example with the records already selected.
      </p>
      <ul className="my-7 grid gap-4 sm:grid-cols-2">
        {tools.map(tool => (
          <li key={tool.path} className="flex flex-col rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
            <h2 className="font-serif text-2xl text-ink">
              <Link prefetch={false} href={tool.path} className="flex min-h-11 items-center justify-between gap-3 hover:underline">
                {tool.title}<span className="text-nitrogen" aria-hidden="true">→</span>
              </Link>
            </h2>
            <p className="mb-4 mt-1 flex-1 text-ink-soft">{tool.description}</p>
            <Link prefetch={false} href={tool.href} className="border-t border-rule pt-3 text-sm font-semibold text-nitrogen underline underline-offset-4">
              {tool.example}
            </Link>
          </li>
        ))}
      </ul>
      <section className="mb-6 border-y border-rule py-4">
        <h2 className="font-serif text-2xl">Molecular architecture atlas</h2>
        <p className="mt-1 text-ink-soft">Browse cited backbone diagrams and structural features across molecular families.</p>
        <Link href="/molecular-atlas" prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline underline-offset-4">Open the atlas →</Link>
        <Link href="/molecular-atlas#knowledge-graph" prefetch={false} className="ml-4 inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">Scientific knowledge graph</Link>
        <Link href="/molecular-atlas#shared-motifs" prefetch={false} className="ml-4 inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">Shared residue motif explorer</Link>
        <Link href="/molecular-atlas#molecular-chemistry" prefetch={false} className="ml-4 inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">Molecular chemistry explorer</Link>
        <Link href="/molecular-atlas#molecular-forms" prefetch={false} className="ml-4 inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">Molecular form explorer</Link>
      </section>
      <section className="mb-6 border-b border-rule pb-4">
        <h2 className="font-serif text-2xl">Catalog evidence coverage</h2>
        <p className="mt-1 text-ink-soft">Explore filed citations, recorded passage checks and backbone provenance by molecular class.</p>
        <Link href="/method#evidence-coverage" prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline underline-offset-4">Explore evidence coverage →</Link>
      </section>
      <p>New to the catalog? <Link className="text-nitrogen underline" href="/method#evidence-tiers">Learn how to read evidence tiers</Link>.</p>
    </div>
  );
}
