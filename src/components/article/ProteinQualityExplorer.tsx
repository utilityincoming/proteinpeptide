"use client";

import { useState } from "react";
import {
  INDISPENSABLE_AMINO_ACIDS,
  PROTEIN_SCORES,
  SCORE_CHART_MAX,
  scoreFor,
  type ScoreMethod,
} from "@/lib/nutrition";

export function ProteinQualityExplorer() {
  const [openAcid, setOpenAcid] = useState<string>("Leu");
  const [method, setMethod] = useState<ScoreMethod>("diaas");

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
          Nine indispensable amino acids
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Adult humans cannot synthesize these nine at a rate that meets need. Select a residue to read a short structural or scoring note.
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {INDISPENSABLE_AMINO_ACIDS.map((acid) => {
            const selected = openAcid === acid.abbr;
            return (
              <li key={acid.abbr}>
                <button
                  type="button"
                  onClick={() => setOpenAcid(acid.abbr)}
                  aria-pressed={selected}
                  className={`min-h-16 w-full rounded-lg border px-3 py-3 text-left ${
                    selected
                      ? "border-reference bg-nitrogen-wash"
                      : "border-rule bg-paper-raised"
                  }`}
                >
                  <span className="block font-serif text-xl text-ink">
                    {acid.abbr}
                    <span className="ml-2 text-xs tracking-[0.12em] text-muted">
                      {acid.letter}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-ink-soft">{acid.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 rounded-lg border border-rule bg-footer-wash px-4 py-3 text-sm leading-relaxed text-ink">
          {INDISPENSABLE_AMINO_ACIDS.find((acid) => acid.abbr === openAcid)?.note}
        </p>
      </div>

      <aside className="border-l-2 border-reference bg-paper-raised px-4 py-3">
        <h3 className="font-serif text-xl text-ink">Same-meal combining is not required</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          A circulating pool of free amino acids lets the body draw residues absorbed across the day. Complementary proteins do not have to arrive in one sitting. A cereal limited in lysine and a pulse limited in methionine can still add up across the day. Meal composition still changes digestion rate and the post-meal amino acid curve.
        </p>
      </aside>

      <div className="rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
              Protein quality scores
            </p>
            <h3 className="mt-2 font-serif text-2xl text-ink">PDCAAS and DIAAS</h3>
          </div>
          <div className="inline-flex overflow-hidden rounded-lg border border-rule" role="group" aria-label="Scoring method">
            {(
              [
                ["pdcaas", "PDCAAS"],
                ["diaas", "DIAAS"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setMethod(value)}
                aria-pressed={method === value}
                className={`min-h-11 px-4 text-sm ${
                  method === value ? "bg-reference text-paper" : "bg-paper-raised text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
          {method === "pdcaas"
            ? "PDCAAS multiplies the amino acid score by fecal protein digestibility and truncates the result at 1.0. Values above 1.0 are hidden, so two high-quality proteins can look identical."
            : "DIAAS uses ileal digestibility of each indispensable amino acid and is not truncated. A score above 1.0 means the protein can complement a poorer source. The lowest ratio also names the limiting amino acid."}
        </p>

        <div
          className="mt-6 space-y-4"
          role="img"
          aria-label={`${method.toUpperCase()} comparison for five protein sources`}
        >
          {PROTEIN_SCORES.map((row) => {
            const score = scoreFor(row, method);
            return (
              <div key={row.id}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-ink">{row.name}</span>
                  <span className="text-reference">{score.toFixed(2)}</span>
                </div>
                <div className="relative mt-1.5">
                  <svg
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                    className="h-4 w-full"
                    aria-hidden="true"
                  >
                    <rect width="100" height="10" fill="var(--rule)" />
                    <rect
                      width={(score / SCORE_CHART_MAX) * 100}
                      height="10"
                      fill={method === "diaas" ? "var(--reference)" : "var(--nitrogen)"}
                    />
                  </svg>
                  <span
                    className="absolute top-[-2px] h-5 w-px bg-ink"
                    style={{ left: `${(1 / SCORE_CHART_MAX) * 100}%` }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            );
          })}
          <p className="text-xs text-reference">
            The ink rule marks 1.00. PDCAAS stops there. DIAAS can continue past it.
          </p>
        </div>

        <div className="mt-5 space-y-3 md:hidden">
          {PROTEIN_SCORES.map((row) => (
            <section key={row.id} className="rounded-lg border border-rule px-3 py-3">
              <h4 className="text-sm font-semibold text-ink">{row.name}</h4>
              <dl className="mt-2 grid grid-cols-3 gap-2 text-sm">
                <div>
                  <dt className="text-xs tracking-[0.08em] text-muted uppercase">PDCAAS</dt>
                  <dd className="text-ink">{row.pdcaas.toFixed(2)}</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.08em] text-muted uppercase">DIAAS</dt>
                  <dd className="text-reference">{row.diaas.toFixed(2)}</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.08em] text-muted uppercase">Limiting</dt>
                  <dd className="text-ink">{row.limiting}</dd>
                </div>
              </dl>
            </section>
          ))}
        </div>

        <table className="mt-5 hidden w-full border-collapse text-left md:table">
          <caption className="sr-only">
            Published PDCAAS and DIAAS values with limiting amino acids
          </caption>
          <thead>
            <tr className="border-b border-ink text-xs tracking-[0.12em] text-muted uppercase">
              <th className="py-2 pr-3 font-semibold">Source</th>
              <th className="py-2 pr-3 font-semibold">PDCAAS</th>
              <th className="py-2 pr-3 font-semibold">DIAAS</th>
              <th className="py-2 font-semibold">Limiting AA</th>
            </tr>
          </thead>
          <tbody>
            {PROTEIN_SCORES.map((row) => (
              <tr key={row.id} className="border-b border-rule text-sm">
                <th className="py-2 pr-3 font-medium text-ink">{row.name}</th>
                <td className="py-2 pr-3 text-ink-soft">{row.pdcaas.toFixed(2)}</td>
                <td className="py-2 pr-3 text-reference">{row.diaas.toFixed(2)}</td>
                <td className="py-2 text-ink-soft">{row.limiting}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Figures follow published comparison tables from Rutherfurd and colleagues and the Phillips 2017 corrigendum. They use the older-child and adult reference pattern. Whey isolate is listed with valine as the limiting residue in that corrigendum. Other datasets name histidine. These values illustrate the methods. They are not a universal ranking of every product sold under these names.
        </p>
      </div>

      <aside className="rounded-xl border border-rule bg-footer-wash px-4 py-4 sm:px-5">
        <h3 className="font-serif text-xl text-ink">Leucine as a per-meal research marker</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Feeding studies often discuss leucine as a signal associated with a rise in muscle protein synthesis after a meal. Younger adults are frequently studied around 2–3 g of leucine in a protein dose. Older adults are often studied at a higher per-meal amount, on the order of 2.5–2.8 g in position papers. Later reviews describe a dose-response without a single universal cutoff. These figures are laboratory observations about meal composition. They are not a prescription.
        </p>
      </aside>
    </div>
  );
}
