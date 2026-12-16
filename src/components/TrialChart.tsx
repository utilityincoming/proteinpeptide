import { participantCount } from "@/lib/evidence-copy";
import type { TrialChart as Chart } from "@/lib/trial-charts";

export function TrialChart({ chart, url }: { chart: Chart; url: string }) {
  const { scaleEnd, unit, decimals } = chart;
  const captionId = `trial-caption-${chart.trial.toLowerCase().replaceAll(" ", "-")}`;
  const negative = scaleEnd < 0;
  const ticks = negative ? [scaleEnd, scaleEnd / 2, 0] : [0, scaleEnd / 2, scaleEnd];
  function format(value: number, precision?: number) {
    return (precision === undefined ? String(value) : value.toFixed(precision)).replace("-", "−") + unit;
  }

  return (
    <figure className="mt-5 font-sans text-sm" data-trial={chart.trial} aria-describedby={captionId}>
      <figcaption id={captionId} className="font-semibold leading-relaxed">{chart.caption}</figcaption>
      <dl>
        {chart.groups.map(([label, value, role]) => (
          <div key={label} className="mt-4 grid grid-cols-[1fr_auto] items-end gap-x-3 gap-y-1.5">
            <dt className="leading-snug">
              {label}
              {role && <span className="ml-1.5 inline-block text-xs text-muted">Comparator</span>}
            </dt>
            <dd>
              <strong className="shrink-0 tabular-nums">
                {format(value, unit === " months" ? undefined : decimals)}
              </strong>
            </dd>
            <dd aria-hidden="true" className="relative col-span-2 h-3 overflow-hidden rounded-sm bg-rule">
              <div className={`h-full ${negative ? "ml-auto" : ""} ${role ? "bg-muted" : "bg-nitrogen"}`}
                style={{ width: `${100 * value / scaleEnd}%` }} />
              <div className="absolute inset-y-0 left-1/2 w-px bg-paper-raised" />
            </dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="mt-1.5 grid grid-cols-3 text-xs tabular-nums text-muted">
        {ticks.map(tick => <span key={tick} className="text-center first:text-left last:text-right">{format(tick)}</span>)}
      </div>
      <a className="mt-2 inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4" href={url}>{chart.trial} results on PubMed</a>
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
    <details className="group/study mt-4 rounded-lg border border-rule font-sans">
      <summary className="flex min-h-12 list-none items-center justify-between gap-2 rounded-lg bg-nitrogen-wash px-4 py-3 text-nitrogen hover:underline [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-baseline gap-x-3">
          <span className="text-base font-semibold">Study details</span>
          <span className="text-sm tabular-nums text-ink-soft">{participantCount(study.participants)} participants</span>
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
      {study.registryId && (
        <a href={`https://clinicaltrials.gov/study/${study.registryId}#results`}
          className="mx-4 inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">
          Participant counts on ClinicalTrials.gov
        </a>
      )}
    </details>
  );
}
