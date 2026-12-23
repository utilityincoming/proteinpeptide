/** Plain links to static files, so exports work without JavaScript. */
export function EvidenceExport({ slug, name }: { slug: string; name: string }) {
  const link = "inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4";
  return (
    <p className="flex flex-wrap items-center gap-x-4 text-sm">
      <span className="text-muted">Export {name} evidence</span>
      {(["csv", "json"] as const).map(format => (
        <a key={format} href={`/compounds/${slug}/evidence.${format}`} download={`${slug}-evidence.${format}`} className={link}
          aria-label={`Download ${name} evidence as ${format.toUpperCase()}`}>
          {format.toUpperCase()}
        </a>
      ))}
    </p>
  );
}
