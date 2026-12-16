"use client";

type Props = {
  findingId?: "clinical-chart" | "evidence-summary";
  structureFirst: boolean;
};

export function RecordNavigation({ findingId, structureFirst }: Props) {
  const structure = ["architecture", "Structure"];
  const finding = findingId ? [findingId, findingId === "clinical-chart" ? "Study chart" : "Summary"] : null;
  const sections = [
    ...(finding ? (structureFirst ? [structure, finding] : [finding, structure]) : [structure]),
    ["claims", "Evidence"],
    ["sources", "Sources"],
    ["related", "Related"],
  ];
  const links = sections.map(([id, label]) => (
    <a key={id} href={`#${id}`} className="inline-flex min-h-12 items-center text-nitrogen underline-offset-8 hover:underline">
      {label}
    </a>
  ));
  return (
    <nav aria-label="On this record" className="sticky top-[var(--site-header-height,0px)] z-20 border-b border-rule bg-paper-raised font-sans font-semibold">
      <div className="mx-auto hidden max-w-5xl gap-8 px-8 sm:flex">{links}</div>
      <details className="relative px-5 text-sm sm:hidden"
        onKeyDown={event => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}>
        <summary className="py-3.5 text-nitrogen">Jump to section</summary>
        <div className="absolute inset-x-0 top-full grid max-h-[60dvh] overflow-auto border-b border-rule bg-paper-raised px-5 shadow-sm"
          onClick={event => {
            const menu = event.currentTarget.closest("details");
            if (menu && event.target instanceof HTMLAnchorElement) menu.open = false;
          }}>
          {links}
        </div>
      </details>
    </nav>
  );
}
