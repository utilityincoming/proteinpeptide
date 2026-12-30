"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Props = {
  findingId?: "clinical-chart" | "evidence-summary";
  structureFirst: boolean;
  hasLesson: boolean;
  hasSummary: boolean;
};

function recordSections({ findingId, structureFirst, hasLesson, hasSummary }: Props) {
  const structure = ["architecture", "Structure"];
  if (hasSummary) {
    return [
      ["compound-opening", "Summary"],
      ...(findingId ? [[findingId, findingId === "clinical-chart" ? "Study chart" : "Key finding"]] : []),
      structure,
      ["claims", "Evidence"],
      ...(hasLesson ? [["lesson", "Lesson"]] : []),
      ["sources", "Sources"],
      ["related", "Related"],
    ];
  }
  const finding = findingId ? [findingId, findingId === "clinical-chart" ? "Study chart" : "Summary"] : null;
  return [
    ...(hasLesson ? [["lesson", "Lesson"]] : []),
    ...(finding ? (structureFirst ? [structure, finding] : [finding, structure]) : [structure]),
    ["claims", "Evidence"],
    ["sources", "Sources"],
    ["related", "Related"],
  ];
}

export function RecordNavigation({ findingId, structureFirst, hasLesson, hasSummary }: Props) {
  const sections = useMemo(() => recordSections({ findingId, structureFirst, hasLesson, hasSummary }), [findingId, structureFirst, hasLesson, hasSummary]);
  const nav = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const bar = nav.current;
    if (!bar) return;
    const targets = sections.map(([id]) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    if (!targets.length) return;

    // Use the same reading line for native fragment jumps and manual scrolling.
    let margin = 0;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = Math.max(margin, bar.getBoundingClientRect().bottom) + 1;
      const active = targets.findLast(target => target.getBoundingClientRect().top <= line);
      setCurrent((active ?? targets[0]).id);
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    function resize() {
      margin = parseFloat(getComputedStyle(targets[0]).scrollMarginTop) || 0;
      schedule();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(bar);
    observer.observe(bar.closest("article") ?? bar);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    resize();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  const index = Math.max(0, sections.findIndex(([id]) => id === current));
  const links = sections.map(([id, label]) => (
    <a key={id} data-research-section="" href={`#${id}`} aria-current={current === id ? "location" : undefined}
      className="inline-flex min-h-12 items-center text-nitrogen max-sm:border-b max-sm:border-rule max-sm:aria-[current=location]:text-ink underline-offset-8 hover:underline aria-[current=location]:underline aria-[current=location]:decoration-2">
      {label}
    </a>
  ));
  return (
    <nav ref={nav} aria-label="On this record" className="sticky top-[var(--sticky-header-offset,0px)] z-20 border-b border-rule bg-paper-raised font-semibold">
      <div className="mx-auto hidden max-w-5xl justify-between gap-2 px-8 sm:flex sm:text-sm lg:text-base">{links}</div>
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
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 text-nitrogen [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 4h2m3 0h11M2 10h2m3 0h11M2 16h2m3 0h11" />
            </svg>
            Sections
          </span>
          <span className="flex items-center gap-2 text-ink">
            <span className="text-xs font-normal text-muted tabular-nums">{index + 1} / {sections.length}</span>
            {sections[index][1]}
          </span>
        </summary>
        <div className="absolute inset-x-0 top-full grid max-h-[60dvh] grid-cols-2 gap-x-4 overflow-auto border-b border-rule bg-paper-raised px-5 shadow-sm"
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
