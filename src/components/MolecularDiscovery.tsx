import Link from "next/link";
import { compounds } from "@/lib/catalog";
import { atlasComparisonPairs } from "@/lib/comparison-architecture";
import { knowledgeGraph } from "@/lib/knowledge-graph";
import { molecularAtlas } from "@/lib/molecular-atlas";

// Resolve counts at build time. No graph data or explorer code travels with these links.
const destinations = [
  {
    title: "Molecular atlas",
    href: "/molecular-atlas",
    description: `Inspect the chains and annotated features of ${molecularAtlas().length} compounds.`,
    icon: <g>
      <path d="M4 23H52" />
      <path d="M12 23C12 1 44 1 44 23" className="stroke-reference" />
      {[4, 20, 28, 36, 52].map(x => <circle key={x} cx={x} cy="23" r="2" fill="currentColor" />)}
      <g className="fill-paper-raised stroke-reference">
        <circle cx="12" cy="23" r="3.5" /><circle cx="44" cy="23" r="3.5" />
      </g>
    </g>,
  },
  {
    title: "Compare structures",
    href: "/molecular-atlas#atlas-comparisons",
    description: `View ${atlasComparisonPairs().length} pairs of molecular backbones side by side.`,
    icon: <g>
      <path d="M4 9H52M4 25H52" />
      {[4, 16, 40, 52].map(x => <g key={x}>
        <path d={`M${x} 14v6`} className="stroke-muted" strokeDasharray="1 4" />
        <circle cx={x} cy="9" r="2" fill="currentColor" />
        <circle cx={x} cy="25" r="2" fill="currentColor" />
      </g>)}
      <circle cx="28" cy="9" r="3.5" className="fill-paper-raised" />
      <path d="M28 20L33 25L28 30L23 25Z" className="stroke-reference fill-reference" />
    </g>,
  },
  {
    title: "Knowledge graph",
    href: "/molecular-atlas#knowledge-graph",
    description: `Follow ${knowledgeGraph(compounds).summary.edgeCount} links between compounds, classes and sources.`,
    icon: <g>
      <path d="M5 24L15 6L29 18L5 24M29 18L44 5L51 24L29 18L22 30" />
      <g className="fill-paper-raised">
        {[[5,24],[15,6],[22,30],[44,5],[51,24]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="3" />)}
      </g>
      <circle cx="29" cy="18" r="5" className="fill-reference stroke-reference" />
    </g>,
  },
] as const;

export function MolecularDiscovery() {
  return (
    <nav aria-label="Molecular research" className="grid divide-y divide-rule border-b border-rule md:grid-cols-3 md:divide-x md:divide-y-0 md:py-6">
      {destinations.map(({ title, href, description, icon }) => (
        <Link key={href} href={href} prefetch={false}
          className="group grid min-w-0 grid-cols-[auto_1fr_auto] items-center gap-x-4 py-4 md:grid-cols-[1fr_auto] md:gap-x-1 md:gap-y-2 md:px-5 md:py-1 md:first:pl-0 md:last:pr-0 lg:px-8">
          <svg aria-hidden="true" viewBox="0 0 56 34" fill="none" stroke="currentColor"
            strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
            className="w-10 text-nitrogen sm:w-14">
            {icon}
          </svg>
          <span className="min-w-0 md:col-span-2 md:row-start-2">
            <span className="block font-serif text-xl leading-tight tracking-tight text-ink group-hover:text-nitrogen group-hover:underline group-hover:underline-offset-4 lg:text-2xl">{title}</span>
            <span className="mt-1 block text-sm leading-snug text-ink-soft lg:text-base">{description}</span>
          </span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
            className="size-5 text-nitrogen motion-safe:transition-transform motion-safe:group-hover:translate-x-1 md:col-start-2 md:row-start-1">
            <path d="M3 12h17m-7-7 7 7-7 7" />
          </svg>
        </Link>
      ))}
    </nav>
  );
}
