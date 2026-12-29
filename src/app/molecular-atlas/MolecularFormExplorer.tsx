"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { atlasRecordHref } from "@/lib/atlas-view";
import { filterForms, formBases, formRelationship, type FormBasis, type FormDataset, type FormRow, type FormSource } from "@/lib/form-model";

const field = "mt-1 block min-h-11 w-full min-w-0 rounded-md border border-rule bg-paper px-3 text-sm text-ink";
const link = "text-nitrogen underline underline-offset-4 [overflow-wrap:anywhere]";

function Source({ slug, source }: { slug: string; source: FormSource }) {
  return <div className="mt-1 text-xs leading-relaxed text-ink-soft">
    <Link href={"/compounds/" + slug + "#claim-" + source.claimId} prefetch={false} className={link}>{source.label}</Link>
    <p className="mt-1 text-muted">Dated {source.date} · checked <time dateTime={source.checkedOn}>{source.checkedOn}</time></p>
    {source.scope && <p className="mt-1">{source.scope}</p>}
    <div className="mt-1 flex flex-wrap gap-x-3"><a href={source.url} className={link}>Original source</a>{source.locator && <a href={source.locator.url} className={link}>{source.locator.label}</a>}</div>
  </div>;
}

function FormCard({ record }: { record: FormRow }) {
  const map = record.mapping;
  return <article data-form-record={record.slug} className="min-w-0 rounded-lg border border-rule bg-paper p-4">
    <p className="text-xs text-muted">{record.family}</p>
    <h3 className="mt-1 font-serif text-2xl text-ink [overflow-wrap:anywhere]">{record.name}</h3>
    <p className="mt-2 text-sm font-semibold text-ink">{formBases[record.basis]}</p>
    {record.form && <p className="mt-1 text-sm leading-relaxed text-ink-soft">{record.form}</p>}
    <div className="mt-3 flex flex-wrap gap-x-4">
      <Link href={"/compounds/" + record.slug + "#architecture"} prefetch={false} className={link + " inline-flex min-h-11 items-center text-sm"}>Backbone and citations</Link>
      <Link href={atlasRecordHref(record.slug)} prefetch={false} className={link + " inline-flex min-h-11 items-center text-sm"}>Focus in atlas</Link>
    </div>
    <section className="mt-2 border-t border-rule pt-3">
      <h4 className="text-sm font-semibold text-ink">Displayed backbone</h4>
      <p className="mt-1 font-serif text-2xl tabular-nums text-ink">{record.residueCount} <span className="text-sm font-normal text-muted">residues</span></p>
      <ul className="mt-2 space-y-1 text-sm">{record.chains.map((chain, i) => <li key={i} className="flex justify-between gap-x-2"><span>{chain.name}</span><span className="tabular-nums text-muted">{chain.residues} residues</span></li>)}</ul>
      <p className="mt-2 text-xs leading-relaxed text-muted">{record.numbering}</p>
      <Source slug={record.slug} source={record.sequenceSource} />
    </section>
    <section className="mt-4 border-t border-rule pt-3">
      <h4 className="text-sm font-semibold text-ink">Precursor and mapping scope</h4>
      {record.precursor ? <>
        <p className="mt-1 text-sm font-semibold">{record.precursor.label}: {record.precursor.count} residues</p>
        {record.precursor.kind === "parent_protein" && <p className="mt-1 text-xs text-muted">This is the separately filed parent protein, not a precursor count for the named product.</p>}
        {map ? <>
          <div aria-hidden="true" className="mt-2 flex h-3 w-full overflow-hidden rounded-sm border border-rule bg-paper-raised">
            <div style={{ width: ((map.start - 1) / map.precursorCount * 100) + "%" }} />
            <div className="bg-nitrogen" style={{ width: ((map.end - map.start + 1) / map.precursorCount * 100) + "%" }} />
          </div>
          <p className="mt-1 text-xs text-ink-soft tabular-nums">Filed mature segment: {map.start}–{map.end} of {map.precursorCount} precursor positions (inclusive).</p>
        </> : <p className="mt-1 text-xs text-muted">No structured coordinate mapping is filed here; see the source and backbone numbering.</p>}
        <Source slug={record.slug} source={record.precursor.source} />
        {map && map.source.claimId !== record.precursor.source.claimId && <Source slug={record.slug} source={map.source} />}
      </> : <p className="mt-1 text-sm text-muted">No numeric precursor reference filed in this projection.</p>}
    </section>
    {(record.insulinEdits || record.attachedGroup) && <section className="mt-4 border-t border-rule pt-3">
      <h4 className="text-sm font-semibold text-ink">Explicit form details</h4>
      {record.insulinEdits && <ul className="mt-2 space-y-1 text-sm">{record.insulinEdits.map(edit => <li key={edit.position}>Parent B{edit.position}: {edit.from} → {edit.to || "deleted"}</li>)}</ul>}
      {record.attachedGroup && <p className="mt-1 text-sm">Separately attached group: <span className="font-mono">{record.attachedGroup}</span>. Not included in the displayed residue count.</p>}
      <Source slug={record.slug} source={record.sequenceSource} />
    </section>}
    <section className="mt-4 border-t border-rule pt-3">
      <h4 className="text-sm font-semibold text-ink">Cited molar mass</h4>
      {record.mass ? <>
        <p className="mt-1 font-serif text-2xl text-ink tabular-nums">{record.mass.value.toLocaleString("en-US", { maximumFractionDigits: 12 })} <span className="text-sm font-normal text-muted">g/mol</span></p>
        <Source slug={record.slug} source={record.mass.source} />
      </> : <p className="mt-1 text-sm text-muted">No checked mass linked to this illustrated backbone.</p>}
    </section>
    {record.notes.length > 0 && <details className="mt-4 border-t border-rule">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold text-sm text-nitrogen">Filed form and structural notes ({record.notes.length})</summary>
      <ul className="space-y-3 text-sm leading-relaxed text-ink-soft">{record.notes.map((note, i) => <li key={i}>{note.label}<Source slug={record.slug} source={note.source} /></li>)}</ul>
    </details>}
  </article>;
}

