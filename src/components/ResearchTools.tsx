import Link from "next/link";

export const tools = [
  {
    path: "/explore", short: "Explore", title: "Compound explorer",
    description: "Filter the catalog by molecular class, evidence tier, sequence coverage or mass. Export matching records as a CSV file.",
    example: "Find records with sequences", href: "/explore?sequence=1",
  },
  {
    path: "/compare", short: "Compare", title: "Compare compounds",
    description: "Read up to four records side by side. Compare molecular data and follow the citations behind each finding.",
    example: "Compare ferritin heavy and light chains", href: "/compare/ferritin-heavy-vs-ferritin-light",
  },
  {
    path: "/molecular-reference", short: "Molecules", title: "Molecular reference",
    description: "Look up a cited molar mass, convert units or select a residue to see its position within a chain.",
    example: "Inspect insulin chains A and B", href: "/molecular-reference?compound=insulin",
  },
  {
    path: "/trials", short: "Trials", title: "Trial Explorer",
    description: "Find published trial results by study phase, registry status, endpoint and publication year.",
    example: "Read the STEP 1 trial", href: "/trials/step-1",
  },
  {
    path: "/clinical-research", short: "Clinical", title: "Clinical research",
    description: "Search human studies and regulatory clinical records by author, finding or PubMed identifier. Narrow results by year and source.",
    example: "See two claims from one paper", href: "/clinical-research?q=34170647",
  },
  {
    path: "/regulatory", short: "U.S. status", title: "U.S. regulatory status",
    description: "Check which records link to FDA or DailyMed documents. Filter catalog labels and citation sources separately.",
    example: "Find records citing FDA documents", href: "/regulatory?source=FDA",
  },
  {
    path: "/sources", short: "Sources", title: "Citation sources",
    description: "Start with a publication or reference document and see which claims cite it across the catalog.",
    example: "Trace a semaglutide study", href: "/sources#source-https://pubmed.ncbi.nlm.nih.gov/33567185/",
  },
] as const;

export function ToolNav({ current }: { current: typeof tools[number]["path"] }) {
  return (
    <nav aria-label="Research tools" className="mb-4 flex flex-wrap items-center gap-x-4 border-b border-rule text-sm text-nitrogen">
      <Link className="inline-flex min-h-11 items-center font-semibold underline" prefetch={false} href="/tools">All tools</Link>
      {tools.map(tool => tool.path === current
        ? <span key={tool.path} aria-current="page" className="font-semibold text-ink">{tool.short}</span>
        : <Link key={tool.path} className="inline-flex min-h-11 items-center hover:underline" prefetch={false} href={tool.path}>{tool.short}</Link>
      )}
    </nav>
  );
}
