import Link from "next/link";
import type { paletteResults } from "@/lib/quick-jump";

type Groups = ReturnType<typeof paletteResults>["groups"];

export function SearchOptions({ prefix, groups, active, onChoose }: {
  prefix: string;
  groups: Groups;
  active: number;
  onChoose: () => void;
}) {
  const visible = groups.flatMap(group => group.items);
  return (
    <div id={`${prefix}-options`} role="listbox" aria-label="Catalog results" className="mt-2 max-h-[42dvh] overflow-y-auto overscroll-contain">
      {groups.map(({ title, items }) => (
        <div key={title} role="group" aria-label={title}>
          <div aria-hidden="true" className="border-t border-rule px-2 pt-2 pb-1 text-xs sm:pt-3 font-semibold tracking-widest text-muted uppercase">{title}</div>
          {items.map(item => {
            const index = visible.indexOf(item);
            const { href, name, label, question, study, matchedAliases } = item;
            return (
              <Link
                id={`${prefix}-option-${index}`}
                key={href}
                role="option"
                aria-selected={active === index}
                tabIndex={-1}
                prefetch={false}
                href={href}
                onClick={onChoose}
                className="flex min-h-11 flex-wrap content-center items-baseline gap-x-2 rounded-md px-2 py-1 sm:min-h-12 sm:flex-col sm:flex-nowrap sm:items-start sm:justify-center sm:py-2 hover:bg-nitrogen-wash hover:text-nitrogen aria-selected:bg-nitrogen-wash aria-selected:text-nitrogen"
              >
                <span className="font-semibold">{name}{study && ` · ${study.compound}`}</span>
                {study && <span className="text-sm text-ink-soft">{study.endpoint} →</span>}
                {matchedAliases?.length ? <span className="text-sm text-ink-soft">{matchedAliases.join(" · ")}</span> : null}
                {(question || title === "Compounds") && <span className={`text-sm text-muted ${!question && label === "Monograph" ? "max-sm:sr-only" : ""}`}>{question ?? label}</span>}
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
}