function Explorer({ data }: { data: FormDataset }) {
  const [basis, setBasis] = useState<FormBasis | "">("");
  const [family, setFamily] = useState("");
  const [query, setQuery] = useState("");
  const [slug, setSlug] = useState("hgh");
  const [compareSlug, setCompareSlug] = useState("hgh-fragment-176-191");
  const input = useRef<HTMLSelectElement>(null);
  useEffect(() => { input.current?.focus(); }, []);
  const families = [...new Set(data.records.map(record => record.family))].sort((a, b) => a.localeCompare(b, "en"));
  const results = useMemo(() => filterForms(data.records, basis, family, query), [data, basis, family, query]);
  const selected = results.find(record => record.slug === slug) ?? results[0];
  const comparison = selected && data.records.find(record => record.slug === compareSlug && record.slug !== selected.slug);
  const relatedSlugs = new Set(data.relationships.flatMap(relation => relation.from === selected?.slug ? [relation.to] : relation.to === selected?.slug ? [relation.from] : []));
  const related = data.records.filter(record => relatedSlugs.has(record.slug));
  const others = data.records.filter(record => record.slug !== selected?.slug && !relatedSlugs.has(record.slug));
  const relation = selected && comparison && formRelationship(data.relationships, selected.slug, comparison.slug);

  function resetComparison() { setCompareSlug(""); }

  return <div data-form-explorer-loaded="" className="mt-4">
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <label className="min-w-0 text-sm font-semibold">Filed backbone basis
        <select ref={input} value={basis} onChange={event => { setBasis(event.target.value as FormBasis | ""); resetComparison(); }} className={field}>
          <option value="">All records ({data.recordCount})</option>{data.bases.map(item => <option key={item.basis} value={item.basis}>{formBases[item.basis]} ({item.records})</option>)}
        </select>
      </label>
      <label className="min-w-0 text-sm font-semibold">Molecular class
        <select value={family} onChange={event => { setFamily(event.target.value); resetComparison(); }} className={field}>
          <option value="">All classes</option>{families.map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="min-w-0 text-sm font-semibold">Search names or form descriptions
        <input type="search" value={query} onChange={event => { setQuery(event.target.value); resetComparison(); }} maxLength={256} placeholder="e.g. mature, insulin, fragment" className={field} />
      </label>
    </div>
    <p role="status" className="mt-2 text-sm text-muted">{results.length} of {data.recordCount} illustrated records match.</p>
    {selected ? <>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="min-w-0 text-sm font-semibold">Inspect compound
          <select value={selected.slug} onChange={event => { setSlug(event.target.value); resetComparison(); }} className={field}>
            {results.map(record => <option key={record.slug} value={record.slug}>{record.name}</option>)}
          </select>
        </label>
        <label className="min-w-0 text-sm font-semibold">Compare with (optional)
          <select value={comparison?.slug ?? ""} onChange={event => setCompareSlug(event.target.value)} className={field}>
            <option value="">No second record</option>
            {related.length > 0 && <optgroup label="Filed molecular relationships">{related.map(record => <option key={record.slug} value={record.slug}>{record.name}</option>)}</optgroup>}
            <optgroup label="Other independent catalog records">{others.map(record => <option key={record.slug} value={record.slug}>{record.name}</option>)}</optgroup>
          </select>
        </label>
      </div>
      {comparison && <div className="mt-4 rounded-lg border border-rule bg-paper p-4">
        <p className="text-xs font-semibold text-muted">Comparison scope</p>
        {relation ? <>
          <h3 className="mt-1 font-serif text-xl text-ink">{relation.label}</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{relation.summary}</p>
          <ul className="mt-2 space-y-2">{relation.sources.map(ref => <li key={ref.slug + ":" + ref.source.claimId}><Source slug={ref.slug} source={ref.source} /></li>)}</ul>
          {relation.comparisonPath && <Link href={relation.comparisonPath} prefetch={false} className={link + " mt-2 inline-flex min-h-11 items-center text-sm font-semibold"}>Open reviewed comparative architecture →</Link>}
        </> : <p className="mt-1 text-sm leading-relaxed text-ink-soft">Independent record comparison. No explicit molecular relationship is filed for this pair in the catalog. Side-by-side values do not establish equivalence.</p>}
      </div>}
      <div className={"mt-4 grid gap-3 " + (comparison ? "lg:grid-cols-2" : "")}>
        <FormCard record={selected} />{comparison && <FormCard record={comparison} />}
      </div>
    </> : <p className="mt-3 rounded-md border border-rule bg-paper p-3 text-sm text-ink-soft">No matching records. Try another filter.</p>}
  </div>;
}

export function MolecularFormExplorer() {
  const [data, setData] = useState<FormDataset | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  async function open() {
    setStatus("loading");
    try {
      const response = await fetch("/molecular-forms.json");
      if (!response.ok) throw new Error("Form inventory unavailable");
      const next = await response.json() as FormDataset;
      if (next.schemaVersion !== 1 || !Array.isArray(next.records) || next.recordCount !== next.records.length || !Array.isArray(next.bases) || !Array.isArray(next.relationships)) throw new Error("Unsupported inventory");
      setData(next);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }
  return <section id="molecular-forms" aria-labelledby="molecular-forms-title" className="mt-4 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
    <h2 id="molecular-forms-title" className="font-serif text-xl text-ink">Molecular form and proteoform explorer</h2>
    <p className="mt-1 text-sm leading-relaxed text-ink-soft">Compare the filed backbone, precursor scope, molecular form and independently cited mass. Related forms are only identified when a source-backed relationship is already filed.</p>
    <div className="mt-3 flex flex-wrap items-center gap-x-4">
      {!data && <button data-form-explorer-open="" type="button" disabled={status === "loading"} onClick={open} className="min-h-11 rounded-md border border-rule bg-paper px-3 py-2 text-sm font-semibold text-nitrogen hover:border-nitrogen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nitrogen">{status === "loading" ? "Loading form inventory…" : status === "error" ? "Retry form explorer" : "Open form explorer"}</button>}
      <a href="/molecular-forms.json" download="molecular-forms.json" className={link + " inline-flex min-h-11 items-center text-sm"}>Download form inventory (JSON)</a>
    </div>
    {status === "loading" && <p role="status" className="mt-2 text-sm text-muted">Loading filed molecular form references.</p>}
    {status === "error" && <p role="alert" className="mt-2 text-sm text-ink-soft">The form inventory could not be loaded. Retry or use the download.</p>}
    {data && <Explorer data={data} />}
    <p className="mt-3 text-xs leading-relaxed text-muted">A backbone sequence or mass does not fully define a proteoform. The inventory does not assign unfiled modifications, glycan occupancy, assembly mass, formulation equivalence or biological activity. No mass difference is calculated between potentially different source forms.</p>
  </section>;
}
