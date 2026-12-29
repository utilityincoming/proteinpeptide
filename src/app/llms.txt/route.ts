import { guides } from "@/lib/guides";
import { compounds } from "@/lib/catalog";
import { absoluteUrl, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    "# proteinpeptide.com",
    "",
    "> Open reference for peptides and the bioactive proteins alongside them — HGH, insulin, growth factors, interferons, follistatin. Evidence-tiered, citation-grade.",
    "",
    `Canonical URL: ${SITE_URL}`,
    "",
    "## Reference Pages",
    `- [Catalog Home](${absoluteUrl("/")}): Browse peptides and bioactive proteins by family and evidence tier`,
    `- [Research tools](${absoluteUrl("/tools")}): Browse research tools and open examples`,
    `- [Compound explorer](${absoluteUrl("/explore")}): Filter and compare records by evidence and molecular data`,
    `- [Molecular reference](${absoluteUrl("/molecular-reference")}): Look up cited molar masses and inspect sequence positions`,
    `- [Scientific knowledge graph JSON](${absoluteUrl("/molecular-graph.json")}): Versioned catalog identities, explicitly filed structural relationships and checked reference claims`,
    `- [Molecular chemistry inventory JSON](${absoluteUrl("/molecular-chemistry.json")}): Source-linked filed covalent features, terminal notation and nonstandard backbone tokens; not a complete chemical structure`,
    `- [Molecular form inventory JSON](${absoluteUrl("/molecular-forms.json")}): Checked backbone basis, precursor scope, separately cited mass and explicit molecular relationships`,
    `- [Molecular architecture atlas](${absoluteUrl("/molecular-atlas")}): Browse source-linked backbone diagrams and structural features`,
    `- [U.S. regulatory status explorer](${absoluteUrl("/regulatory")}): Browse catalog labels and linked FDA and DailyMed citations`,
    `- [Clinical research directory](${absoluteUrl("/clinical-research")}): Search cited clinical claims by compound, source and year`,
    `- [Evidence guides](${absoluteUrl("/topics")}): Search by research area, question or compound`,
    `- [Evidence conflicts and null results](${absoluteUrl("/null-results")}): Trials that found no significant difference or that disagree`,
    `- [Method](${absoluteUrl("/method")}): Evidence tiers, primary-source criteria, and review methodology`,
    `- [Editorial standards and trust](${absoluteUrl("/trust")}): Evidence labels, citation standards, and medical disclaimer`,
    `- [Complete proteins](${absoluteUrl("/complete-proteins")}): Atwater kilocalories, amino acids, PDCAAS, DIAAS, and peptides`,
    `- [Glossary](${absoluteUrl("/glossary")}): Peptide, protein, and pharmacology terminology`,
    `- [History](${absoluteUrl("/story")}): From insulin discovery to peptide synthesis`,
    `- [Compare](${absoluteUrl("/compare")}): Side-by-side compound comparison`,
    "",
    "## Topics",
    ...guides.map(guide => `- [${guide.title}](${absoluteUrl(guide.path)}) — ${guide.question}`),
    "",
    "## Compounds",
    ...compounds.map(
      (compound) =>
        `- [${compound.name}](${absoluteUrl(`/compounds/${compound.slug}`)}): ${compound.overview}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
