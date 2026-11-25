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
    `- [Method](${absoluteUrl("/method")}): Evidence tiers, primary-source criteria, and review methodology`,
    `- [Trust & Disclosures](${absoluteUrl("/trust")}): Editorial independence, funding, and medical disclaimer`,
    `- [Glossary](${absoluteUrl("/glossary")}): Peptide, protein, and pharmacology terminology`,
    `- [Story](${absoluteUrl("/story")}): Project background and scope`,
    `- [Compare](${absoluteUrl("/compare")}): Side-by-side compound comparison`,
    `- [Catalog Search](${absoluteUrl("/catalog-search")}): Searchable compound index`,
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
