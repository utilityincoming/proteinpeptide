import { guides } from "@/lib/guides";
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
  for (const guide of guides) {
    const names = new Set(guide.comparisons.flatMap(({ first, second }) =>
      [first, second].flatMap(record => [record.name, ...record.aliases])
    ));
    entries.push({
      name: guide.title,
      label: "Evidence guide",
      href: guide.path,
      question: guide.question,
      terms: [...names].join(" "),
    });
  }
  return Response.json(entries);
}
