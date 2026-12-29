"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { KnowledgeEdge, KnowledgeGraph, KnowledgeNode } from "@/lib/knowledge-graph";
import { connectionLabel, graphConnections, graphEvidence, indexGraph, searchGraph, type GraphConnection, type GraphIndex } from "@/lib/knowledge-graph-explorer";

const groups: { type: KnowledgeNode["type"]; label: string; empty: string }[] = [
  { type: "compound", label: "Filed molecular relationships", empty: "No explicit molecular relationships filed." },
  { type: "registry_identifier", label: "Registry references", empty: "No registry identifier filed in this graph." },
  { type: "catalog_class", label: "Editorial classification", empty: "No class filed." },
  { type: "reference_claim", label: "Checked source claims", empty: "No checked claims filed." },
];
const linkStyle = "text-nitrogen underline underline-offset-4 [overflow-wrap:anywhere]";
const buttonStyle = "min-h-11 rounded-md border border-rule bg-paper px-3 py-2 text-left text-sm text-ink hover:border-nitrogen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nitrogen";

function edgeLabel(edge: KnowledgeEdge) {
  switch (edge.type) {
    case "catalog_membership": return "Editorial class membership";
    case "checked_reference": return "Checked reference";
    case "sequence_reference": return "Sequence reference";
    case "annotation_reference": return "Filed annotations";
    case "precursor_reference": return "Precursor reference";
    case "registry_reference": return edge.scope;
    case "molecular_relationship": return edge.kind.replaceAll("_", " ").replaceAll("-", " ");
  }
}

function EdgeDetail({ edge }: { edge: KnowledgeEdge }) {
  return <li className="border-l-2 border-rule pl-3">
    <p className="font-semibold capitalize text-ink">{edgeLabel(edge)}</p>
    {edge.type === "molecular_relationship" && <p>{edge.summary}</p>}
    {edge.type === "annotation_reference" && <ul className="mt-1 list-disc pl-4">{edge.annotations.map((annotation, i) => <li key={i}>{annotation.label}</li>)}</ul>}
    {edge.type === "precursor_reference" && <p>{edge.label} · {edge.count} residues</p>}
  </li>;
}

function Inspector({ index, connection, focusId, onFocus }: { index: GraphIndex; connection: GraphConnection; focusId: string; onFocus: (id: string) => void }) {
  const { node, edges } = connection;
  const references = graphEvidence(index, connection);
  const members = node.type === "registry_identifier" || node.type === "catalog_class" ?
    graphConnections(index, node.id).filter(item => item.node.type === "compound" && item.node.id !== focusId) : [];
  return <section id="graph-inspector" tabIndex={-1} aria-labelledby="graph-inspector-heading" className="min-w-0 scroll-mt-36 rounded-lg border border-rule bg-paper p-4">
    <h3 id="graph-inspector-heading" className="text-xs font-semibold uppercase tracking-wide text-muted">Connection evidence</h3>
    <p className="mt-2 font-serif text-xl text-ink [overflow-wrap:anywhere]">{connectionLabel(node)}</p>
    <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink-soft">{edges.map(edge => <EdgeDetail key={edge.id} edge={edge} />)}</ul>
    {node.type === "compound" && <div className="mt-3 flex flex-wrap items-center gap-3"><button className={buttonStyle} onClick={() => onFocus(node.id)}>Explore this compound</button><a href={node.url} className={linkStyle}>Open record</a></div>}
    {node.type === "catalog_class" && <p className="mt-3 text-sm">This is a filing category, not a claim of biological equivalence. <a href={node.url} className={linkStyle}>Open class</a></p>}
    {node.type === "registry_identifier" && <p className="mt-3 text-sm">A shared identifier cites a source record; it does not establish molecular or clinical equivalence.</p>}
    {references.length > 0 && <div className="mt-4 border-t border-rule pt-3">
      <h4 className="font-semibold text-ink">Supporting references</h4>
      <ul className="mt-2 space-y-3">{references.map(reference => <li key={reference.id} className="text-sm leading-relaxed [overflow-wrap:anywhere]">
        <a href={reference.claimUrl} className={linkStyle}>{reference.source}</a>
        <p className="text-xs text-muted">Dated {reference.date} · checked <time dateTime={reference.checkedOn}>{reference.checkedOn}</time></p>
        {reference.scope && <p className="mt-1 text-ink-soft">{reference.scope}</p>}
        <div className="mt-1 flex flex-wrap gap-x-3"><a href={reference.sourceUrl} className={linkStyle}>Original source</a>{reference.locator && <a href={reference.locator.url} className={linkStyle}>{reference.locator.label}</a>}</div>
      </li>)}</ul>
    </div>}
    {members.length > 0 && <div className="mt-4 border-t border-rule pt-3">
      <h4 className="font-semibold text-ink">{node.type === "registry_identifier" ? "Other records citing this identifier" : "Other records filed in this class"}</h4>
      <ul className="mt-2 space-y-2">{members.map(member => <li key={member.node.id}>
        <button className={buttonStyle + " w-full"} onClick={() => onFocus(member.node.id)}>{connectionLabel(member.node)}<span className="block text-xs text-muted">{member.edges.map(edgeLabel).join(" · ")}</span></button>
      </li>)}</ul>
    </div>}
  </section>;
}

