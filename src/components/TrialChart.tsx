import type { TrialChart as Chart } from "@/lib/trial-charts";

export function TrialChart({ chart, url }: { chart: Chart; url: string }) {
  const maximum = Math.max(...chart.groups.map(([, value]) => Math.abs(value)));
  return (
    <figure className="mt-4 font-sans text-sm" data-trial={chart.trial}>
      <figcaption className="font-semibold">{chart.caption}</figcaption>
      {chart.groups.map(([label, value], index) => (
        <div key={label} className="mt-3">
          {label}
          <div className="flex items-center gap-3">
            <div aria-hidden="true" className="h-3 flex-1 overflow-hidden rounded-sm bg-rule">
              <div className={index === chart.groups.length - 1 ? "h-full bg-muted" : "h-full bg-nitrogen"}
                style={{ width: `${100 * Math.abs(value) / maximum}%` }} />
            </div>
            <strong className={`text-right tabular-nums ${chart.unit === " months" ? "w-24" : "w-20"}`}>
              {value.toFixed(chart.unit === " months" && Number.isInteger(value) ? 0 : chart.decimals).replace("-", "−") + chart.unit}
            </strong>
          </div>
        </div>
      ))}
      <a className="mt-3 inline-block text-nitrogen underline" href={url}>{chart.trial} results on PubMed</a>
    </figure>
  );
}
