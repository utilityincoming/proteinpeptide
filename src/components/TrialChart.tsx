import type { TrialChart as Chart } from "@/lib/trial-charts";

export function TrialChart({ chart, url }: { chart: Chart; url: string }) {
  const { scaleEnd, unit, decimals } = chart;
  const negative = scaleEnd < 0;
  const ticks = negative ? [scaleEnd, scaleEnd / 2, 0] : [0, scaleEnd / 2, scaleEnd];
  function format(value: number, precision?: number) {
    return (precision === undefined ? String(value) : value.toFixed(precision)).replace("-", "−") + unit;
  }

  return (
    <figure className="mt-5 font-sans text-sm" data-trial={chart.trial}>
      <figcaption className="font-semibold leading-relaxed">{chart.caption}</figcaption>
      {chart.groups.map(([label, value, role]) => (
        <div key={label} className="mt-4">
          <div className="mb-1.5 flex items-end justify-between gap-3">
            <span className="leading-snug">
              {label}
              {role && <span className="ml-1.5 inline-block text-xs text-muted">Comparator</span>}
            </span>
            <strong className="shrink-0 tabular-nums">
              {format(value, unit === " months" ? undefined : decimals)}
            </strong>
          </div>
          <div aria-hidden="true" className="relative h-3 overflow-hidden rounded-sm bg-rule">
            <div className={`h-full ${negative ? "ml-auto" : ""} ${role ? "bg-muted" : "bg-nitrogen"}`}
              style={{ width: `${100 * value / scaleEnd}%` }} />
            <div className="absolute inset-y-0 left-1/2 w-px bg-paper-raised" />
          </div>
        </div>
      ))}
      <div aria-hidden="true" className="mt-1.5 grid grid-cols-3 text-xs tabular-nums text-muted">
        {ticks.map(tick => <span key={tick} className="text-center first:text-left last:text-right">{format(tick)}</span>)}
      </div>
      <a className="mt-2 inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4" href={url}>{chart.trial} results on PubMed</a>
    </figure>
  );
}
