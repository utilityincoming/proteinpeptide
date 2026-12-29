"use client";

import { useState } from "react";
import Link from "next/link";
import { EVIDENCE_TIERS, TIER_META, type EvidenceTier } from "@/lib/compound";
import { atlasProvenance } from "@/lib/atlas-filter";
import type { EvidenceCoverage } from "@/lib/evidence-coverage";

const linkStyle = "text-nitrogen underline underline-offset-4";
const field = "mt-1 block min-h-11 w-full min-w-0 rounded-md border border-rule bg-paper px-3 text-ink text-sm";

function Count({ label, value, total }: { label: string; value: number; total?: number }) {
  return <div className="border-t border-rule pt-2">
    <dt className="text-xs text-muted">{label}</dt>
    <dd className="mt-1 font-serif text-2xl tabular-nums text-ink">{value}{total !== undefined && <span className="text-sm text-muted"> / {total}</span>}</dd>
  </div>;
}
function Bar({ value, total }: { value: number; total: number }) {
  return <div aria-hidden="true" className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-paper">
    <div className="h-full rounded-full bg-nitrogen" style={{ width: total ? (value / total * 100) + "%" : "0%" }} />
  </div>;
}

export function EvidenceCoveragePanel({ coverage }: { coverage: EvidenceCoverage }) {
  const [family, setFamily] = useState("");
  const [tier, setTier] = useState<EvidenceTier | "">("");
  const [presence, setPresence] = useState<"present" | "absent">("present");
  const scope = coverage.classes.find(item => item.id === family) ?? coverage.catalog;
  const rows = coverage.rows.filter(row => (!family || row.molecularClass === family) &&
    (!tier || (presence === "present" ? row.tiers[tier] > 0 : row.tiers[tier] === 0)));
  return <div data-evidence-coverage="" className="mt-5 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
    <label className="block font-semibold text-sm text-ink">Molecular class
      <select data-coverage-class="" value={family} onChange={event => setFamily(event.target.value)} className={field}>
        <option value="">Entire catalog ({coverage.catalog.recordCount})</option>
        {coverage.classes.map(item => <option key={item.id} value={item.id}>{item.label} ({item.recordCount})</option>)}
      </select>
    </label>
    <dl className="mt-4 grid grid-cols-2 gap-4" aria-live="polite" aria-atomic="true">
      <Count label="Records with linked citations" value={scope.recordsWithClaims} total={scope.recordCount} />
      <Count label="Filed cited claims" value={scope.claimCount} />
      <Count label="Recorded passage checks" value={scope.checkedCount} total={scope.claimCount} />
      <Count label="Illustrated backbones" value={scope.illustrated} total={scope.recordCount} />
    </dl>
    <p className="mt-3 text-xs leading-relaxed text-muted">
      {scope.oldestCheck && scope.latestCheck ? <>Recorded passage checks: <time dateTime={scope.oldestCheck}>{scope.oldestCheck}</time>{scope.oldestCheck !== scope.latestCheck && <> to <time dateTime={scope.latestCheck}>{scope.latestCheck}</time></>}.</> : "No passage check date filed in this selection."}
      {" "}A check date records the past review of a passage, not live source availability.
    </p>
    <div className="mt-6 border-t border-rule pt-4">
      <h3 className="font-serif text-xl text-ink">Evidence by source tier</h3>
      <p className="mt-1 text-xs text-muted">Records may appear in multiple tiers. Counts refer to filed claims, not unique studies or independent confirmations.</p>
      <ul className="mt-3 space-y-3">
        {scope.tiers.map(item => <li key={item.tier} data-coverage-tier={item.tier}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
            <span className="font-semibold text-ink">{TIER_META[item.tier].label}</span>
            <span className="tabular-nums text-ink-soft">{item.records} / {scope.recordCount} records · {item.claims} claims</span>
          </div>
          <Bar value={item.records} total={scope.recordCount} />
        </li>)}
      </ul>
    </div>
    <div className="mt-6 border-t border-rule pt-4">
      <h3 className="font-serif text-xl text-ink">Displayed backbone provenance</h3>
      <ul className="mt-2 space-y-2 text-sm">
        {scope.provenance.map(item => <li key={item.kind} data-coverage-provenance={item.kind} className="flex justify-between gap-x-3">
          <span>{atlasProvenance[item.kind]}</span><span className="tabular-nums text-muted">{item.records}</span>
        </li>)}
        <li className="flex justify-between gap-x-3"><span>No illustrated backbone filed</span><span className="tabular-nums text-muted">{scope.recordCount - scope.illustrated}</span></li>
      </ul>
      <Link href="/molecular-atlas" prefetch={false} className={linkStyle + " mt-3 inline-flex min-h-11 items-center text-sm"}>Inspect structural references in the atlas →</Link>
    </div>
    <div className="mt-4 border-t border-rule pt-4">
      <h3 className="font-serif text-xl text-ink">Find records by filed evidence</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="min-w-0 font-semibold text-sm">Evidence tier
          <select data-coverage-tier-filter="" value={tier} onChange={event => setTier(event.target.value as EvidenceTier | "")} className={field}>
            <option value="">All tiers</option>{EVIDENCE_TIERS.map(item => <option key={item} value={item}>{TIER_META[item].label}</option>)}
          </select>
        </label>
        <label className="min-w-0 font-semibold text-sm">Filing status
          <select value={presence} disabled={!tier} onChange={event => setPresence(event.target.value as "present" | "absent")} className={field + " disabled:opacity-60"}>
            <option value="present">With a filed claim</option><option value="absent">Without a filed claim</option>
          </select>
        </label>
      </div>
      <p role="status" className="mt-2 text-sm text-muted">{rows.length} of {scope.recordCount} records match.</p>
      <p className="mt-1 text-xs leading-relaxed text-muted">A tier not filed here does not show that research is absent. These counts do not measure efficacy, safety or evidence quality.</p>
      <details className="mt-2 border-t border-rule">
        <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen text-sm">Matching compound records ({rows.length})</summary>
        {rows.length === 0 ? <p className="text-sm text-muted">No matching records for this selection.</p> :
          <ul className="divide-y divide-rule">{rows.map(row => <li key={row.slug} data-coverage-record={row.slug} className="py-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <Link href={"/compounds/" + row.slug + "#claims"} prefetch={false} className={linkStyle + " font-semibold text-sm"}>{row.name}</Link>
              <span className="text-xs text-muted">{row.checkedCount} / {row.claimCount} checked claims</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              {EVIDENCE_TIERS.filter(item => row.tiers[item] > 0).map(item => TIER_META[item].short + " " + row.tiers[item]).join(" · ") || "No linked citations filed"}
              {row.provenance && <> · <Link href={"/compounds/" + row.slug + "#architecture"} prefetch={false} className={linkStyle}>Backbone reference</Link></>}
            </p>
          </li>)}</ul>}
      </details>
    </div>
  </div>;
}