function Explorer({ graph }: { graph: KnowledgeGraph }) {
  const index = useMemo(() => indexGraph(graph), [graph]);
  const searchInput = useRef<HTMLInputElement>(null);
  useEffect(() => { searchInput.current?.focus(); }, []);
  const [focusId, setFocusId] = useState(() => index.nodes.has("compound:hgh") ? "compound:hgh" : index.compounds[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const matches = useMemo(() => searchGraph(index, query), [index, query]);
  const focus = index.nodes.get(focusId);
  const connections = graphConnections(index, focusId);
  const active = connections.find(item => item.node.id === selected) ??
    connections.find(item => item.node.type === "compound") ?? connections[0];
  function changeFocus(id: string) { setFocusId(id); setSelected(""); setQuery(""); searchInput.current?.focus(); }
  if (focus?.type !== "compound") return <p role="status">No compounds available.</p>;
  return <div className="mt-4 space-y-4" data-graph-loaded="">
    <div className="grid gap-3 sm:grid-cols-2">
      <div><label htmlFor="graph-search" className="block font-semibold text-ink">Find a compound</label>
        <input ref={searchInput} id="graph-search" type="search" maxLength={256} value={query} onChange={event => setQuery(event.target.value)} placeholder="Name, alias or exact registry ID" className="mt-1 min-h-11 w-full rounded-md border border-rule bg-paper px-3 text-ink" />
        <p className="mt-1 text-xs text-muted" role="status">{matches.length} matching records</p>
      </div>
      <div><label htmlFor="graph-focus" className="block font-semibold text-ink">Focus compound</label>
        <select id="graph-focus" value={matches.some(item => item.id === focusId) ? focusId : ""} onChange={event => { if (event.target.value) changeFocus(event.target.value); }} className="mt-1 min-h-11 w-full rounded-md border border-rule bg-paper px-3 text-ink">
          <option value="" disabled>{matches.length ? "Choose a matching record" : "No matches"}</option>{matches.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </div>
    </div>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div aria-label="Direct graph connections" className="min-w-0 rounded-lg border border-rule bg-paper-raised p-4">
        <div className="rounded-md border-2 border-nitrogen bg-paper p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Focus compound</p>
          <h3 className="mt-1 font-serif text-2xl text-ink [overflow-wrap:anywhere]">{focus.name}</h3>
          {focus.architecture && <p className="mt-1 text-xs text-muted">{focus.architecture.residueCount} displayed residues · {focus.architecture.chains.length} displayed {focus.architecture.chains.length === 1 ? "chain" : "chains"}</p>}
          <a className={linkStyle + " mt-2 inline-block"} href={focus.url}>Open compound record</a>
        </div>
        <p role="status" className="mt-2 text-xs text-muted">{connections.length} directly connected nodes. Select a node to inspect its filed evidence.</p>
        {active && <button type="button" onClick={() => document.getElementById("graph-inspector")?.focus()} className={linkStyle + " mt-1 inline-block min-h-11 py-3 text-sm"}>View selected connection evidence</button>}
        <div className="mt-3 space-y-4 border-l border-rule pl-3">
          {groups.map(group => {
            const items = connections.filter(item => item.node.type === group.type);
            return <section key={group.type} className="min-w-0">
              <h4 className="font-semibold text-ink">{group.label} ({items.length})</h4>
              {items.length === 0 ? <p className="mt-1 text-xs text-muted">{group.empty}</p> :
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">{items.map(item => <li key={item.node.id} className="min-w-0">
                  <button data-graph-connection={item.node.type} aria-pressed={active?.node.id === item.node.id} aria-controls="graph-inspector" className={buttonStyle + " w-full [overflow-wrap:anywhere] " + (active?.node.id === item.node.id ? "border-nitrogen font-semibold" : "")} onClick={() => setSelected(item.node.id)}>
                    {connectionLabel(item.node)}<span className="mt-1 block text-xs font-normal text-muted">{item.edges.map(edgeLabel).join(" · ")}</span>
                  </button>
                </li>)}</ul>}
            </section>;
          })}
        </div>
      </div>
      {active && <Inspector index={index} connection={active} focusId={focusId} onFocus={changeFocus} />}
    </div>
    <p className="text-xs leading-relaxed text-muted">Connections show documented claims, not inferred links or clinical recommendations. Molecular relationship order is editorial, not a direction of biological action.</p>
  </div>;
}

export function KnowledgeGraphExplorer() {
  const [graph, setGraph] = useState<KnowledgeGraph | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  async function openGraph() {
    setStatus("loading");
    try {
      const response = await fetch("/molecular-graph.json");
      if (!response.ok) throw new Error("Graph unavailable");
      const data = await response.json() as KnowledgeGraph;
      if (data.schemaVersion !== 1 || !Array.isArray(data.nodes) || !Array.isArray(data.edges) || !data.nodes.some(node => node.type === "compound")) throw new Error("Unsupported graph");
      setGraph(data);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }
  return <div data-graph-explorer="" className="mt-2">
    {graph ? <Explorer graph={graph} /> : <>
      <button data-graph-load="" className={buttonStyle + " font-semibold text-nitrogen"} disabled={status === "loading"} onClick={openGraph}>{status === "loading" ? "Loading graph…" : status === "error" ? "Retry graph explorer" : "Open graph explorer"}</button>
      {status === "loading" && <p role="status" className="mt-2 text-muted">Loading the checked molecular graph.</p>}
      {status === "error" && <p role="alert" className="mt-2 text-ink-soft">The graph could not be loaded. Retry or use the JSON download above.</p>}
    </>}
  </div>;
}
