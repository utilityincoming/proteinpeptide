import { participantCount } from "@/lib/evidence-copy";
import type { TrialChart as Chart } from "@/lib/trial-charts";

type ChartSeries = Pick<Chart, "trial" | "caption" | "groups" | "scaleEnd" | "unit" | "decimals" | "table">;

export function TrialChart({ chart, url }: { chart: ChartSeries; url?: string }) {
  const { scaleEnd, unit, decimals } = chart;
  const captionId = `trial-caption-${chart.trial.toLowerCase().replaceAll(" ", "-")}`;
  const limit = Math.abs(scaleEnd);
  const start = chart.groups.some(([, value]) => value < 0) ? -limit : 0;
  const end = start === 0 || chart.groups.some(([, value]) => value > 0) ? limit : 0;
  const mixed = start < 0 && end > 0;
  const ticks = [start, (start + end) / 2, end];
  const position = (value: number) => 100 * (value - start) / (end - start);
  function format(value: number, precision?: number) {
    return (mixed && value > 0 ? "+" : "") + (precision === undefined ? String(value) : value.toFixed(precision)).replace("-", "−") + unit;
  }

  return (
    <figure className="mt-5 text-sm" data-trial={chart.trial} aria-describedby={captionId}>
      <figcaption id={captionId} className="font-semibold leading-relaxed">{chart.caption}</figcaption>
      {mixed ? (
        <p className="mt-1 text-ink-soft">Bars left of zero show decreases. Bars to the right show increases.</p>
      ) : start < 0 && (
        <p className="mt-1 text-ink-soft">Bars extend left from zero to show decreases from baseline.</p>
      )}
      <dl>
        {chart.groups.map(([label, value, role, low]) => (
          <div key={label} className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2">
            <dt className="flex items-start gap-2 leading-6 text-ink">
              <span aria-hidden="true" className={`mt-2 size-2.5 shrink-0 rounded-sm ${role ? "bg-muted" : "bg-nitrogen"}`} />
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1 [overflow-wrap:anywhere]">
                <span>{label}</span>
                {role && <span className="rounded border border-rule bg-paper px-1.5 text-xs font-medium leading-5 text-ink-soft">Comparator</span>}
              </span>
            </dt>
            <dd>
              <strong className="whitespace-nowrap text-base tabular-nums text-ink">
                {low !== undefined && format(low, decimals) + "–"}{format(value, unit === " months" ? undefined : decimals)}
              </strong>
            </dd>
            <dd aria-hidden="true" className="relative col-span-2 h-3.5 overflow-hidden rounded-sm bg-rule">
              <div className={`absolute top-0 h-full ${role ? "bg-muted" : "bg-nitrogen"}`}
                style={{ left: `${position(low ?? Math.min(0, value))}%`, width: `${100 * Math.abs(value - (low ?? 0)) / (end - start)}%` }} />
              <div className={`absolute inset-y-0 w-px bg-ink ${mixed ? "left-1/2" : start < 0 ? "right-0" : "left-0"}`} />
              {!mixed && <div className="absolute inset-y-0 left-1/2 w-px bg-paper-raised" />}
            </dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="mt-2 grid grid-cols-[1fr_auto_1fr] text-sm tabular-nums text-ink-soft">
        {ticks.map(tick => <span key={tick} className="whitespace-nowrap text-center first:text-left last:text-right">{[" ng/mg", " μg/mg", " nmol/L", " μg/mL", " ng/dL", " U/L", " ng/mL", " pg/mL", " μg/L", " relapses", " episodes", " points", " mU·min/L", " kJ/kg", " IU/L"].includes(unit) ? tick : format(tick)}</span>)}
      </div>
      {url && <a data-primary-source="" className="mt-2 inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4" href={url}>{chart.trial} results{url.startsWith("https://pubmed.ncbi.nlm.nih.gov/") ? " on PubMed" : " in the journal"}</a>}
      {chart.table && (
        <div><a data-primary-source="" className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4"
          href={chart.table.href}>{chart.table.label}</a></div>
      )}
    </figure>
  );
}

export function StudyDetails({ study }: { study: Chart["study"] }) {
  const fields = [
    ["Population", study.population],
    ["Study design", study.design],
    ["Endpoint", study.endpoint],
    ["Chart limits", study.chartLimit],
  ];

  return (
    <details className="group/study mt-4 rounded-lg border border-rule">
      <summary className="flex min-h-12 list-none items-center justify-between gap-2 rounded-lg bg-nitrogen-wash px-4 py-3 text-nitrogen hover:underline [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-baseline gap-x-3">
          <span className="text-base font-semibold">Study details</span>
          <span className="text-sm tabular-nums text-ink-soft">{participantCount(study.participants, true)}</span>
        </span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" className="shrink-0 group-open/study:rotate-180">
          <path d="m4 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <dl className="mx-4 divide-y divide-rule text-base leading-relaxed">
        {fields.map(([term, description]) => (
          <div key={term} className="grid gap-x-3 py-3 sm:grid-cols-[7rem_1fr]">
            <dt className="font-semibold">{term}</dt>
            <dd className="text-ink-soft">{description}</dd>
          </div>
        ))}
      </dl>
      {study.registries?.map(({ id, label }) => (
        <a key={id} href={`https://clinicaltrials.gov/study/${id}#results`}
          className="mx-4 flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">
          {label} results · {id}
        </a>
      ))}
      {study.registryId && (
        <a href={`https://clinicaltrials.gov/study/${study.registryId}#results`}
          className="mx-4 inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">
          Participant counts on ClinicalTrials.gov
        </a>
      )}
    </details>
  );
}
