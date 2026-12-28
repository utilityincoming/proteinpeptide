import { trialIndex } from "@/lib/trial-index";
import { trials } from "@/lib/trial-charts";
import { guides, guideSearchTerms } from "@/lib/guides";
import { compounds } from "@/lib/catalog";
import { classPath, classRow, hubs } from "@/lib/class-hubs";
import { CLASS_META } from "@/lib/compound";
import { indexableComparisonPairs } from "@/lib/compare-pairs";

export const dynamic = "force-static";
export type JumpEntry = {
  name: string;
  href: string;
  label: string;
  terms: string;
  question?: string;
  study?: { compound: string; endpoint: string; publicationId: string };
  aliases?: string[];
};
export function GET() {
  const entries: JumpEntry[] = compounds.map((c) => {
    const r = classRow(c);
    return {
      name: c.name,
      aliases: c.aliases,
      href: `/compounds/${c.slug}`,
      label: r.verified ? "Monograph" : "Identity only",
      terms: [
        ...c.aliases,
        CLASS_META[c.molecularClass].label,
        r.count === undefined ? "" : `${r.count} residues`,
        r.market,
      ].join(" "),
    };
  });
  for (const chart of trials) {
    const records = chart.arms.map(slug => compounds.find(record => record.slug === slug)!);
    entries.push({
      name: chart.trial,
      href: chart.path,
      label: "Clinical chart",
      terms: [
        ...records.flatMap(r => [r.name, ...r.aliases]), chart.population,
        ...(trialIndex[chart.publicationId]?.ids ?? []),
      ].join(" "),
      study: { compound: records.map(r => r.name).join(" vs "), endpoint: chart.title, publicationId: chart.publicationId },
    });
  }
  for (const h of hubs)
    entries.push({
      name: h.meta.label,
      href: classPath(h.meta.id),
      label: "Molecular class",
      terms: "",
    });
  for (const p of indexableComparisonPairs())
    entries.push({
      name: `${p.first.name} vs ${p.second.name}`,
      href: `/compare/${p.slugs}`,
      label: "Comparison",
      terms: CLASS_META[p.first.molecularClass].label,
    });
  for (const [href, name, terms] of [
    ["/molecular-atlas", "Molecular architecture atlas", "backbone schematic structural diagrams"],
    ["/trials", "Trial Explorer", "clinical trials studies endpoints"],
    ["/basics", "Protein and peptide basics", "amino acids chains"],
    ["/complete-proteins", "Complete proteins and macro math", "atwater diaas pdcaas amino acids"],
    ["/glossary", "Illustrated glossary", "definitions terminology"],
    ["/story", "Research history", "timeline"],
    ["/null-results", "Evidence conflicts and null results", "negative trials no difference failed endpoint"],
    ["/method", "Evidence method", "evidence tiers citations"],
    ["/sources", "Citation sources", "references"],
    ["/trust", "Editorial standards", "corrections"],
  ]) {
    entries.push({ href, name, terms, label: "Reference page" });
  }
  for (const guide of guides) {
    entries.push({
      name: guide.title,
      label: "Evidence guide",
      href: guide.path,
      question: guide.question,
      terms: guideSearchTerms(guide),
    });
  }
  return Response.json(entries);
}
