"use client";

import { useMemo, useState } from "react";
import {
  DEFAULT_FACTORS,
  DEFAULT_GRAMS,
  MACRO_META,
  clamp,
  energyBreakdown,
  formatKcal,
  formatShare,
  type MacroGrams,
  type MacroId,
} from "@/lib/nutrition";

const MACRO_ORDER: MacroId[] = [
  "protein",
  "carbohydrate",
  "fat",
  "alcohol",
  "fiber",
  "polyols",
];

const SHARE_COLORS: Record<MacroId, string> = {
  protein: "var(--reference)",
  carbohydrate: "var(--nitrogen)",
  fat: "var(--amber)",
  alcohol: "var(--muted)",
  fiber: "var(--nitrogen-soft)",
  polyols: "var(--stub)",
};

const REFERENCE_ROWS = [
  {
    title: "Thermic effect of protein",
    body: "Digesting protein costs more energy than digesting carbohydrate or fat. Published estimates often place that cost near 20–30% of protein energy. Carbohydrate is often nearer 5–10%, and fat nearer 0–3%. Label kilocalories do not subtract this cost.",
  },
  {
    title: "Monosaccharides near 3.75 kcal/g",
    body: "Glucose and other monosaccharides sit closer to 3.75 kcal/g by heat of combustion. The familiar 4 kcal/g carbohydrate factor is a rounded mixture factor for starches and sugars as eaten.",
  },
  {
    title: "Fermentable fiber and SCFAs",
    body: "Fiber is not absorbed in the small intestine. Colonic microbes can ferment part of it to short-chain fatty acids such as acetate, propionate, and butyrate. The host recovers some of that energy. Labeling factors therefore assign fiber about 0–2 kcal/g.",
  },
  {
    title: "MCT versus long-chain fat",
    body: "Long-chain triglycerides are labeled at 9 kcal/g. Medium-chain triglycerides are often discussed near 8.3 kcal/g because of chain length and oxidation. This calculator keeps fat on the general 9 kcal/g factor used on most labels.",
  },
  {
    title: "Fiber and polyol labeling factors",
    body: "EU rules assign fiber 2 kcal/g and polyols 2.4 kcal/g, with erythritol at 0. US rules use 2 kcal/g for soluble non-digestible carbohydrate and 0 for insoluble fiber. US polyol factors run from 0 to 3 kcal/g. The sliders move those factors inside those ranges.",
  },
];

function MacroShareChart({
  macros,
  compact = false,
}: {
  macros: { id: MacroId; share: number }[];
  compact?: boolean;
}) {
  const segments = macros.reduce<{ id: MacroId; x: number; width: number }[]>(
    (list, macro) => {
      const width = macro.share * 100;
      const x = list.reduce((sum, segment) => sum + segment.width, 0);
      if (width > 0) list.push({ id: macro.id, x, width });
      return list;
    },
    [],
  );
  return (
    <svg
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      className={`${compact ? "mt-2 h-3" : "mt-5 h-4"} w-full`}
      role="img"
      aria-label="Share of kilocalories by macro"
    >
      <rect width="100" height="8" fill="var(--rule)" />
      {segments.map((segment) => (
        <rect
          key={segment.id}
          x={segment.x}
          y="0"
          width={segment.width}
          height="8"
          fill={SHARE_COLORS[segment.id]}
        />
      ))}
    </svg>
  );
}

function GramControl({
  id,
  grams,
  onChange,
}: {
  id: MacroId;
  grams: number;
  onChange: (value: number) => void;
}) {
  const meta = MACRO_META[id];
  const factorLabel =
    id === "fiber" || id === "polyols"
      ? "Adjustable factor"
      : `${id === "fat" ? 9 : id === "alcohol" ? 7 : 4} kcal/g`;

  return (
    <div className="border-b border-rule py-4 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <label htmlFor={`${id}-grams`} className="text-sm text-ink">
          {meta.label}
        </label>
        <span className="text-xs tracking-[0.08em] text-muted uppercase">
          {factorLabel}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_5.75rem] items-center gap-3">
        <input
          id={`${id}-slider`}
          type="range"
          min={0}
          max={meta.maxGrams}
          step={0.5}
          value={grams}
          onChange={(event) => onChange(Number(event.target.value))}
          className="h-11 w-full accent-reference"
          aria-label={`${meta.label} grams slider`}
        />
        <div className="flex items-center gap-1.5">
          <input
            id={`${id}-grams`}
            type="number"
            min={0}
            max={meta.maxGrams}
            step={0.5}
            value={grams}
            onChange={(event) =>
              onChange(clamp(Number(event.target.value), 0, meta.maxGrams))
            }
            className="h-11 w-full border border-rule bg-paper-raised px-2 text-sm text-ink"
          />
          <span className="text-xs text-muted">g</span>
        </div>
      </div>
    </div>
  );
}

