import Link from "next/link";
import { methodology, type ChangelogEntry } from "@/lib/methodology";

export function EvidenceChangelog({ entries }: { entries: ChangelogEntry[] }) {
  const link = "text-nitrogen underline underline-offset-4";
  return (
    <details id="evidence-changelog" className="mt-6 scroll-mt-36 rounded-xl border border-rule px-4 text-sm">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">
        Evidence changelog · Tier schema {methodology.tierSchema}
      </summary>
      <ul className="mb-3 space-y-1">
        {entries.map(({ date, text }) => (
          <li key={date + text}><time dateTime={date}>{date}</time> · {text}</li>
        ))}
      </ul>
      <p className="mb-4 text-muted">
        These dates come from the catalog.{" "}
        <Link prefetch={false} href="/method#version" className={link}>What the method version covers</Link>
        {" · "}
        <Link prefetch={false} href="/trust#publication-history" className={link}>Publication history</Link>
      </p>
    </details>
  );
}
