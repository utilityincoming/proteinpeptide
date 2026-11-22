"use client";

import Link from "next/link";
import { useState } from "react";
import { KindMark } from "@/components/HomeFigures";
import { catalogByPart, compoundStatus } from "@/lib/catalog";
import { MARKET_META, TIER_META, tiersPresent } from "@/lib/compound";

type CatalogParts = ReturnType<typeof catalogByPart>;

function visibleParts(parts: CatalogParts, hideStubs: boolean): CatalogParts {
  const next: CatalogParts = [];
  for (const part of parts) {
    const classes = [];
    for (const section of part.classes) {
      const compounds = [];
      for (const compound of section.compounds) {
        if (hideStubs && compoundStatus(compound) === "stub") continue;
        compounds.push(compound);
      }
      if (compounds.length === 0) continue;
      classes.push({ ...section, compounds });
    }
    if (classes.length === 0) continue;
    next.push({ ...part, classes });
  }
  return next;
}

export function RecordIndex() {
  const [hideStubs, setHideStubs] = useState(false);
  const parts = catalogByPart();
  const visible = visibleParts(parts, hideStubs);

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 border-b border-rule pb-5">
        <nav aria-label="Catalog parts">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {visible.map((part) => {
              const count = part.classes.reduce(
                (total, section) => total + section.compounds.length,
                0,
              );
              return (
                <li key={part.meta.id} className="max-w-full">
                  <a
                    href={`#${part.meta.id}`}
                    className="inline-block max-w-full font-sans text-sm tracking-[0.04em] text-nitrogen underline decoration-nitrogen/50 underline-offset-[5px] hover:decoration-nitrogen"
                  >
                    {part.meta.label}
                    <span className="ml-1.5 font-sans text-xs tracking-[0.12em] text-ink-soft tabular-nums">
                      {count}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <label className="inline-flex max-w-full items-start gap-2 font-sans text-sm text-ink">
          <input
            type="checkbox"
            checked={hideStubs}
            onChange={(event) => setHideStubs(event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-nitrogen"
          />
          <span>
            Hide stubs
            <span className="mt-0.5 block text-xs leading-relaxed tracking-wide text-muted">
              Stubs are entries with no cited claim.
            </span>
          </span>
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="font-sans text-sm text-muted">There are no cited entries.</p>
      ) : (
        visible.map((part) => (
          <div key={part.meta.id} className="space-y-8">
            <header>
              <h3
                id={part.meta.id}
                className="scroll-mt-24 font-serif text-3xl text-ink"
              >
                {part.meta.label}
              </h3>
              <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-muted">
                {part.meta.description}
              </p>
            </header>
            {part.classes.map((section) => (
              <section
                key={`${part.meta.id}-${section.meta.id}`}
                aria-labelledby={`${part.meta.id}-${section.meta.id}`}
              >
                <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-1.5">
                  <h4
                    id={`${part.meta.id}-${section.meta.id}`}
                    className="scroll-mt-24 font-serif text-2xl text-ink"
                  >
                    {section.meta.label}
                  </h4>
                  <p className="font-sans text-xs tracking-[0.12em] text-nitrogen uppercase">
                    {section.compounds.length}
                  </p>
                </div>
                <p className="mt-2 font-sans text-sm text-muted">
                  {section.meta.description}
                </p>
                <ul className="mt-2">
                  {section.compounds.map((compound) => {
                    const status = compoundStatus(compound);
                    const tiers = tiersPresent(compound);
                    return (
                      <li key={compound.slug} className="border-b border-rule">
                        <Link
                          href={`/compounds/${compound.slug}`}
                          className="group grid grid-cols-[1.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 rounded-md py-3.5 transition-colors sm:grid-cols-[1.5rem_minmax(0,1fr)_auto] sm:px-2 sm:py-2.5 sm:hover:bg-nitrogen-wash"
                        >
                          <span className="translate-y-0.5 self-center">
                            <KindMark kind={compound.kind} />
                          </span>
                          <span className="min-w-0">
                            <span className="font-serif text-xl text-ink transition-colors group-hover:text-nitrogen">
                              {compound.name}
                            </span>
                            <span className="mt-0.5 block font-sans text-xs tracking-[0.12em] text-muted uppercase sm:hidden">
                              {MARKET_META[compound.market].label}
                            </span>
                          </span>
                          <span className="col-start-2 font-sans text-xs tracking-[0.12em] text-ink-soft uppercase sm:col-start-auto sm:text-right">
                            <span className="hidden sm:inline">
                              {MARKET_META[compound.market].label}
                              {" · "}
                            </span>
                            {status === "stub"
                              ? "Stub"
                              : tiers.map((tier) => TIER_META[tier].short).join(" · ")}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
