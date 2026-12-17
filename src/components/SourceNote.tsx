import { Cited } from "@/components/Cited";
import { evidenceDate, type EvidenceSource } from "@/lib/evidence-copy";

export function SourceNote({ source, label = "Reference" }: { source: EvidenceSource; label?: string }) {
  return (
    <span className="block break-words text-xs text-muted">
      <Cited>{label} · {source.url ? <a data-primary-source={source.placeholder ? undefined : ""} href={source.url} className="underline">{source.source}</a> : source.source}
      {" · "}{evidenceDate(source)}</Cited>
    </span>
  );
}