export function AtwaterCalculator() {
  const [grams, setGrams] = useState<MacroGrams>(DEFAULT_GRAMS);
  const [fiberKcalPerG, setFiberKcalPerG] = useState(DEFAULT_FACTORS.fiberKcalPerG);
  const [polyolKcalPerG, setPolyolKcalPerG] = useState(
    DEFAULT_FACTORS.polyolKcalPerG,
  );
  const [showReference, setShowReference] = useState(false);

  const breakdown = useMemo(
    () => energyBreakdown(grams, { fiberKcalPerG, polyolKcalPerG }),
    [grams, fiberKcalPerG, polyolKcalPerG],
  );

  function setMacro(id: MacroId, value: number) {
    setGrams((current) => ({
      ...current,
      [id]: clamp(value, 0, MACRO_META[id].maxGrams),
    }));
  }

  return (
    <div className="rounded-xl border border-rule bg-paper-raised">
      <div className="sticky top-[var(--sticky-header-offset,4rem)] z-10 border-b border-rule bg-paper-raised px-5 py-3 lg:hidden">
        <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
          Live total
        </p>
        <p className="mt-1 font-serif text-3xl leading-none text-ink" aria-live="polite">
          {formatKcal(breakdown.totalKcal)}
          <span className="ml-2 text-sm tracking-[0.12em] text-muted uppercase">
            kcal
          </span>
        </p>
        <MacroShareChart macros={breakdown.macros} compact />
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)]">
        <div className="order-2 border-b border-rule p-5 sm:p-6 lg:order-1 lg:border-r lg:border-b-0">
          <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
            Inputs
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Enter available carbohydrate separately from fiber and polyols. On a US Nutrition Facts panel, total carbohydrate includes both.
          </p>
          <div className="mt-3">
            {MACRO_ORDER.map((id) => (
              <GramControl
                key={id}
                id={id}
                grams={grams[id]}
                onChange={(value) => setMacro(id, value)}
              />
            ))}
          </div>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="flex items-baseline justify-between text-sm text-ink">
                Fiber factor
                <span className="text-reference">{fiberKcalPerG.toFixed(1)} kcal/g</span>
              </span>
              <input
                type="range"
                min={0}
                max={2}
                step={0.1}
                value={fiberKcalPerG}
                onChange={(event) => setFiberKcalPerG(Number(event.target.value))}
                className="mt-2 h-11 w-full accent-reference"
              />
            </label>
            <label className="block">
              <span className="flex items-baseline justify-between text-sm text-ink">
                Polyol factor
                <span className="text-reference">{polyolKcalPerG.toFixed(1)} kcal/g</span>
              </span>
              <input
                type="range"
                min={0}
                max={3}
                step={0.1}
                value={polyolKcalPerG}
                onChange={(event) => setPolyolKcalPerG(Number(event.target.value))}
                className="mt-2 h-11 w-full accent-reference"
              />
              <span className="mt-1 block text-xs text-muted">
                The polyol factor changes the total only after polyol grams are entered.
              </span>
            </label>
          </div>
        </div>

        <div className="order-1 border-b border-rule bg-footer-wash p-5 sm:p-6 lg:order-2 lg:border-b-0">
          <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
            Live readout
          </p>
          <p className="mt-3 font-serif text-5xl leading-none text-ink" aria-live="polite">
            {formatKcal(breakdown.totalKcal)}
            <span className="ml-2 text-base tracking-[0.12em] text-muted uppercase">
              kcal
            </span>
          </p>
          <MacroShareChart macros={breakdown.macros} />
          <ul className="mt-4 space-y-2">
            {breakdown.macros.map((macro) => (
              <li
                key={macro.id}
                className="grid grid-cols-[0.7rem_minmax(0,1fr)_auto_3.4rem] items-center gap-2 text-sm"
              >
                <span
                  className="h-2.5 w-2.5"
                  style={{ background: SHARE_COLORS[macro.id] }}
                  aria-hidden="true"
                />
                <span className="text-ink">{macro.label}</span>
                <span className="text-muted">{formatKcal(macro.kcal)} kcal</span>
                <span className="text-right text-reference">
                  {formatShare(macro.share)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 py-4 sm:px-6">
        <button
          type="button"
          className="inline-flex min-h-11 items-center text-sm text-reference underline decoration-rule underline-offset-4"
          aria-expanded={showReference}
          onClick={() => setShowReference((open) => !open)}
        >
          {showReference ? "Hide food-science reference table" : "Show food-science reference table"}
        </button>
        {showReference ? (
          <div className="mt-4">
            <div className="space-y-4 md:hidden">
              {REFERENCE_ROWS.map((row) => (
                <section key={row.title} className="border-b border-rule pb-4">
                  <h3 className="text-sm font-semibold text-ink">{row.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{row.body}</p>
                </section>
              ))}
            </div>
            <table className="hidden w-full border-collapse text-left md:table">
              <caption className="sr-only">
                Food-science nuances that sit beside general Atwater factors
              </caption>
              <thead>
                <tr className="border-b border-ink text-xs tracking-[0.12em] text-muted uppercase">
                  <th className="py-2 pr-4 font-semibold">Nuance</th>
                  <th className="py-2 font-semibold">What the label number leaves out</th>
                </tr>
              </thead>
              <tbody>
                {REFERENCE_ROWS.map((row) => (
                  <tr key={row.title} className="border-b border-rule align-top">
                    <th className="py-3 pr-4 text-sm font-semibold text-ink">{row.title}</th>
                    <td className="py-3 text-sm leading-relaxed text-ink-soft">{row.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  );
}
